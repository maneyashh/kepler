// End-to-end smoke test for the Kepler platform.
// Usage: node scripts/smoke.mjs   (server must be running on $BASE_URL)
const BASE = process.env.BASE_URL ?? "http://localhost:3100";

let passed = 0;
let failed = 0;
const failures = [];

function check(name, condition, detail = "") {
  if (condition) {
    passed += 1;
    console.log(`  ok   ${name}`);
  } else {
    failed += 1;
    failures.push(`${name}${detail ? ` — ${detail}` : ""}`);
    console.log(`  FAIL ${name}${detail ? ` — ${detail}` : ""}`);
  }
}

function makeJar() {
  const cookies = new Map();
  return {
    header() {
      return [...cookies.entries()].map(([k, v]) => `${k}=${v}`).join("; ");
    },
    absorb(response) {
      const raw = response.headers.getSetCookie?.() ?? [];
      for (const line of raw) {
        const [pair] = line.split(";");
        const index = pair.indexOf("=");
        if (index > 0) cookies.set(pair.slice(0, index).trim(), pair.slice(index + 1).trim());
      }
    },
    clear() {
      cookies.clear();
    },
  };
}

async function request(jar, path, options = {}) {
  const headers = { ...(options.headers ?? {}) };
  if (jar && jar.header()) headers.cookie = jar.header();
  if (options.body && !headers["content-type"]) headers["content-type"] = "application/json";
  const response = await fetch(`${BASE}${path}`, { ...options, headers, redirect: "manual" });
  if (jar) jar.absorb(response);
  return response;
}

async function json(response) {
  const text = await response.text();
  try {
    return JSON.parse(text);
  } catch {
    return { raw: text };
  }
}

const ANSWERS = {
  "10-real-hcf-1": "6",
  "10-real-hcf-2": "36",
  "10-real-hcf-3": "4",
  "10-real-hcf-4": "60",
  "10-real-hcf-5": "300",
  "10-real-hcf-6": "36",
  "10-real-hcf-7": "48",
};

const jar = makeJar();
const email = `smoke.${Date.now()}@kepler.test`;
const password = "kepler-test-123";

console.log(`\nKepler smoke test → ${BASE}\n`);

// 1. Health + content audit
{
  const response = await request(null, "/api/health");
  const body = await json(response);
  check("health endpoint responds", response.status === 200, `status ${response.status}`);
  check("content audit passes", body.audit?.ok === true, JSON.stringify(body.audit?.issues?.slice(0, 3)));
  check("content has items", (body.audit?.items ?? 0) >= 300, `items ${body.audit?.items}`);
  check("content covers both grades", (body.audit?.chapters ?? 0) >= 24, `chapters ${body.audit?.chapters}`);
}

// 2. Guarded route redirects when signed out
{
  const response = await request(makeJar(), "/app");
  const location = response.headers.get("location") ?? "";
  check("signed-out /app redirects", response.status >= 300 && response.status < 400, `status ${response.status}`);
  check("redirect points at login", location.includes("/login"), location);
}

// 3. Signup
{
  const response = await request(jar, "/api/auth/signup", {
    method: "POST",
    body: JSON.stringify({
      name: "Smoke Tester",
      email,
      password,
      grade: 10,
      guardianName: "Guardian Tester",
      guardianEmail: "guardian@kepler.test",
      consent: true,
    }),
  });
  const body = await json(response);
  check("signup succeeds", response.status === 200 && body.ok === true, JSON.stringify(body));
  check("session cookie issued", jar.header().includes("kepler_session"), jar.header().slice(0, 40));
}

// 4. Settings before onboarding
{
  const response = await request(jar, "/api/settings");
  const body = await json(response);
  check("settings readable when signed in", response.status === 200 && body.settings !== undefined);
}

// 5. Onboarding
{
  const response = await request(jar, "/api/onboarding", {
    method: "POST",
    body: JSON.stringify({
      grade: 10,
      examDate: null,
      settings: {
        dyslexia: false,
        readAloud: false,
        highContrast: false,
        reduceMotion: false,
        lowBandwidth: false,
        largeText: false,
        language: "en",
      },
    }),
  });
  const body = await json(response);
  check("onboarding saves", response.status === 200 && body.ok === true, JSON.stringify(body));
}

// 6. Dashboard
{
  const response = await request(jar, "/app");
  const html = await response.text();
  check("dashboard renders", response.status === 200, `status ${response.status}`);
  check("dashboard greets the student", html.includes("Smoke"), "");
  check("dashboard shows plan", html.includes("Today") || html.includes("focus"));
}

// 7. Learn run with correct answers
let runId = null;
{
  const response = await request(jar, "/api/run/start", {
    method: "POST",
    body: JSON.stringify({ kind: "learn", conceptId: "10-real-hcf" }),
  });
  const body = await json(response);
  runId = body.runId;
  check("learn run starts", response.status === 200 && typeof body.runId === "string", JSON.stringify(body).slice(0, 160));
  check("learn run returns worksheet", Array.isArray(body.items) && body.items.length >= 7, `items ${body.items?.length}`);
  check("worked example included", !!body.concept?.worked?.steps?.length);
  check("answers are not leaked", !JSON.stringify(body.items).includes('"answer"'));

  let correct = 0;
  for (const item of body.items ?? []) {
    const answer = ANSWERS[item.id] ?? "0";
    const answered = await request(jar, "/api/run/answer", {
      method: "POST",
      body: JSON.stringify({ runId, itemId: item.id, answer, hints: 0, ms: 4200 }),
    });
    const result = await json(answered);
    if (result.correct) correct += 1;
    if (item.id === body.items[0].id) {
      check("first answer verified correct", result.correct === true, JSON.stringify(result).slice(0, 160));
      check("feedback returns solution", !!result.solution);
      check("feedback returns next review", typeof result.nextReview === "string");
    }
  }
  check("all HCF answers verify", correct === body.items.length, `${correct}/${body.items.length}`);

  const finished = await request(jar, "/api/run/finish", {
    method: "POST",
    body: JSON.stringify({ runId }),
  });
  const finishBody = await json(finished);
  check("run finishes", finished.status === 200 && finishBody.ok === true);
}

// 8. Wrong answer path
{
  const response = await request(jar, "/api/run/start", {
    method: "POST",
    body: JSON.stringify({ kind: "learn", conceptId: "10-real-irrational" }),
  });
  const body = await json(response);
  const item = body.items?.[0];
  const answered = await request(jar, "/api/run/answer", {
    method: "POST",
    body: JSON.stringify({ runId: body.runId, itemId: item.id, answer: "definitely-not-it", hints: 1, ms: 9000 }),
  });
  const result = await json(answered);
  check("wrong answer is marked wrong", result.correct === false);
  check("wrong answer still teaches", !!result.solution && !!result.coach);
  check("hints recorded", typeof result.estimateAfter === "number");
  await request(jar, "/api/run/finish", { method: "POST", body: JSON.stringify({ runId: body.runId }) });
}

// 9. Rejects answers outside the run
{
  const response = await request(jar, "/api/run/start", {
    method: "POST",
    body: JSON.stringify({ kind: "learn", conceptId: "10-real-hcf" }),
  });
  const body = await json(response);
  const rejected = await request(jar, "/api/run/answer", {
    method: "POST",
    body: JSON.stringify({ runId: body.runId, itemId: "10-ap-n-1", answer: "29", hints: 0, ms: 1000 }),
  });
  check("cross-run item rejected", rejected.status === 400, `status ${rejected.status}`);
  await request(jar, "/api/run/finish", { method: "POST", body: JSON.stringify({ runId: body.runId }) });
}

// 10. All app pages render
for (const path of ["/app/chapters", "/app/review", "/app/progress", "/app/learn/10-real-hcf"]) {
  const response = await request(jar, path);
  check(`${path} renders`, response.status === 200, `status ${response.status}`);
}

// 11. Review run (falls back gracefully when nothing is due)
{
  const response = await request(jar, "/api/run/start", {
    method: "POST",
    body: JSON.stringify({ kind: "review" }),
  });
  const body = await json(response);
  check("review run starts", response.status === 200 && body.items?.length > 0, JSON.stringify(body).slice(0, 160));
  await request(jar, "/api/run/finish", { method: "POST", body: JSON.stringify({ runId: body.runId }) });
}

// 12. Diagnostics: one item per concept, chapter and whole grade
{
  const chapter = await request(jar, "/api/run/start", {
    method: "POST",
    body: JSON.stringify({ kind: "diagnose", chapterId: "10-trigonometry" }),
  });
  const chapterBody = await json(chapter);
  const chapterConcepts = new Set((chapterBody.items ?? []).map((item) => item.conceptId));
  check(
    "chapter diagnostic starts",
    chapter.status === 200 && (chapterBody.items?.length ?? 0) >= 2,
    JSON.stringify(chapterBody).slice(0, 160),
  );
  check(
    "chapter diagnostic samples distinct concepts",
    chapterConcepts.size === chapterBody.items?.length,
    `${chapterConcepts.size} concepts / ${chapterBody.items?.length} items`,
  );
  await request(jar, "/api/run/finish", {
    method: "POST",
    body: JSON.stringify({ runId: chapterBody.runId }),
  });

  const whole = await request(jar, "/api/run/start", {
    method: "POST",
    body: JSON.stringify({ kind: "diagnose" }),
  });
  const wholeBody = await json(whole);
  const wholeConcepts = new Set((wholeBody.items ?? []).map((item) => item.conceptId));
  check(
    "grade diagnostic samples 8 concepts",
    whole.status === 200 && wholeBody.items?.length === 8 && wholeConcepts.size === 8,
    `items ${wholeBody.items?.length}, concepts ${wholeConcepts.size}`,
  );
  await request(jar, "/api/run/finish", {
    method: "POST",
    body: JSON.stringify({ runId: wholeBody.runId }),
  });
}

// 13. Student-typed maths forms are accepted
{
  const response = await request(jar, "/api/run/start", {
    method: "POST",
    body: JSON.stringify({ kind: "learn", conceptId: "10-trig-identities" }),
  });
  const body = await json(response);
  const variants = { "10-trig-i-4": "sin²x", "10-trig-i-6": "√3/2", "10-trig-i-7": "1" };
  for (const item of body.items ?? []) {
    if (!variants[item.id]) continue;
    const answered = await request(jar, "/api/run/answer", {
      method: "POST",
      body: JSON.stringify({
        runId: body.runId,
        itemId: item.id,
        answer: variants[item.id],
        hints: 0,
        ms: 3000,
      }),
    });
    const result = await json(answered);
    check(`accepts "${variants[item.id]}" for ${item.id}`, result.correct === true, JSON.stringify(result).slice(0, 160));
  }
  await request(jar, "/api/run/finish", { method: "POST", body: JSON.stringify({ runId: body.runId }) });

  const units = await request(jar, "/api/run/start", {
    method: "POST",
    body: JSON.stringify({ kind: "learn", conceptId: "10-tri-bpt" }),
  });
  const unitsBody = await json(units);
  const byId = new Map((unitsBody.items ?? []).map((item) => [item.id, item]));
  for (const [itemId, answer] of [
    ["10-tri-b-1", "6 cm"],
    ["10-tri-b-6", "Yes."],
  ]) {
    if (!byId.has(itemId)) continue;
    const answered = await request(jar, "/api/run/answer", {
      method: "POST",
      body: JSON.stringify({ runId: unitsBody.runId, itemId, answer, hints: 0, ms: 2500 }),
    });
    const result = await json(answered);
    check(`tolerates units/punctuation in "${answer}"`, result.correct === true, JSON.stringify(result).slice(0, 160));
  }
  await request(jar, "/api/run/finish", {
    method: "POST",
    body: JSON.stringify({ runId: unitsBody.runId }),
  });
}

// 13b. Surd products such as 20√3/3 are read as 20 × √3 ÷ 3
{
  const response = await request(jar, "/api/run/start", {
    method: "POST",
    body: JSON.stringify({ kind: "learn", conceptId: "10-app-depression" }),
  });
  const body = await json(response);
  check("depression concept starts", response.status === 200, JSON.stringify(body).slice(0, 160));
  const target = (body.items ?? []).find((item) => item.id === "10-app-d-5");
  check("expression item is served", Boolean(target));
  if (target) {
    const answered = await request(jar, "/api/run/answer", {
      method: "POST",
      body: JSON.stringify({
        runId: body.runId,
        itemId: target.id,
        answer: "20√3/3",
        hints: 0,
        ms: 3000,
      }),
    });
    const result = await json(answered);
    check("accepts 20√3/3 for 20/√3", result.correct === true, JSON.stringify(result).slice(0, 160));
  }
  if (body.runId) {
    await request(jar, "/api/run/finish", {
      method: "POST",
      body: JSON.stringify({ runId: body.runId }),
    });
  }
}

// 14. Class 9 account: content, diagnostics and grade gating
{
  const jar9 = makeJar();
  const email9 = `smoke9.${Date.now()}@kepler.test`;
  const signup = await request(jar9, "/api/auth/signup", {
    method: "POST",
    body: JSON.stringify({
      name: "Class Nine",
      email: email9,
      password,
      grade: 9,
      guardianName: "Guardian Nine",
      guardianEmail: "guardian9@kepler.test",
      consent: true,
    }),
  });
  check("class 9 signup succeeds", signup.status === 200);
  const onboard = await request(jar9, "/api/onboarding", {
    method: "POST",
    body: JSON.stringify({
      grade: 9,
      examDate: null,
      settings: {
        dyslexia: false,
        readAloud: false,
        highContrast: false,
        reduceMotion: false,
        lowBandwidth: false,
        largeText: false,
        language: "en",
      },
    }),
  });
  check("class 9 onboarding saves", onboard.status === 200);
  const chaptersPage = await request(jar9, "/app/chapters");
  const html = await chaptersPage.text();
  check("class 9 chapters render", chaptersPage.status === 200 && html.includes("Heron"));
  const diagnostic = await request(jar9, "/api/run/start", {
    method: "POST",
    body: JSON.stringify({ kind: "diagnose" }),
  });
  const diagnosticBody = await json(diagnostic);
  check(
    "class 9 diagnostic uses class 9 concepts",
    diagnostic.status === 200 &&
      diagnosticBody.items?.length === 8 &&
      diagnosticBody.items.every((item) => item.conceptId.startsWith("9-")),
    JSON.stringify(diagnosticBody).slice(0, 160),
  );
  await request(jar9, "/api/run/finish", {
    method: "POST",
    body: JSON.stringify({ runId: diagnosticBody.runId }),
  });
  const crossGrade = await request(jar9, "/api/run/start", {
    method: "POST",
    body: JSON.stringify({ kind: "learn", conceptId: "10-real-hcf" }),
  });
  check("class 9 cannot open class 10 content", crossGrade.status === 400, `status ${crossGrade.status}`);
}

// 12. Logout and login
{
  const logout = await request(jar, "/api/auth/logout", { method: "POST" });
  check("logout succeeds", logout.status === 200);
  const afterLogout = await request(jar, "/app");
  check("logout clears access", afterLogout.status >= 300 && afterLogout.status < 400);

  const login = await request(jar, "/api/auth/login", {
    method: "POST",
    body: JSON.stringify({ email, password }),
  });
  const body = await json(login);
  check("login succeeds", login.status === 200 && body.ok === true, JSON.stringify(body));
  check("login reports onboarded", body.onboarded === true);

  const bad = await request(makeJar(), "/api/auth/login", {
    method: "POST",
    body: JSON.stringify({ email, password: "wrong-password" }),
  });
  check("bad password rejected", bad.status === 401);
}

console.log(`\n${passed} passed, ${failed} failed`);
if (failed) {
  console.log("\nFailures:");
  for (const failure of failures) console.log(`  - ${failure}`);
  process.exit(1);
}
console.log("All smoke checks passed.\n");
