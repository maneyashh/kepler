import { CONCEPTS } from "./curriculum";
import type {
  AccessibilitySettings,
  DayPoint,
  DB,
  MasteryState,
  Mission,
  Misconception,
  Session,
  Student,
  Wellbeing,
} from "./types";
import { clamp, round, todayKey } from "./utils";
import { computeIllumination, planDay } from "./twin-engine";

const DAY = 86_400_000;

function dateDaysAgo(days: number) {
  return new Date(Date.now() - days * DAY).toISOString();
}

function hash(input: string) {
  let value = 2166136261;
  for (let i = 0; i < input.length; i += 1) {
    value ^= input.charCodeAt(i);
    value = Math.imul(value, 16777619);
  }
  return value >>> 0;
}

function mulberry32(seed: number) {
  let a = seed;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function makeMastery(
  seed: string,
  base: number,
  overrides: Record<string, number> = {},
): Record<string, MasteryState> {
  const random = mulberry32(hash(seed));
  const mastery: Record<string, MasteryState> = {};
  for (const concept of CONCEPTS) {
    const jitter = (random() - 0.5) * 24;
    const difficultyPenalty = (concept.difficulty - 2) * 4;
    const raw = overrides[concept.id] ?? base + jitter - difficultyPenalty;
    const score = round(clamp(raw, 3, 96));
    mastery[concept.id] = {
      conceptId: concept.id,
      score,
      confidence: round(clamp(score + (random() - 0.5) * 22, 5, 98)),
      evidence: 1 + Math.floor(random() * 6),
      lastSeen: dateDaysAgo(Math.floor(random() * 9)),
      trend: round((random() - 0.4) * 8),
    };
  }
  return mastery;
}

function makeHistory(seed: string, base: number, days = 14): DayPoint[] {
  const random = mulberry32(hash(seed));
  const history: DayPoint[] = [];
  for (let index = days - 1; index >= 0; index -= 1) {
    const date = new Date(Date.now() - index * DAY).toISOString().slice(0, 10);
    const weekend = [0, 6].includes(new Date(`${date}T12:00:00`).getDay());
    const minutes = weekend
      ? Math.floor(random() * 10)
      : Math.floor(8 + random() * 22);
    history.push({
      date,
      minutes,
      illumination: round(clamp(base - index * 0.45 + (random() - 0.5) * 3, 5, 95)),
      energy: 1 + Math.floor(random() * 5),
      focus: round(clamp(54 + random() * 38, 10, 98)),
    });
  }
  return history;
}

function makePastSession(input: {
  id: string;
  conceptId: string;
  title: string;
  objective: string;
  type: Mission["type"];
  daysAgo: number;
  minutes: number;
  masteryBefore: number;
  masteryAfter: number;
  confidence: number;
  takeaway: string;
  tutor: string;
  student: string;
  gain: number;
  mode: Mission["mode"];
}): Session {
  const completed = new Date(Date.now() - input.daysAgo * DAY);
  const started = new Date(completed.getTime() - input.minutes * 60_000);
  const mission: Mission = {
    id: `mission-seed-${input.id}`,
    conceptId: input.conceptId,
    type: input.type,
    title: input.title,
    objective: input.objective,
    minutes: input.minutes,
    rationale: "A mission from an earlier day, kept as part of Maya's history.",
    status: "done",
    gain: input.gain,
    mode: input.mode,
  };

  return {
    id: `ses-seed-${input.id}`,
    studentId: "maya-chen",
    missionId: mission.id,
    mission,
    conceptId: input.conceptId,
    phase: "done",
    messages: [
      {
        id: `msg-seed-${input.id}-1`,
        role: "tutor",
        text: input.tutor,
        at: started.toISOString(),
        phase: "elicit",
      },
      {
        id: `msg-seed-${input.id}-2`,
        role: "student",
        text: input.student,
        at: new Date(started.getTime() + 60_000).toISOString(),
        phase: "explain",
      },
      {
        id: `msg-seed-${input.id}-3`,
        role: "tutor",
        text: "You explained that in your own words. What feels different now?",
        at: new Date(completed.getTime() - 60_000).toISOString(),
        phase: "reflect",
      },
    ],
    startedAt: started.toISOString(),
    completedAt: completed.toISOString(),
    reflection: {
      confidence: input.confidence,
      takeaway: input.takeaway,
      submittedAt: completed.toISOString(),
    },
    masteryBefore: input.masteryBefore,
    masteryAfter: input.masteryAfter,
    lastSignal: 0.8,
    notes: ["Completed on an earlier day. Kept as evidence for the twin."],
  };
}

function makeMisconception(
  id: string,
  conceptId: string,
  label: string,
  description: string,
  severity: number,
  rootConceptId?: string,
  evidence = "Detected during a recent check-in.",
  status: Misconception["status"] = "active",
  daysAgo = 4,
): Misconception {
  return {
    id,
    conceptId,
    label,
    description,
    rootConceptId,
    severity,
    status,
    detectedAt: dateDaysAgo(daysAgo),
    evidence,
  };
}

const DEFAULT_ACCESSIBILITY: AccessibilitySettings = {
  dyslexiaFont: false,
  readAloud: false,
  highContrast: false,
  reduceMotion: false,
  lowBandwidth: false,
  largeText: false,
  language: "en",
};

function makeStudent(input: {
  id: string;
  name: string;
  firstName: string;
  pronouns: string;
  avatarHue: number;
  interests: string[];
  goals: string[];
  examInDays?: number | null;
  base: number;
  overrides?: Record<string, number>;
  misconceptions: Misconception[];
  wellbeing: Wellbeing;
  accessibility?: Partial<AccessibilitySettings>;
  streak?: number;
  calibration?: { predicted: number; actual: number; samples: number };
  historyDays?: number;
}): Student {
  const mastery = makeMastery(input.id, input.base, input.overrides);
  const twin = {
    mastery,
    misconceptions: input.misconceptions,
    calibration:
      input.calibration ??
      { predicted: 68, actual: 62, samples: 7 },
    preferredRepresentations: ["visual", "conversation"],
    pace: 1,
    illumination: computeIllumination(mastery),
    lastUpdated: dateDaysAgo(0.02),
  };
  const history = makeHistory(input.id, twin.illumination, input.historyDays ?? 14);
  const today = todayKey();
  if (!history.some((point) => point.date === today)) {
    history.push({
      date: today,
      minutes: 0,
      illumination: twin.illumination,
      energy: input.wellbeing.energy,
      focus: 60,
    });
  }
  return {
    id: input.id,
    name: input.name,
    firstName: input.firstName,
    grade: "Grade 7",
    pronouns: input.pronouns,
    avatarHue: input.avatarHue,
    interests: input.interests,
    goals: input.goals,
    examInDays: input.examInDays ?? null,
    language: "en",
    accessibility: { ...DEFAULT_ACCESSIBILITY, ...input.accessibility },
    wellbeing: input.wellbeing,
    twin,
    streak: input.streak ?? 4,
    history,
    lastActive: dateDaysAgo(0.03),
  };
}

export function createSeedDB(): DB {
  const now = new Date().toISOString();

  const maya = makeStudent({
    id: "maya-chen",
    name: "Maya Chen",
    firstName: "Maya",
    pronouns: "she/her",
    avatarHue: 38,
    interests: ["space", "basketball", "drawing"],
    goals: [
      "Feel ready for Friday's fractions check-in",
      "Read a whole chapter without re-reading every page",
    ],
    examInDays: 6,
    base: 52,
    overrides: {
      "fraction-meaning": 56,
      "equivalent-fractions": 61,
      "comparing-fractions": 27,
      "adding-fractions": 44,
      "fraction-decimal": 69,
      "decimal-percent": 34,
      "ratio-reasoning": 23,
      "linear-relationships": 8,
      photosynthesis: 72,
      "cellular-respiration": 37,
      "carbon-cycle": 29,
      "ecosystem-energy": 21,
      genetics: 6,
      inference: 74,
      evidence: 66,
      thesis: 42,
      "author-purpose": 57,
      rhetoric: 11,
    },
    misconceptions: [
      makeMisconception(
        "m-whole-number-bias",
        "comparing-fractions",
        "Bigger denominator, bigger fraction",
        "Reads 1/4 as larger than 1/3 because 4 is bigger than 3.",
        78,
        "fraction-meaning",
        "Said 1/4 > 1/3 and explained, 'because four is bigger than three.'",
        "active",
        3,
      ),
      makeMisconception(
        "m-add-across",
        "adding-fractions",
        "Add straight across",
        "Adds numerators and denominators: 1/2 + 1/3 = 2/5.",
        54,
        "equivalent-fractions",
        "On the exit ticket, wrote 2/5 for 1/2 + 1/3.",
        "active",
        5,
      ),
      makeMisconception(
        "m-plant-food",
        "photosynthesis",
        "Plants eat soil",
        "Believes plants get their food from soil rather than making glucose from light, water, and CO2.",
        66,
        undefined,
        "Science journal: 'The plant eats nutrients from the dirt.'",
        "active",
        6,
      ),
      makeMisconception(
        "m-inference-guess",
        "inference",
        "Inference is guessing",
        "Treats inference as an unsupported guess rather than a conclusion grounded in evidence.",
        41,
        "evidence",
        "Said an inference is 'when you guess what happens next.'",
        "active",
        4,
      ),
      makeMisconception(
        "m-fraction-parts",
        "fraction-meaning",
        "Fractions are two whole numbers",
        "Read 3/4 as 'three and four' rather than three parts of four.",
        8,
        undefined,
        "Repaired on Nov 22 after a visual lesson.",
        "repaired",
        14,
      ),
    ],
    wellbeing: {
      energy: 2,
      stress: 4,
      availableMinutes: 25,
      lastCheckIn: now,
      note: "Long day. Basketball practice was cancelled, which helped.",
    },
    accessibility: {
      dyslexiaFont: true,
      lowBandwidth: true,
      readAloud: false,
    },
    streak: 6,
    calibration: { predicted: 74, actual: 58, samples: 11 },
    historyDays: 14,
  });

  const diego = makeStudent({
    id: "diego-alvarez",
    name: "Diego Alvarez",
    firstName: "Diego",
    pronouns: "he/him",
    avatarHue: 18,
    interests: ["music", "football"],
    goals: ["Stay ahead in math"],
    base: 61,
    misconceptions: [
      makeMisconception(
        "m-whole-number-bias",
        "comparing-fractions",
        "Bigger denominator, bigger fraction",
        "Reads 1/4 as larger than 1/3 because 4 is bigger than 3.",
        71,
        "fraction-meaning",
      ),
      makeMisconception(
        "m-add-across",
        "adding-fractions",
        "Add straight across",
        "Adds numerators and denominators: 1/2 + 1/3 = 2/5.",
        48,
        "equivalent-fractions",
      ),
    ],
    wellbeing: { energy: 4, stress: 2, availableMinutes: 35, lastCheckIn: now },
    streak: 9,
  });

  const amara = makeStudent({
    id: "amara-okafor",
    name: "Amara Okafor",
    firstName: "Amara",
    pronouns: "she/her",
    avatarHue: 168,
    interests: ["astronomy", "poetry"],
    goals: ["Understand how living systems move energy"],
    base: 64,
    misconceptions: [
      makeMisconception(
        "m-plant-food",
        "photosynthesis",
        "Plants eat soil",
        "Believes plants get their food from soil rather than making glucose.",
        64,
      ),
      makeMisconception(
        "m-inference-guess",
        "inference",
        "Inference is guessing",
        "Treats inference as an unsupported guess.",
        38,
        "evidence",
      ),
    ],
    wellbeing: { energy: 3, stress: 3, availableMinutes: 30, lastCheckIn: now },
    streak: 3,
  });

  const liam = makeStudent({
    id: "liam-park",
    name: "Liam Park",
    firstName: "Liam",
    pronouns: "he/him",
    avatarHue: 210,
    interests: ["games", "space"],
    goals: ["Get through the week without falling behind"],
    base: 47,
    misconceptions: [
      makeMisconception(
        "m-whole-number-bias",
        "comparing-fractions",
        "Bigger denominator, bigger fraction",
        "Reads 1/4 as larger than 1/3 because 4 is bigger than 3.",
        83,
        "fraction-meaning",
      ),
      makeMisconception(
        "m-add-across",
        "adding-fractions",
        "Add straight across",
        "Adds numerators and denominators.",
        61,
        "equivalent-fractions",
      ),
      makeMisconception(
        "m-plant-food",
        "photosynthesis",
        "Plants eat soil",
        "Believes plants get their food from soil.",
        44,
      ),
    ],
    wellbeing: {
      energy: 2,
      stress: 5,
      availableMinutes: 15,
      lastCheckIn: now,
      note: "Three assessments this week.",
    },
    accessibility: { reduceMotion: true, readAloud: true },
    streak: 1,
  });

  const sofia = makeStudent({
    id: "sofia-rossi",
    name: "Sofia Rossi",
    firstName: "Sofia",
    pronouns: "she/her",
    avatarHue: 330,
    interests: ["art", "animals"],
    goals: ["Draw a comic about the carbon cycle"],
    base: 70,
    misconceptions: [
      makeMisconception(
        "m-whole-number-bias",
        "comparing-fractions",
        "Bigger denominator, bigger fraction",
        "Reads 1/4 as larger than 1/3 because 4 is bigger than 3.",
        57,
        "fraction-meaning",
      ),
    ],
    wellbeing: { energy: 4, stress: 2, availableMinutes: 40, lastCheckIn: now },
    streak: 12,
  });

  const noah = makeStudent({
    id: "noah-williams",
    name: "Noah Williams",
    firstName: "Noah",
    pronouns: "he/him",
    avatarHue: 280,
    interests: ["basketball", "music"],
    goals: ["Read with more confidence"],
    base: 58,
    misconceptions: [
      makeMisconception(
        "m-inference-guess",
        "inference",
        "Inference is guessing",
        "Treats inference as an unsupported guess.",
        52,
        "evidence",
      ),
      makeMisconception(
        "m-plant-food",
        "photosynthesis",
        "Plants eat soil",
        "Believes plants get their food from soil.",
        49,
      ),
    ],
    wellbeing: { energy: 3, stress: 4, availableMinutes: 20, lastCheckIn: now },
    accessibility: { largeText: true },
    streak: 2,
  });

  const priya = makeStudent({
    id: "priya-shah",
    name: "Priya Shah",
    firstName: "Priya",
    pronouns: "she/her",
    avatarHue: 130,
    interests: ["coding", "chess"],
    goals: ["Go deeper in reading"],
    base: 74,
    misconceptions: [
      makeMisconception(
        "m-whole-number-bias",
        "comparing-fractions",
        "Bigger denominator, bigger fraction",
        "Reads 1/4 as larger than 1/3 because 4 is bigger than 3.",
        62,
        "fraction-meaning",
      ),
      makeMisconception(
        "m-inference-guess",
        "inference",
        "Inference is guessing",
        "Treats inference as an unsupported guess.",
        33,
        "evidence",
      ),
    ],
    wellbeing: { energy: 5, stress: 1, availableMinutes: 45, lastCheckIn: now },
    streak: 18,
  });

  const ethan = makeStudent({
    id: "ethan-kim",
    name: "Ethan Kim",
    firstName: "Ethan",
    pronouns: "he/him",
    avatarHue: 50,
    interests: ["space", "robotics"],
    goals: ["Build the Mars rover project"],
    base: 55,
    misconceptions: [
      makeMisconception(
        "m-whole-number-bias",
        "comparing-fractions",
        "Bigger denominator, bigger fraction",
        "Reads 1/4 as larger than 1/3 because 4 is bigger than 3.",
        46,
        "fraction-meaning",
      ),
      makeMisconception(
        "m-add-across",
        "adding-fractions",
        "Add straight across",
        "Adds numerators and denominators.",
        37,
        "equivalent-fractions",
      ),
      makeMisconception(
        "m-plant-food",
        "photosynthesis",
        "Plants eat soil",
        "Believes plants get their food from soil.",
        55,
      ),
    ],
    wellbeing: { energy: 3, stress: 3, availableMinutes: 30, lastCheckIn: now },
    streak: 7,
  });

  const students = [maya, diego, amara, liam, sofia, noah, priya, ethan];
  const plans: DB["plans"] = {};
  for (const student of students) {
    plans[student.id] = planDay(student);
  }

  const pastSessions: Session[] = [
    makePastSession({
      id: "photosynthesis",
      conceptId: "photosynthesis",
      title: "Plants make their own food",
      objective: "Replace 'plants eat soil' with a light-and-water model of plant food.",
      type: "strengthen",
      daysAgo: 3,
      minutes: 9,
      masteryBefore: 63,
      masteryAfter: 72,
      confidence: 4,
      takeaway: "Plants make their own food from light. The soil is just their home.",
      tutor: "Where does a plant get its food from?",
      student: "Not the soil. It makes it from light and water.",
      gain: 9,
      mode: "visual",
    }),
    makePastSession({
      id: "inference",
      conceptId: "inference",
      title: "Reading between the lines",
      objective: "Use clues in a sentence to infer something the author never states.",
      type: "retrieve",
      daysAgo: 8,
      minutes: 12,
      masteryBefore: 70,
      masteryAfter: 76,
      confidence: 3,
      takeaway: "I can infer things even when the book does not say them out loud.",
      tutor: "The character pulls her coat tight. What can you infer?",
      student: "That it is cold, even if the book never says cold.",
      gain: 6,
      mode: "text",
    }),
  ];

  return {
    version: 1,
    students,
    plans,
    sessions: pastSessions,
    class: {
      id: "section-7b",
      name: "Section 7B",
      teacher: "Ms. Rivera",
      studentIds: students.map((student) => student.id),
    },
    lessons: [
      {
        id: "lesson-seed-whole-number",
        misconceptionId: "m-whole-number-bias",
        title: "The bigger denominator trap",
        duration: 10,
        objective:
          "Help students replace 'bigger denominator = bigger fraction' with a model based on the size of the pieces.",
        steps: [
          {
            title: "Surface the trap",
            detail:
              "Ask students to vote on 1/4 vs 1/3. Do not reveal the answer. Let them commit to a prediction and explain it to a partner.",
            minutes: 2,
          },
          {
            title: "See the pieces",
            detail:
              "Draw two identical bars. Cut one into 4 equal pieces and one into 3. Shade one piece in each. Ask which single piece is bigger.",
            minutes: 4,
          },
          {
            title: "Name the model",
            detail:
              "Students say the rule in their own words: more cuts, smaller pieces. Compare it to their first prediction without shame.",
            minutes: 2,
          },
          {
            title: "Transfer",
            detail:
              "Give one new pair with different numerators. Students answer individually so you can see who still needs the visual.",
            minutes: 2,
          },
        ],
        check:
          "Ask: 'Which is larger, 2/5 or 2/3? Explain using the size of the pieces.' Look for reasoning about piece size, not just the answer.",
        rationale:
          "Five students share this misconception. A short, visual confrontation is more efficient than re-teaching the whole unit.",
        createdAt: now,
      },
    ],
  };
}
