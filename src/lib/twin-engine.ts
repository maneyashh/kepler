import { CONCEPTS, getConcept } from "./curriculum";
import type {
  DailyPlan,
  MasteryState,
  Misconception,
  Mission,
  Student,
  Subject,
} from "./types";
import { average, clamp, greetingFor, nowISO, round, todayKey } from "./utils";

const REPAIR_TITLES: Record<string, string> = {
  "m-whole-number-bias": "The bigger denominator trap",
  "m-add-across": "Pieces that don't match",
  "m-plant-food": "Where a plant's food really comes from",
  "m-inference-guess": "A guess with evidence",
  "m-fraction-parts": "Parts of one whole",
};

const REPAIR_OBJECTIVES: Record<string, string> = {
  "m-whole-number-bias":
    "Replace 'bigger denominator = bigger fraction' with a model based on the size of the pieces.",
  "m-add-across":
    "See why fractions need equal-sized pieces before they can be added.",
  "m-plant-food":
    "Build the idea that plants make glucose from light, water, and carbon dioxide.",
  "m-inference-guess":
    "Turn 'guessing' into a conclusion supported by evidence and background knowledge.",
  "m-fraction-parts":
    "Read a fraction as one relationship between a part and a whole.",
};

export function emptyMastery(conceptId: string, score = 0): MasteryState {
  return {
    conceptId,
    score,
    confidence: Math.round(score * 0.8),
    evidence: score > 0 ? 1 : 0,
    lastSeen: null,
    trend: 0,
  };
}

export function computeIllumination(mastery: Record<string, MasteryState>) {
  let weighted = 0;
  let total = 0;
  for (const concept of CONCEPTS) {
    const state = mastery[concept.id];
    if (!state) continue;
    const weight = concept.size * (1 + concept.difficulty * 0.12);
    weighted += state.score * weight;
    total += weight;
  }
  return total ? round(weighted / total) : 0;
}

export function recomputeTwin(student: Student): Student {
  return {
    ...student,
    twin: {
      ...student.twin,
      illumination: computeIllumination(student.twin.mastery),
      lastUpdated: nowISO(),
    },
  };
}

function lowEnergy(student: Student) {
  return student.wellbeing.energy <= 2;
}

function preferredMode(student: Student): Mission["mode"] {
  if (student.accessibility.readAloud) return "audio";
  if (lowEnergy(student) || student.accessibility.dyslexiaFont) return "visual";
  return "mixed";
}

function buildRepair(student: Student, misconception: Misconception, minutes: number): Mission {
  const concept = getConcept(misconception.conceptId);
  return {
    id: `${student.id}-${todayKey()}-repair-${misconception.id}`,
    conceptId: concept.id,
    type: "repair",
    title: REPAIR_TITLES[misconception.id] ?? `Repair: ${misconception.label}`,
    objective:
      REPAIR_OBJECTIVES[misconception.id] ??
      `Replace "${misconception.label}" with a model that works.`,
    minutes,
    rationale: `The twin found this misconception blocking ${concept.name}. It is the highest-leverage repair today.`,
    status: "ready",
    gain: Math.round(misconception.severity * 0.62),
    mode: preferredMode(student),
  };
}

function buildStrengthen(student: Student, conceptId: string, minutes: number): Mission {
  const concept = getConcept(conceptId);
  return {
    id: `${student.id}-${todayKey()}-strengthen-${conceptId}`,
    conceptId,
    type: "strengthen",
    title: `Shore up: ${concept.name}`,
    objective: concept.bigIdea,
    minutes,
    rationale: `This is the foundation underneath today's misconception. A small repair here makes the next idea easier.`,
    status: "ready",
    gain: Math.round((100 - (student.twin.mastery[conceptId]?.score ?? 0)) * 0.35),
    mode: preferredMode(student),
  };
}

function buildRetrieval(student: Student, conceptId: string, minutes: number): Mission {
  const concept = getConcept(conceptId);
  return {
    id: `${student.id}-${todayKey()}-retrieve-${conceptId}`,
    conceptId,
    type: "retrieve",
    title: `Keep ${concept.name.toLowerCase()} warm`,
    objective: `Retrieve one idea without notes. Retrieval is what makes memory durable.`,
    minutes,
    rationale: `You learned this recently. A short retrieval now protects it from fading.`,
    status: "ready",
    gain: 18,
    mode: preferredMode(student),
  };
}

function buildStretch(student: Student, conceptId: string, minutes: number): Mission {
  const concept = getConcept(conceptId);
  return {
    id: `${student.id}-${todayKey()}-stretch-${conceptId}`,
    conceptId,
    type: "stretch",
    title: `Reach: ${concept.name}`,
    objective: concept.bigIdea,
    minutes,
    rationale: `Its foundations are ready. This is a gentle step beyond the current orbit.`,
    status: "ready",
    gain: 24,
    mode: preferredMode(student),
  };
}

export function planDay(student: Student): DailyPlan {
  const active = student.twin.misconceptions
    .filter((item) => item.status !== "repaired")
    .sort((a, b) => b.severity - a.severity);
  const top = active[0];
  const energy = student.wellbeing.energy;
  const available = Math.max(8, student.wellbeing.availableMinutes);
  const cap = energy <= 2 ? Math.min(available, 18) : available;
  const missions: Mission[] = [];
  const used = new Set<string>();
  let minutesUsed = 0;

  const repairMinutes = energy <= 2 ? 7 : 9;
  if (top && minutesUsed + repairMinutes <= cap) {
    missions.push(buildRepair(student, top, repairMinutes));
    used.add(top.conceptId);
    minutesUsed += repairMinutes;
  }

  const root = top?.rootConceptId;
  if (root && !used.has(root)) {
    const rootMinutes = energy <= 2 ? 6 : 7;
    if (minutesUsed + rootMinutes <= cap) {
      missions.push(buildStrengthen(student, root, rootMinutes));
      used.add(root);
      minutesUsed += rootMinutes;
    }
  } else {
    const weakest = CONCEPTS.filter((concept) => !used.has(concept.id))
      .map((concept) => ({
        concept,
        score: student.twin.mastery[concept.id]?.score ?? 0,
      }))
      .filter((item) => item.score > 0 && item.score < 65)
      .sort((a, b) => a.score - b.score)[0];
    if (weakest) {
      const strengthenMinutes = energy <= 2 ? 6 : 7;
      if (minutesUsed + strengthenMinutes <= cap) {
        missions.push(buildStrengthen(student, weakest.concept.id, strengthenMinutes));
        used.add(weakest.concept.id);
        minutesUsed += strengthenMinutes;
      }
    }
  }

  const retrievalCandidates = CONCEPTS.filter((concept) => {
    if (used.has(concept.id)) return false;
    const state = student.twin.mastery[concept.id];
    if (!state) return false;
    const days = state.lastSeen
      ? (Date.now() - new Date(state.lastSeen).getTime()) / 86_400_000
      : 99;
    return state.score >= 45 && state.score <= 82 && days >= 1.5;
  }).sort((a, b) => {
    const aState = student.twin.mastery[a.id];
    const bState = student.twin.mastery[b.id];
    return (bState?.score ?? 0) - (aState?.score ?? 0);
  });

  if (retrievalCandidates[0] && minutesUsed + 4 <= cap) {
    missions.push(buildRetrieval(student, retrievalCandidates[0].id, 4));
    used.add(retrievalCandidates[0].id);
    minutesUsed += 4;
  }

  if (missions.length < 2) {
    const stretch = CONCEPTS.filter((concept) => {
      if (used.has(concept.id)) return false;
      const state = student.twin.mastery[concept.id];
      if (!state || state.score >= 45) return false;
      return concept.prerequisites.every(
        (prereq) => (student.twin.mastery[prereq]?.score ?? 0) >= 55,
      );
    })[0];
    if (stretch && minutesUsed + 6 <= cap) {
      missions.push(buildStretch(student, stretch.id, 6));
    }
  }

  if (missions.length === 0) {
    const fallback = CONCEPTS.find((concept) => !used.has(concept.id)) ?? CONCEPTS[0];
    missions.push(buildStrengthen(student, fallback.id, 6));
  }

  const totalMinutes = missions.reduce((sum, mission) => sum + mission.minutes, 0);
  const subject = top ? getConcept(top.conceptId).subject : "Math";
  const energyLine =
    energy <= 2
      ? "low energy"
      : energy >= 4
        ? "steady energy"
        : "medium energy";
  const examLine =
    student.examInDays !== null && student.examInDays <= 7
      ? ` Your ${subject.toLowerCase()} check-in is in ${student.examInDays} days, so the twin kept the work close to that target.`
      : "";

  const summary =
    missions.length === 1
      ? `One short mission, ${totalMinutes} minutes. Enough to move one idea forward.`
      : `${missions.length === 3 ? "Three" : "Two"} short missions, ${totalMinutes} minutes. One repairs the block, one shores up the foundation, and one keeps a strength warm.`;

  const reasoning = `You have ${available} minutes and ${energyLine}, so the twin capped today's orbit at ${totalMinutes} minutes. It prioritises the misconception with the highest leverage, then the prerequisite underneath it, then a quick retrieval.${examLine} If your energy changes, the orbit can be replanned.`;

  return {
    id: `${student.id}-${todayKey()}`,
    studentId: student.id,
    date: todayKey(),
    greeting: `${greetingFor()}, ${student.firstName}.`,
    summary,
    totalMinutes,
    missions,
    reasoning,
    createdAt: nowISO(),
  };
}

export type Observation = {
  conceptId: string;
  signal: number;
  confidence: number;
  misconceptionId?: string | null;
  minutes: number;
};

export function applyObservation(student: Student, observation: Observation): Student {
  const now = nowISO();
  const current = student.twin.mastery[observation.conceptId] ?? emptyMastery(observation.conceptId);
  const target = clamp(observation.signal, 0, 1) * 100;
  const rate = current.evidence === 0 ? 0.45 : 0.32;
  const nextScore = round(clamp(current.score + (target - current.score) * rate, 0, 100));
  const nextConfidence = round(
    clamp(current.confidence * 0.55 + observation.confidence * 20 * 0.45, 0, 100),
  );

  const mastery: Record<string, MasteryState> = {
    ...student.twin.mastery,
    [observation.conceptId]: {
      ...current,
      score: nextScore,
      confidence: nextConfidence,
      evidence: current.evidence + 1,
      lastSeen: now,
      trend: nextScore - current.score,
    },
  };

  let misconceptions = student.twin.misconceptions.map((item) => ({ ...item }));
  if (observation.misconceptionId) {
    misconceptions = misconceptions.map((item) => {
      if (item.id !== observation.misconceptionId) return item;
      const delta = observation.signal >= 0.7 ? -32 : observation.signal < 0.4 ? 7 : -8;
      const severity = round(clamp(item.severity + delta, 0, 100));
      return {
        ...item,
        severity,
        status: severity <= 22 ? "repaired" : severity < item.severity ? "repairing" : "active",
      } as Misconception;
    });
  }

  const predicted = observation.confidence * 20;
  const actual = observation.signal * 100;
  const samples = student.twin.calibration.samples + 1;
  const calibration = {
    predicted: round(
      (student.twin.calibration.predicted * student.twin.calibration.samples + predicted) / samples,
    ),
    actual: round(
      (student.twin.calibration.actual * student.twin.calibration.samples + actual) / samples,
    ),
    samples,
  };

  const today = todayKey();
  const history = [...student.history];
  const todayPoint = history.find((point) => point.date === today);
  const illumination = computeIllumination(mastery);
  if (todayPoint) {
    todayPoint.minutes += observation.minutes;
    todayPoint.illumination = illumination;
    todayPoint.focus = round(
      (todayPoint.focus * 0.6 + observation.signal * 100 * 0.4),
    );
  } else {
    history.push({
      date: today,
      minutes: observation.minutes,
      illumination,
      energy: student.wellbeing.energy,
      focus: round(observation.signal * 100),
    });
  }

  return {
    ...student,
    twin: {
      ...student.twin,
      mastery,
      misconceptions,
      calibration,
      illumination,
      lastUpdated: now,
    },
    history,
    lastActive: now,
  };
}

export type MisconceptionCluster = {
  id: string;
  label: string;
  description: string;
  conceptId: string;
  rootConceptId?: string;
  count: number;
  severity: number;
  urgency: number;
  students: { id: string; name: string; avatarHue: number; severity: number }[];
};

export function clusterMisconceptions(students: Student[]): MisconceptionCluster[] {
  const groups = new Map<string, MisconceptionCluster>();
  for (const student of students) {
    for (const item of student.twin.misconceptions) {
      if (item.status === "repaired") continue;
      const existing = groups.get(item.id);
      if (existing) {
        existing.count += 1;
        existing.severity += item.severity;
        existing.students.push({
          id: student.id,
          name: student.name,
          avatarHue: student.avatarHue,
          severity: item.severity,
        });
      } else {
        groups.set(item.id, {
          id: item.id,
          label: item.label,
          description: item.description,
          conceptId: item.conceptId,
          rootConceptId: item.rootConceptId,
          count: 1,
          severity: item.severity,
          urgency: 0,
          students: [
            {
              id: student.id,
              name: student.name,
              avatarHue: student.avatarHue,
              severity: item.severity,
            },
          ],
        });
      }
    }
  }
  return [...groups.values()]
    .map((group) => {
      const severity = round(group.severity / group.count);
      return {
        ...group,
        severity,
        urgency: round(group.count * severity),
        students: group.students.sort((a, b) => b.severity - a.severity),
      };
    })
    .sort((a, b) => b.urgency - a.urgency);
}

export function classIllumination(students: Student[]) {
  return round(average(students.map((student) => student.twin.illumination)));
}

export function subjectStrength(student: Student) {
  const subjects: Subject[] = ["Math", "Science", "Reading"];
  return subjects.map((subject) => {
    const concepts = CONCEPTS.filter((concept) => concept.subject === subject);
    const scores = concepts
      .map((concept) => student.twin.mastery[concept.id]?.score)
      .filter((score): score is number => typeof score === "number");
    return { subject, score: round(average(scores)) };
  });
}

export function calibrationInsight(student: Student) {
  const { predicted, actual, samples } = student.twin.calibration;
  if (samples < 2) return "Your twin is still learning how well you know what you know.";
  const gap = predicted - actual;
  if (gap > 12) {
    return "You tend to feel more certain than the evidence shows. That is useful information, not a failure. The twin will build in quick checks.";
  }
  if (gap < -12) {
    return "You know more than you give yourself credit for. The twin is nudging the difficulty up slightly.";
  }
  return "Your sense of what you know is well calibrated. That is a quiet superpower.";
}
