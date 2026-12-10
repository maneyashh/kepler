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

async function runConcept(conceptId, answers) {
  const started = await request("/api/run/start", {
    method: "POST",
    body: JSON.stringify({ kind: "learn", conceptId }),
  });
  const body = await json(started);
  if (!started.ok) {
    console.error(`could not start ${conceptId}`, JSON.stringify(body));
    process.exit(1);
  }
  let correct = 0;
  for (const item of body.items ?? []) {
    const answer = answers[item.id] ?? "0";
    const answered = await request("/api/run/answer", {
      method: "POST",
      body: JSON.stringify({
        runId: body.runId,
        itemId: item.id,
        answer,
        hints: 0,
        ms: 5200,
      }),
    });
    const result = await json(answered);
    if (result.correct) correct += 1;
  }
  await request("/api/run/finish", {
    method: "POST",
    body: JSON.stringify({ runId: body.runId }),
  });
  console.log(`${conceptId}: ${correct}/${body.items?.length ?? 0} correct`);
}

const HCF_ANSWERS = {
  "10-real-hcf-1": "6",
  "10-real-hcf-2": "36",
  "10-real-hcf-3": "4",
  "10-real-hcf-4": "60",
  "10-real-hcf-5": "300",
  "10-real-hcf-6": "36",
  "10-real-hcf-7": "48",
};

const TRIG_ANSWERS = {
  "10-trig-r-1": "1/2",
  "10-trig-r-2": "1/2",
  "10-trig-r-3": "1",
  "10-trig-r-4": "2",
  "10-trig-r-5": "2",
  "10-trig-r-6": "4/5",
  "10-trig-r-7": "3/4",
  "10-trig-r-8": "1",
  "10-trig-r-9": "0",
};

async function seedEvidence() {
  await runConcept("10-real-hcf", HCF_ANSWERS);
  await runConcept("10-trig-ratios", TRIG_ANSWERS);

  // A deliberate weak spot: a chapter diagnostic answered cold.
  const started = await request("/api/run/start", {
    method: "POST",
    body: JSON.stringify({ kind: "diagnose", chapterId: "10-quadratics" }),
  });
  const body = await json(started);
  if (!started.ok) {
    console.error("could not start the quadratic diagnostic", JSON.stringify(body));
    process.exit(1);
  }
  for (const item of body.items ?? []) {
    await request("/api/run/answer", {
      method: "POST",
      body: JSON.stringify({
        runId: body.runId,
        itemId: item.id,
        answer: "0",
        hints: 0,
        ms: 4000,
      }),
    });
  }
  await request("/api/run/finish", {
    method: "POST",
    body: JSON.stringify({ runId: body.runId }),
  });
  console.log(`10-quadratics diagnostic: ${body.items?.length ?? 0} concepts seeded as weak spots`);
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
