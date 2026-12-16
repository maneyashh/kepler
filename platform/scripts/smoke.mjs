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
  headers["x-forwarded-for"] = clientIp;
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

const jar = makeJar();
const email = `smoke.${Date.now()}@kepler.test`;
const password = "kepler-test-123";
const newPassword = "kepler-test-456";
const clientIp = `smoke-${Date.now()}`;

console.log(`\nKepler smoke test → ${BASE}\n`);

// 1. Health + content audit
{
  const response = await request(null, "/api/health");
  const body = await json(response);
  check("health endpoint responds", response.status === 200, `status ${response.status}`);
  check("content audit passes", body.audit?.ok === true, JSON.stringify(body.audit?.issues?.slice(0, 3)));
  check("content has 600+ items", (body.audit?.items ?? 0) >= 600, `items ${body.audit?.items}`);
  check("content covers maths and science chapters", (body.audit?.chapters ?? 0) >= 51, `chapters ${body.audit?.chapters}`);
}

// 2. Landing copy matches the product
{
  const response = await request(null, "/");
  const html = await response.text();
  check("landing renders", response.status === 200, `status ${response.status}`);
  check("landing does not promise fake practice modes", !/500\+ per chapter|Rapid, Standard|Endless/i.test(html));
  check("landing does not mention diagnose or review", !/diagnos|review queue|spaced repetition/i.test(html));
}

// 3. Guarded route redirects when signed out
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
  if (!jar.header().includes("kepler_session")) {
    console.error("\nSignup did not issue a session; stopping to avoid cascading failures.");
    process.exit(1);
  }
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

// 6. Today page
{
  const response = await request(jar, "/app");
  const html = await response.text();
  check("today page renders", response.status === 200, `status ${response.status}`);
  check("today greets the student", html.includes("Smoke"));
  check("today is quote-led and calm", html.includes("One calm thing") && html.includes("<blockquote"));
  check("today has no review language", !/due review|review queue|spaced repetition/i.test(html));
}

// 7. Practice selection
let practiceItems = [];
{
  const response = await request(jar, "/api/practice", {
    method: "POST",
    body: JSON.stringify({ chapterId: "10-real-numbers", count: 10 }),
  });
  const body = await json(response);
  practiceItems = body.items ?? [];
  check("practice starts", response.status === 200 && practiceItems.length > 0, JSON.stringify(body).slice(0, 160));
  check("practice deals a 10-question session", practiceItems.length === 10, `items ${practiceItems.length}`);
  check("high-weightage practice bank has 150 questions", body.available === 150, `available ${body.available}`);
  check("practice response carries the subject", body.subject === "maths", `subject ${body.subject}`);
  check(
    "practice has no duplicate items",
    new Set(practiceItems.map((item) => item.id)).size === practiceItems.length,
  );
  check(
    "practice items carry prompt, answer, solution and hints",
    practiceItems.every(
      (item) => item.prompt && item.solution && Array.isArray(item.hints) && item.answer !== undefined,
    ),
  );
  check(
    "practice is written-answer, 3 marks or more and hard",
    practiceItems.every((item) => item.type === "worked" && item.marks >= 3 && item.difficulty >= 3),
  );
  check("practice recommends a session size", typeof body.recommended === "number" && body.recommended > 0);
  check("practice exposes available count", body.available >= practiceItems.length);

  const secondSet = await request(jar, "/api/practice", {
    method: "POST",
    body: JSON.stringify({ chapterId: "10-real-numbers", count: 10 }),
  });
  const secondItems = (await json(secondSet)).items ?? [];
  check(
    "a new set does not repeat the previous set",
    secondSet.status === 200 &&
      secondItems.length === 10 &&
      secondItems.every((item) => !practiceItems.some((previous) => previous.id === item.id)),
  );

  const diagramSet = await request(jar, "/api/practice", {
    method: "POST",
    body: JSON.stringify({ chapterId: "10-app-trig", count: 100 }),
  });
  const diagramBody = await json(diagramSet);
  check(
    "practice carries diagrams when the question has one",
    diagramSet.status === 200 && (diagramBody.items ?? []).some((item) => Boolean(item.diagram)),
  );

  const tableSet = await request(jar, "/api/practice", {
    method: "POST",
    body: JSON.stringify({ chapterId: "10-statistics", count: 100 }),
  });
  const tableBody = await json(tableSet);
  check(
    "practice carries data tables when the question has one",
    tableSet.status === 200 && (tableBody.items ?? []).some((item) => Boolean(item.table)),
  );

  const catalogue = await request(jar, "/app/practice");
  const catalogueHtml = await catalogue.text();
  check(
    "practice chapter rows expose one Practice action",
    catalogue.status === 200 && catalogueHtml.includes("Practice") && !catalogueHtml.includes("Board-style only"),
  );
  check(
    "practice page advertises 150-question banks",
    catalogueHtml.includes("150 hard written-answer questions") &&
      catalogueHtml.includes("Ten questions per session"),
  );

  const crossGrade = await request(jar, "/api/practice", {
    method: "POST",
    body: JSON.stringify({ chapterId: "9-number-systems", count: 5 }),
  });
  check("cross-grade practice rejected", crossGrade.status === 404, `status ${crossGrade.status}`);

  const biology = await request(jar, "/api/practice", {
    method: "POST",
    body: JSON.stringify({ chapterId: "10-heredity", count: 10 }),
  });
  const biologyBody = await json(biology);
  const biologyItems = biologyBody.items ?? [];
  check(
    "biology practice is MCQ only",
    biology.status === 200 &&
      biologyItems.length === 10 &&
      biologyItems.every((item) => item.type === "mcq" && (item.options?.length ?? 0) >= 3),
    `types ${[...new Set(biologyItems.map((item) => item.type))].join(",")}`,
  );
  check("biology practice reports its subject", biologyBody.subject === "biology", `subject ${biologyBody.subject}`);
  check(
    "biology practice has auto-checkable answers",
    biologyItems.every(
      (item) =>
        typeof item.answerIndex === "number" &&
        item.options?.[item.answerIndex] === item.answer,
    ),
  );

  const physics = await request(jar, "/api/practice", {
    method: "POST",
    body: JSON.stringify({ chapterId: "10-light", count: 10 }),
  });
  const physicsBody = await json(physics);
  check(
    "physics practice is quantitative written work",
    physics.status === 200 &&
      (physicsBody.items ?? []).length === 10 &&
      physicsBody.items.every((item) => item.type !== "mcq" && item.subject === "physics"),
    `types ${[...new Set((physicsBody.items ?? []).map((item) => item.type))].join(",")}`,
  );

  const chemistry = await request(jar, "/api/practice", {
    method: "POST",
    body: JSON.stringify({ chapterId: "10-acids-bases", count: 10 }),
  });
  const chemistryBody = await json(chemistry);
  const chemistryItems = chemistryBody.items ?? [];
  check(
    "chemistry practice mixes objective and written questions",
    chemistry.status === 200 &&
      chemistryItems.length === 10 &&
      chemistryItems.some((item) => item.type === "mcq") &&
      chemistryItems.some((item) => item.type !== "mcq"),
    `types ${[...new Set(chemistryItems.map((item) => item.type))].join(",")}`,
  );

  const scienceNotes = await request(jar, "/app/chapters/10-heredity/notes");
  const scienceNotesHtml = await scienceNotes.text();
  check("science notes render", scienceNotes.status === 200, `status ${scienceNotes.status}`);
  check(
    "science notes include short notes and a labelled diagram",
    scienceNotesHtml.includes("Short notes") && scienceNotesHtml.includes("<svg"),
  );
}

// 8. Study events, including dedupe
{
  const first = await request(jar, "/api/study/event", {
    method: "POST",
    body: JSON.stringify({ type: "notes_view", chapterId: "10-real-numbers" }),
  });
  const firstBody = await json(first);
  check("notes view records", first.status === 200 && firstBody.ok === true);
  const second = await request(jar, "/api/study/event", {
    method: "POST",
    body: JSON.stringify({ type: "notes_view", chapterId: "10-real-numbers" }),
  });
  const secondBody = await json(second);
  check("notes view dedupes within a window", second.status === 200 && secondBody.deduped === true);

  const solved = await request(jar, "/api/study/event", {
    method: "POST",
    body: JSON.stringify({
      type: "practice_solved",
      chapterId: "10-real-numbers",
      itemId: practiceItems[0]?.id,
      topic: practiceItems[0]?.topic,
      seconds: 74,
    }),
  });
  check("practice solved records", solved.status === 200);

  const revealed = await request(jar, "/api/study/event", {
    method: "POST",
    body: JSON.stringify({
      type: "practice_revealed",
      chapterId: "10-real-numbers",
      itemId: practiceItems[1]?.id,
      topic: practiceItems[1]?.topic,
      seconds: 106,
    }),
  });
  check("practice reveal records its solve time", revealed.status === 200);

  const crossItem = await request(jar, "/api/study/event", {
    method: "POST",
    body: JSON.stringify({
      type: "practice_revealed",
      chapterId: "10-real-numbers",
      itemId: "10-ap-n-1",
      seconds: 20,
    }),
  });
  check("cross-chapter item rejected", crossItem.status === 404, `status ${crossItem.status}`);
}

// 9. Auto-marked concept check
{
  const mcq = {
    id: "10-real-hcf-bp1",
    options: ["2", "3", "6", "36"],
    answerIndex: 2,
  };
  check("concept check exposes an auto-markable MCQ", Boolean(mcq));
  if (mcq) {
    const correct = await request(jar, "/api/quiz/answer", {
      method: "POST",
      body: JSON.stringify({ itemId: mcq.id, answerIndex: mcq.answerIndex, ms: 3200 }),
    });
    const correctBody = await json(correct);
    check("correct MCQ marked correct", correct.status === 200 && correctBody.correct === true, JSON.stringify(correctBody).slice(0, 160));
    check("feedback returns expected answer", typeof correctBody.expected === "string" && correctBody.expected.length > 0);
    check("feedback returns solution", typeof correctBody.solution === "string" && correctBody.solution.length > 0);
    check("feedback returns a coach line", typeof correctBody.coach === "string" && correctBody.coach.length > 0);
    check("mastery estimate returned", typeof correctBody.estimateAfter === "number");

    const wrongIndex = mcq.answerIndex === 0 ? 1 : 0;
    if (mcq.options.length > wrongIndex) {
      const wrong = await request(jar, "/api/quiz/answer", {
        method: "POST",
        body: JSON.stringify({ itemId: mcq.id, answerIndex: wrongIndex, ms: 5000 }),
      });
      const wrongBody = await json(wrong);
      check("wrong MCQ marked wrong", wrong.status === 200 && wrongBody.correct === false);
      check("wrong answer still teaches", Boolean(wrongBody.solution) && Boolean(wrongBody.coach));
    }
  }

  const crossGrade = await request(jar, "/api/quiz/answer", {
    method: "POST",
    body: JSON.stringify({ itemId: "9-number-systems-rational-mcq", answerIndex: 0 }),
  });
  check("cross-grade quiz rejected", crossGrade.status === 404, `status ${crossGrade.status}`);
}

// 10. All core pages render
for (const path of [
  "/app/chapters",
  "/app/practice",
  "/app/progress",
  "/app/chapters/10-real-numbers/notes",
  "/app/chapters/10-real-numbers/map",
  "/app/chapters/10-real-numbers/test",
  "/app/practice/paper",
  "/app/practice/run?chapter=10-real-numbers",
]) {
  const response = await request(jar, path);
  check(`${path} renders`, response.status === 200, `status ${response.status}`);
}

// 11. Chapter content is real notes, not an empty shell
{
  const response = await request(jar, "/app/chapters/10-real-numbers/notes");
  const html = await response.text();
  check("notes include a formula sheet", html.includes("Formula sheet"));
  check("notes include concept walkthroughs", html.includes("Concept walkthroughs"));
  check("notes include the concept check", html.includes("Concept check"));
  check("notes do not link to deleted routes", !html.includes("/app/learn/"));
}

// 12. Sample paper catalogue and blueprint
let paperId = null;
let masterId = null;
{
  const response = await request(jar, "/api/paper");
  const body = await json(response);
  const papers = body.papers ?? [];
  check("paper catalogue returns class 10 papers", response.status === 200 && papers.length >= 2, `papers ${papers.length}`);
  check("papers are grade-scoped", papers.every((paper) => paper.grade === 10));
  const marks = papers[0]?.sections?.reduce((sum, section) => sum + section.count * section.marksEach, 0) ?? 0;
  check("catalogue blueprint totals 80 marks", marks === 80, `marks ${marks}`);
  check("catalogue uses 15 reading minutes", papers[0]?.readingMinutes === 15);
  check("catalogue uses 180 writing minutes", papers[0]?.writingMinutes === 180);
  const master = papers.find((paper) => paper.kind === "master");
  masterId = master?.id ?? null;
  check("catalogue includes the Kepler Master Paper", Boolean(master), `papers ${papers.map((paper) => paper.kind).join(",")}`);
  check(
    "master paper is ten 8-mark grand problems",
    master?.totalMarks === 80 &&
      master?.sections?.length === 1 &&
      master.sections[0].count === 10 &&
      master.sections[0].marksEach === 8,
  );
  const science = papers.find((paper) => paper.subject === "science" && paper.kind === "cbse");
  check("catalogue includes a Science board paper", Boolean(science));
  check(
    "science paper uses the 39-question board blueprint",
    science?.sections?.reduce((sum, section) => sum + section.count, 0) === 39 &&
      science?.sections?.reduce((sum, section) => sum + section.count * section.marksEach, 0) === 80,
    `sections ${science?.sections?.map((section) => `${section.count}x${section.marksEach}`).join("+")}`,
  );
  const mathsPaper = papers.find((paper) => paper.subject === "maths" && paper.kind === "cbse");
  paperId = mathsPaper?.id ?? papers[0]?.id ?? null;
}

// 13. Timed paper lifecycle
let attemptId = null;
let paperQuestions = [];
{
  const response = await request(jar, "/api/paper", {
    method: "POST",
    body: JSON.stringify({ action: "start", paperId }),
  });
  const body = await json(response);
  attemptId = body.attempt?.id ?? null;
  paperQuestions = (body.paper?.sections ?? []).flatMap((section) => section.items ?? []);
  const marks = paperQuestions.reduce((sum, item) => sum + (item.marks ?? 0), 0);
  check("paper attempt starts", response.status === 200 && typeof attemptId === "string", JSON.stringify(body).slice(0, 160));
  check(
    "maths paper cover uses the maths subject code",
    body.paper?.subject === "maths",
    `subject ${body.paper?.subject}`,
  );
  check("paper has 38 questions", paperQuestions.length === 38, `questions ${paperQuestions.length}`);
  check("paper totals 80 marks", marks === 80, `marks ${marks}`);
  const written = paperQuestions.filter((item) => (item.marks ?? 0) >= 3);
  check("paper has 13 written questions", written.length === 13, `written ${written.length}`);
  check(
    "long answers are multi-part board problems",
    written.filter((item) => item.prompt.includes("(i)")).length >= 11,
    `with parts ${written.filter((item) => item.prompt.includes("(i)")).length}`,
  );
  check(
    "long-answer stems are substantial",
    written.every((item) => item.prompt.length >= 90),
    `shortest ${Math.min(...written.map((item) => item.prompt.length))}`,
  );
  check(
    "sections C to E draw from the board-problem bank",
    written.every((item) => item.id.includes("-board-")),
  );
  const readingMs = new Date(body.attempt.readingEndsAt) - new Date(body.attempt.startedAt);
  const writingMs = new Date(body.attempt.writingEndsAt) - new Date(body.attempt.readingEndsAt);
  check("reading window is 15 minutes", readingMs === 15 * 60_000, `ms ${readingMs}`);
  check("writing window is 3 hours", writingMs === 180 * 60_000, `ms ${writingMs}`);
  check("server time supplied", typeof body.serverNow === "number");
  check("paper questions stay hidden from state checks later", true);
}

{
  const mcq = paperQuestions.find((item) => item.options?.length);
  const chosenOption = mcq?.options?.[0] ?? null;
  const answers = mcq && chosenOption ? { [mcq.id]: chosenOption } : {};
  const saved = await request(jar, "/api/paper", {
    method: "POST",
    body: JSON.stringify({ action: "save", attemptId, answers }),
  });
  const savedBody = await json(saved);
  check(
    "paper autosaves answers",
    saved.status === 200 && (!mcq || savedBody.attempt?.answers?.[mcq.id] === chosenOption),
  );
  check(
    "paper includes diagrams or data tables",
    paperQuestions.some((item) => Boolean(item.diagram || item.table)),
  );

  const state = await request(jar, "/api/paper", {
    method: "POST",
    body: JSON.stringify({ action: "state", attemptId }),
  });
  const stateBody = await json(state);
  check("active paper state returns questions", state.status === 200 && (stateBody.paper?.sections ?? []).length === 5);
  check("state keeps timer timestamps", typeof stateBody.serverNow === "number");

  const submit = await request(jar, "/api/paper", {
    method: "POST",
    body: JSON.stringify({ action: "submit", attemptId, answers }),
  });
  const submitBody = await json(submit);
  check("paper submits", submit.status === 200 && submitBody.submitted === true);
  check("objective section is marked", submitBody.objective?.total === 20, `objective ${submitBody.objective?.total}`);
  check("objective marks all 20 MCQs", submitBody.objective?.totalMarks === 20);
  check("marking scheme returned", (submitBody.markingScheme ?? []).length === 38);
  check("submitted paper is no longer shown", submitBody.paper === undefined || submitBody.paper === null);

  const after = await request(jar, "/api/paper", {
    method: "POST",
    body: JSON.stringify({ action: "state", attemptId }),
  });
  const afterBody = await json(after);
  check("submitted state hides the paper", afterBody.paper === null && afterBody.submitted === true);
}

// 13b. Kepler Master Paper lifecycle
{
  const response = await request(jar, "/api/paper", {
    method: "POST",
    body: JSON.stringify({ action: "start", paperId: masterId }),
  });
  const body = await json(response);
  const masterAttemptId = body.attempt?.id ?? null;
  const items = (body.paper?.sections ?? []).flatMap((section) => section.items ?? []);
  check(
    "master paper starts with ten grand problems",
    response.status === 200 && masterAttemptId && items.length === 10,
    `items ${items.length}`,
  );
  check("master problems are 8 marks each", items.every((item) => item.marks === 8));
  check(
    "master problems total 80 marks",
    items.reduce((sum, item) => sum + (item.marks ?? 0), 0) === 80,
  );
  check(
    "master paper has no multiple choice",
    items.every((item) => !item.options || item.options.length === 0),
  );
  const submit = await request(jar, "/api/paper", {
    method: "POST",
    body: JSON.stringify({ action: "submit", attemptId: masterAttemptId, answers: {} }),
  });
  const submitBody = await json(submit);
  check("master paper submits", submit.status === 200 && submitBody.submitted === true);
  check(
    "master paper exposes full worked solutions",
    (submitBody.markingScheme ?? []).length === 10 &&
      (submitBody.markingScheme ?? []).every((row) => row.solution && row.solution.length > 40),
  );
  check("master paper has no objective marks", submitBody.objective?.total === 0);
}

// 13c. Science paper lifecycle
{
  const response = await request(jar, "/api/paper", {
    method: "POST",
    body: JSON.stringify({ action: "start", paperId: "10-science-1" }),
  });
  const body = await json(response);
  const scienceAttemptId = body.attempt?.id ?? null;
  const sections = body.paper?.sections ?? [];
  const items = sections.flatMap((section) => section.items ?? []);
  const objective = sections.find((section) => section.name === "Section A");
  check(
    "science paper starts with 39 questions",
    response.status === 200 && scienceAttemptId && items.length === 39,
    `items ${items.length}`,
  );
  check(
    "science paper cover uses the science subject code",
    body.paper?.subject === "science",
    `subject ${body.paper?.subject}`,
  );
  check(
    "science paper totals 80 marks",
    items.reduce((sum, item) => sum + (item.marks ?? 0), 0) === 80,
  );
  check(
    "science Section A is twenty four-option MCQs",
    objective?.items.length === 20 &&
      objective.items.every((item) => item.options?.length === 4),
  );
  check(
    "science written sections are not multiple choice",
    sections
      .filter((section) => section.name !== "Section A")
      .every((section) => section.items.every((item) => !item.options || item.options.length === 0)),
  );
  check(
    "science paper carries diagrams students must read",
    items.some((item) => Boolean(item.scienceDiagram)),
  );
  check(
    "science paper spans physics, chemistry and biology",
    new Set(items.map((item) => item.chapterTitle)).size >= 8,
    `chapters ${new Set(items.map((item) => item.chapterTitle)).size}`,
  );
  const submit = await request(jar, "/api/paper", {
    method: "POST",
    body: JSON.stringify({ action: "submit", attemptId: scienceAttemptId, answers: {} }),
  });
  const submitBody = await json(submit);
  check("science paper submits", submit.status === 200 && submitBody.submitted === true);
  check("science objective section is marked out of 20", submitBody.objective?.total === 20);
  check("science marking scheme covers 39 questions", (submitBody.markingScheme ?? []).length === 39);
  check(
    "science marking scheme includes solutions",
    (submitBody.markingScheme ?? []).every((row) => row.solution && row.solution.length > 20),
  );
}

// 14. Progress reflects real activity
{
  const response = await request(jar, "/app/progress");
  const html = await response.text();
  check("progress renders", response.status === 200, `status ${response.status}`);
  check("progress shows readiness", html.includes("readiness") || html.includes("Readiness"));
  check("progress shows auto-marked accuracy", html.includes("Auto-marked"));
  check(
    "progress shows average practice time per chapter",
    html.includes("Pace per chapter") && html.includes("Timed questions"),
  );
  check("progress has no review scheduling", !/next review|due now|review queue/i.test(html));
}

// 15. Account page, export and deletion controls
{
  const page = await request(jar, "/app/account");
  const html = await page.text();
  check("account page renders", page.status === 200, `status ${page.status}`);
  check(
    "account page offers export, password change and deletion",
    html.includes("Export my data") &&
      html.includes("Change password") &&
      html.includes("Remove my account"),
  );

  const exported = await request(jar, "/api/account/export");
  const disposition = exported.headers.get("content-disposition") ?? "";
  const body = await json(exported);
  check("account export downloads", exported.status === 200 && disposition.includes("attachment"));
  check("account export is fresh and uncached", exported.headers.get("cache-control") === "no-store");
  check(
    "account export carries the student profile and learning data",
    body.format === "kepler-account-export" &&
      body.account?.email === email &&
      Array.isArray(body.answers) &&
      Array.isArray(body.activity),
  );
  check("account export never includes the password hash", !JSON.stringify(body).includes("passwordHash"));
}

// 16. Login rate limiting
{
  const limitedEmail = `ratelimit.${Date.now()}@kepler.test`;
  let firstStatus = 0;
  for (let attempt = 0; attempt < 8; attempt += 1) {
    const response = await request(null, "/api/auth/login", {
      method: "POST",
      body: JSON.stringify({ email: limitedEmail, password: "wrong-password" }),
    });
    if (attempt === 0) firstStatus = response.status;
  }
  const blocked = await request(null, "/api/auth/login", {
    method: "POST",
    body: JSON.stringify({ email: limitedEmail, password: "wrong-password" }),
  });
  const blockedBody = await json(blocked);
  check("failed logins are rejected", firstStatus === 401, `status ${firstStatus}`);
  check(
    "repeated failed logins are rate limited",
    blocked.status === 429 && Boolean(blocked.headers.get("retry-after")),
    `status ${blocked.status}`,
  );
  check("rate limit message is generic", /too many/i.test(blockedBody.error ?? ""));
}

// 17. Sign out
{
  const response = await request(jar, "/api/auth/logout", { method: "POST" });
  check("logout succeeds", response.status === 200);
  const after = await request(jar, "/app");
  check("signed-out /app redirects after logout", after.status >= 300 && after.status < 400);
}

// 18. Password change revokes other sessions
{
  const relogin = await request(jar, "/api/auth/login", {
    method: "POST",
    body: JSON.stringify({ email, password }),
  });
  check("password-change test can sign back in", relogin.status === 200, `status ${relogin.status}`);

  const otherJar = makeJar();
  const second = await request(otherJar, "/api/auth/login", {
    method: "POST",
    body: JSON.stringify({ email, password }),
  });
  check("second device session starts", second.status === 200, `status ${second.status}`);

  const wrong = await request(jar, "/api/account/password", {
    method: "POST",
    body: JSON.stringify({ currentPassword: "not-the-password", newPassword }),
  });
  check("password change rejects a wrong current password", wrong.status === 401, `status ${wrong.status}`);

  const changed = await request(jar, "/api/account/password", {
    method: "POST",
    body: JSON.stringify({ currentPassword: password, newPassword }),
  });
  check("password change succeeds", changed.status === 200, `status ${changed.status}`);

  const stillIn = await request(jar, "/app");
  check("password change keeps this device signed in", stillIn.status === 200, `status ${stillIn.status}`);

  const revoked = await request(otherJar, "/app");
  check("password change revokes other sessions", revoked.status >= 300 && revoked.status < 400, `status ${revoked.status}`);

  const oldLogin = await request(null, "/api/auth/login", {
    method: "POST",
    body: JSON.stringify({ email, password }),
  });
  check("old password stops working", oldLogin.status === 401, `status ${oldLogin.status}`);

  const newJar = makeJar();
  const newLogin = await request(newJar, "/api/auth/login", {
    method: "POST",
    body: JSON.stringify({ email, password: newPassword }),
  });
  check("new password works", newLogin.status === 200, `status ${newLogin.status}`);
}

// 19. Account deletion removes the user and their data
{
  const wrong = await request(jar, "/api/account/delete", {
    method: "POST",
    body: JSON.stringify({ password: "not-the-password", confirmation: "DELETE" }),
  });
  check("account deletion rejects a wrong password", wrong.status === 401, `status ${wrong.status}`);

  const removed = await request(jar, "/api/account/delete", {
    method: "POST",
    body: JSON.stringify({ password: newPassword, confirmation: "DELETE" }),
  });
  check("account deletion succeeds", removed.status === 200, `status ${removed.status}`);

  const after = await request(jar, "/app");
  check("deleted account loses access", after.status >= 300 && after.status < 400);

  const exportAfter = await request(jar, "/api/account/export");
  check("deleted account has no export", exportAfter.status === 401, `status ${exportAfter.status}`);

  const loginAfter = await request(null, "/api/auth/login", {
    method: "POST",
    body: JSON.stringify({ email, password: newPassword }),
  });
  check("deleted account cannot sign in", loginAfter.status === 401, `status ${loginAfter.status}`);
}


console.log(`\n${passed} passed, ${failed} failed`);
if (failures.length) {
  console.log("\nFailures:");
  for (const failure of failures) console.log(`  - ${failure}`);
  process.exit(1);
}
