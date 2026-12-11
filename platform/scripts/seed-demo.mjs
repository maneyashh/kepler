// Creates (or verifies) the local demo student account and gives it a believable
// starting evidence trail. Run the platform first, then:
//   node scripts/seed-demo.mjs
// Use RESEED=1 to add another round of evidence to an existing demo account.
const BASE = process.env.BASE_URL ?? "http://localhost:3100";
const RESEED = process.env.RESEED === "1";

const DEMO = {
  name: "Aarav Sharma",
  email: "demo@kepler.test",
  password: "kepler-demo-2026",
  grade: 10,
  guardianName: "Priya Sharma",
  guardianEmail: "priya@example.com",
};

function makeJar() {
  const cookies = new Map();
  return {
    header() {
      return [...cookies.entries()].map(([k, v]) => `${k}=${v}`).join("; ");
    },
    absorb(response) {
      for (const line of response.headers.getSetCookie?.() ?? []) {
        const [pair] = line.split(";");
        const index = pair.indexOf("=");
        if (index > 0) cookies.set(pair.slice(0, index).trim(), pair.slice(index + 1).trim());
      }
    },
  };
}

const jar = makeJar();

async function request(path, options = {}) {
  const headers = { ...(options.headers ?? {}) };
  if (jar.header()) headers.cookie = jar.header();
  if (options.body) headers["content-type"] = "application/json";
  const response = await fetch(`${BASE}${path}`, { ...options, headers, redirect: "manual" });
  jar.absorb(response);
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

async function ensureAccount() {
  const login = await request("/api/auth/login", {
    method: "POST",
    body: JSON.stringify({ email: DEMO.email, password: DEMO.password }),
  });
  const body = await json(login);
  if (login.status === 200 && body.ok) {
    console.log("demo account already exists");
    return { created: false, onboarded: body.onboarded === true };
  }

  const signup = await request("/api/auth/signup", {
    method: "POST",
    body: JSON.stringify({ ...DEMO, consent: true }),
  });
  if (!signup.ok) {
    console.error("signup failed", signup.status, await signup.text());
    process.exit(1);
  }
  console.log(`created ${DEMO.email} / ${DEMO.password}`);
  return { created: true, onboarded: false };
}

async function onboard() {
  const response = await request("/api/onboarding", {
    method: "POST",
    body: JSON.stringify({
      grade: DEMO.grade,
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
  if (!response.ok) {
    console.error("onboarding failed", await response.text());
    process.exit(1);
  }
}

async function logEvent(type, chapterId, extra = {}) {
  await request("/api/study/event", {
    method: "POST",
    body: JSON.stringify({ type, chapterId, ...extra }),
  });
}

async function practiceChapter(chapterId, { correct = 0.8, solved = true } = {}) {
  const response = await request("/api/practice", {
    method: "POST",
    body: JSON.stringify({ chapterId, count: 12 }),
  });
  const body = await json(response);
  if (!response.ok) {
    console.error(`could not load practice for ${chapterId}`, JSON.stringify(body));
    process.exit(1);
  }
  const items = (body.items ?? []).filter((item) => item.options?.length);
  let right = 0;
  let wrong = 0;
  let checked = 0;
  for (const item of items) {
    if (typeof item.answerIndex !== "number") continue;
    const chooseCorrect = Math.random() < correct;
    const answerIndex = chooseCorrect
      ? item.answerIndex
      : (item.answerIndex + 1 + Math.floor(Math.random() * (item.options.length - 1))) %
        item.options.length;
    const answered = await request("/api/quiz/answer", {
      method: "POST",
      body: JSON.stringify({
        itemId: item.id,
        answerIndex,
        ms: 3500 + Math.floor(Math.random() * 6000),
      }),
    });
    const result = await json(answered);
    if (answered.ok && result.correct) right += 1;
    else if (answered.ok) wrong += 1;
    checked += 1;
    if (solved && checked % 2 === 0) {
      await logEvent("practice_solved", chapterId, { itemId: item.id, topic: item.topic });
    } else if (!solved) {
      await logEvent("practice_revealed", chapterId, { itemId: item.id, topic: item.topic });
    }
  }
  console.log(`${chapterId}: ${right} correct, ${wrong} wrong, ${checked} auto-marked`);
}

async function seedEvidence() {
  await logEvent("notes_view", "10-real-numbers");
  await logEvent("formula_view", "10-real-numbers");
  await practiceChapter("10-real-numbers", { correct: 0.85 });

  await logEvent("notes_view", "10-polynomials");
  await practiceChapter("10-polynomials", { correct: 0.7 });

  await logEvent("notes_view", "10-trigonometry");
  await logEvent("formula_view", "10-trigonometry");
  await practiceChapter("10-trigonometry", { correct: 0.75 });

  await logEvent("notes_view", "10-triangles");
  await practiceChapter("10-triangles", { correct: 0.55, solved: false });

  await logEvent("notes_view", "10-statistics");
  await practiceChapter("10-statistics", { correct: 0.8 });

  // A deliberate weak spot: quadratics answered cold, with solutions revealed.
  await practiceChapter("10-quadratics", { correct: 0.15, solved: false });
  console.log("10-quadratics seeded as a weak chapter");

  // One honest paper sitting so the activity trail is not only practice.
  const catalogue = await request("/api/paper");
  const papers = (await json(catalogue)).papers ?? [];
  const paper = papers[0];
  if (paper) {
    const started = await request("/api/paper", {
      method: "POST",
      body: JSON.stringify({ action: "start", paperId: paper.id }),
    });
    const startBody = await json(started);
    if (started.ok && startBody.attempt) {
      const questions = (startBody.paper?.sections ?? []).flatMap((section) => section.items ?? []);
      const answers = {};
      for (const item of questions) {
        if (item.options?.length && Math.random() < 0.6) {
          answers[item.id] = item.options[Math.floor(Math.random() * item.options.length)];
        }
      }
      await request("/api/paper", {
        method: "POST",
        body: JSON.stringify({
          action: "submit",
          attemptId: startBody.attempt.id,
          answers,
        }),
      });
      console.log(`paper: submitted ${paper.title}`);
    }
  }
}

console.log(`\nKepler demo seed → ${BASE}\n`);

const { created, onboarded } = await ensureAccount();
if (created || !onboarded) await onboard();

if (created || RESEED) {
  await seedEvidence();
  console.log("\nDemo ready. Sign in as", DEMO.email, "/", DEMO.password);
} else {
  console.log("nothing to seed. Use RESEED=1 to add another round of evidence.");
}
