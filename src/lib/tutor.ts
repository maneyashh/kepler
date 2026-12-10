import { z } from "zod";
import { generateJSON } from "./ai";
import { getConcept } from "./curriculum";
import type {
  ChatMessage,
  Mission,
  Session,
  Student,
  TutorPhase,
  TutorTurn,
  VisualSpec,
} from "./types";
import { nowISO, uid } from "./utils";

const PHASES: TutorPhase[] = ["elicit", "conflict", "explain", "check", "reflect", "done"];

const fractionSchema = z.object({
  num: z.coerce.number().int().min(1).max(20),
  den: z.coerce.number().int().min(2).max(20),
});

const visualSchema = z
  .object({
    type: z.enum(["fraction-bars", "fraction-circles", "none"]),
    a: fractionSchema.optional(),
    b: fractionSchema.optional(),
    labelA: z.string().optional(),
    labelB: z.string().optional(),
  })
  .nullable()
  .optional();

const turnSchema = z.object({
  reply: z.string().min(1).max(800),
  phase: z.enum(["elicit", "conflict", "explain", "check", "reflect", "done"]),
  visual: visualSchema,
  quickReplies: z.array(z.string().min(1).max(48)).max(4).default([]),
  detectedMisconception: z.string().nullable().optional(),
  masterySignal: z.number().min(0).max(1),
  note: z.string().max(300).default(""),
});

type Opening = { text: string; quickReplies: string[]; visual?: VisualSpec };

const OPENINGS: Record<string, Opening> = {
  "comparing-fractions": {
    text: "{name}, before we touch any rules, I want to see how you read the symbols. Which is larger: 1/4 or 1/3? A wrong guess is useful here — it shows me where the light is blocked.",
    quickReplies: ["1/4", "1/3", "They're the same", "I'm not sure"],
  },
  "fraction-meaning": {
    text: "Let's go underneath the fraction trap. If I cut a pizza into 4 equal slices and you take 1, what does the 4 actually tell you?",
    quickReplies: [
      "How many slices the whole was cut into",
      "How many slices I have",
      "I'm not sure",
    ],
  },
  "equivalent-fractions": {
    text: "If two fractions look different but name the same amount, what must be true about them?",
    quickReplies: ["They land on the same point", "They are different amounts", "I'm not sure"],
  },
  "fraction-decimal": {
    text: "Which is larger: 0.7 or 0.25? Tell me how you decide, not just the answer.",
    quickReplies: ["0.7", "0.25", "They're equal", "I'm not sure"],
  },
  "adding-fractions": {
    text: "Quick check before we begin: what is 1/2 + 1/3? Don't use a rule yet — just tell me what feels right.",
    quickReplies: ["2/5", "5/6", "I'm not sure"],
  },
  photosynthesis: {
    text: "A tree gets bigger every year. Where does the material that makes up its trunk actually come from?",
    quickReplies: ["Soil", "Water", "Air and light", "I'm not sure"],
  },
  inference: {
    text: "Here's a line: 'Maya's shoes were soaked when she walked in.' What can you infer?",
    quickReplies: ["It rained", "She stepped in water", "Nothing for sure"],
  },
};

const OPENINGS_ES: Record<string, Opening> = {
  "comparing-fractions": {
    text: "{name}, antes de tocar reglas, quiero ver cómo lees los símbolos. ¿Qué es más grande: 1/4 o 1/3? Un error es útil aquí — me muestra dónde se bloquea la luz.",
    quickReplies: ["1/4", "1/3", "Son iguales", "No estoy seguro"],
  },
  "fraction-meaning": {
    text: "Vamos debajo de la trampa de las fracciones. Si corto una pizza en 4 rebanadas iguales y tomas 1, ¿qué te dice realmente el 4?",
    quickReplies: [
      "En cuántas rebanadas se cortó el todo",
      "Cuántas rebanadas tengo",
      "No estoy seguro",
    ],
  },
  "equivalent-fractions": {
    text: "Si dos fracciones se ven diferentes pero nombran la misma cantidad, ¿qué tiene que ser cierto de ellas?",
    quickReplies: ["Llegan al mismo punto", "Son cantidades diferentes", "No estoy seguro"],
  },
  "fraction-decimal": {
    text: "¿Qué es más grande: 0.7 o 0.25? Dime cómo lo decides, no solo la respuesta.",
    quickReplies: ["0.7", "0.25", "Son iguales", "No estoy seguro"],
  },
  "adding-fractions": {
    text: "Chequeo rápido antes de empezar: ¿cuánto es 1/2 + 1/3? No uses una regla todavía — dime qué te parece.",
    quickReplies: ["2/5", "5/6", "No estoy seguro"],
  },
  photosynthesis: {
    text: "Un árbol crece cada año. ¿De dónde viene realmente el material que forma su tronco?",
    quickReplies: ["Del suelo", "Del agua", "Del aire y la luz", "No estoy seguro"],
  },
  inference: {
    text: "Aquí hay una línea: 'Los zapatos de Maya estaban empapados cuando entró.' ¿Qué puedes inferir?",
    quickReplies: ["Llovió", "Pisó agua", "Nada con certeza"],
  },
};

function openingFor(student: Student, mission: Mission): Opening {
  const spanish = student.accessibility.language === "es";
  const base = (spanish ? OPENINGS_ES : OPENINGS)[mission.conceptId];
  if (base) return { ...base, text: base.text.replace("{name}", student.firstName) };
  const concept = getConcept(mission.conceptId);
  if (spanish) {
    return {
      text: `${student.firstName}, empecemos con lo que ya notas sobre ${concept.name.toLowerCase()}. En una frase, ¿qué crees que significa?`,
      quickReplies: ["Tengo una idea", "No estoy seguro", "¿Puedes darme un ejemplo?"],
    };
  }
  return {
    text: `${student.firstName}, let's start with what you already notice about ${concept.name.toLowerCase()}. In one sentence, what do you think it means?`,
    quickReplies: ["I have an idea", "I'm not sure", "Can you give an example?"],
  };
}

export function createSession(student: Student, mission: Mission): Session {
  const concept = getConcept(mission.conceptId);
  const misconception =
    student.twin.misconceptions.find(
      (item) => item.conceptId === mission.conceptId && item.status !== "repaired",
    ) ??
    student.twin.misconceptions.find(
      (item) => item.rootConceptId === mission.conceptId && item.status !== "repaired",
    );
  const opening = openingFor(student, mission);
  const message: ChatMessage = {
    id: uid("msg"),
    role: "tutor",
    text: opening.text,
    at: nowISO(),
    quickReplies: opening.quickReplies,
    visual: opening.visual ?? null,
    phase: "elicit",
  };
  return {
    id: uid("ses"),
    studentId: student.id,
    missionId: mission.id,
    mission,
    conceptId: concept.id,
    phase: "elicit",
    messages: [message],
    startedAt: nowISO(),
    completedAt: null,
    reflection: null,
    masteryBefore: student.twin.mastery[concept.id]?.score ?? 0,
    masteryAfter: null,
    misconceptionId: misconception?.id,
    lastSignal: null,
    notes: [],
  };
}

function heuristicSignal(studentMessage: string): number | null {
  const text = studentMessage.trim().toLowerCase();
  if (["1/4", "2/5", "soil", "dirt", "guessing", "suelo", "tierra", "adivinando"].includes(text)) {
    return 0.15;
  }
  if (
    [
      "1/3",
      "5/6",
      "air and light",
      "it rained",
      "she stepped in water",
      "del aire y la luz",
      "aire y luz",
      "llovió",
      "pisó agua",
    ].includes(text)
  ) {
    return 0.85;
  }
  if (
    ["i'm not sure", "not sure", "idk", "i don't know", "no estoy seguro", "no sé", "no se"].includes(
      text,
    )
  ) {
    return 0.35;
  }

  const reasoningWords = [
    "smaller piece",
    "bigger piece",
    "more cuts",
    "more pieces",
    "piece size",
    "size of the piece",
    "same whole",
    "thirds are bigger",
    "fifths are smaller",
    "pieza más pequeña",
    "piezas más pequeñas",
    "más cortes",
    "más piezas",
    "tamaño de la pieza",
    "mismo entero",
    "tercios son más grandes",
    "quintos son más pequeños",
  ];
  if (reasoningWords.some((phrase) => text.includes(phrase))) {
    if (text.includes("2/3") || text.includes("1/3") || text.includes("i see") || text.includes("ya veo")) {
      return 0.85;
    }
    return 0.72;
  }
  if (
    (text.includes("2/3") || text.includes("1/3")) &&
    (text.includes("smaller") ||
      text.includes("bigger") ||
      text.includes("larger") ||
      text.includes("más pequeño") ||
      text.includes("más grande"))
  ) {
    return 0.82;
  }
  if (
    text.includes("common denominator") ||
    text.includes("same denominator") ||
    text.includes("denominador común") ||
    text.includes("mismo denominador")
  ) {
    return 0.8;
  }
  if (
    (text.includes("air") || text.includes("aire")) &&
    (text.includes("water") || text.includes("light") || text.includes("agua") || text.includes("luz"))
  ) {
    return 0.8;
  }
  if (text.includes("evidence") || text.includes("evidencia")) return 0.75;
  return null;
}

function nextPhase(phase: TutorPhase, signal: number): TutorPhase {
  if (phase === "elicit") return signal >= 0.65 ? "explain" : "conflict";
  if (phase === "conflict") return "explain";
  if (phase === "explain") return "check";
  if (phase === "check") return "reflect";
  if (phase === "reflect") return "done";
  return "done";
}

function normalizeVisual(
  visual: z.infer<typeof visualSchema>,
  conceptId: string,
  phase: TutorPhase,
): VisualSpec | null {
  if (!visual || visual.type === "none" || !visual.a || !visual.b) {
    if (conceptId === "comparing-fractions" && phase === "conflict") {
      return {
        type: "fraction-bars",
        a: { num: 1, den: 4 },
        b: { num: 1, den: 3 },
        labelA: "1/4",
        labelB: "1/3",
      };
    }
    return null;
  }
  return {
    type: visual.type,
    a: visual.a,
    b: visual.b,
    labelA: visual.labelA,
    labelB: visual.labelB,
  };
}

function fallbackTurn(
  student: Student,
  session: Session,
  message: string,
  signal: number,
): TutorTurn {
  const concept = getConcept(session.conceptId);
  const next = nextPhase(session.phase, signal);
  const isFractionTrap = session.misconceptionId === "m-whole-number-bias";
  const isAdd = session.misconceptionId === "m-add-across";
  const isPlant = session.misconceptionId === "m-plant-food";
  const isInference = session.misconceptionId === "m-inference-guess";

  if (isFractionTrap) {
    if (session.phase === "elicit") {
      return {
        reply:
          "That's the trap almost everyone falls into. Your brain sees 4 and 3 and votes for 4. But the denominator is not the amount — it is how many equal pieces the whole is cut into. Look at the two bars. The same whole, cut into 4 pieces or 3. Which single piece is bigger?",
        phase: "conflict",
        visual: {
          type: "fraction-bars",
          a: { num: 1, den: 4 },
          b: { num: 1, den: 3 },
          labelA: "1/4",
          labelB: "1/3",
        },
        quickReplies: ["The 1/3 piece", "The 1/4 piece", "They're the same"],
        detectedMisconception: "m-whole-number-bias",
        masterySignal: 0.2,
        note: "Student selected the larger denominator as larger.",
      };
    }
    if (session.phase === "conflict") {
      return {
        reply:
          "Exactly. One pizza shared among 3 people gives each person a bigger share than one shared among 4. More cuts, smaller pieces. That is the whole idea: when the numerators are the same, a larger denominator means a smaller fraction.",
        phase: "explain",
        visual: {
          type: "fraction-bars",
          a: { num: 1, den: 4 },
          b: { num: 1, den: 3 },
          labelA: "1/4",
          labelB: "1/3",
        },
        quickReplies: ["Show me another", "I think I see it"],
        detectedMisconception: null,
        masterySignal: 0.55,
        note: "Student saw the piece-size model.",
      };
    }
    if (session.phase === "explain") {
      return {
        reply:
          "Let's test it somewhere new. Which is larger: 2/5 or 2/3? Explain it in your own words — the explanation matters more than the answer.",
        phase: "check",
        visual: {
          type: "fraction-bars",
          a: { num: 2, den: 5 },
          b: { num: 2, den: 3 },
          labelA: "2/5",
          labelB: "2/3",
        },
        quickReplies: ["2/5", "2/3", "They're equal", "I need a hint"],
        detectedMisconception: null,
        masterySignal: 0.5,
        note: "Transfer check.",
      };
    }
    if (session.phase === "check") {
      if (signal >= 0.65) {
        return {
          reply:
            "2/3 is right, and your reason is the important part: fifths are smaller pieces than thirds, so two fifths is less than two thirds. You just replaced the trap with a model. How confident do you feel about comparing fractions now?",
          phase: "reflect",
          visual: null,
          quickReplies: [],
          detectedMisconception: null,
          masterySignal: 0.88,
          note: "Correct transfer with reasoning.",
        };
      }
      return {
        reply:
          "Not quite — and that is useful. Fifths are smaller than thirds, so 2/5 is smaller than 2/3. The rule is about piece size, not the number of pieces. We will come back to this tomorrow, briefly. How confident do you feel right now?",
        phase: "reflect",
        visual: {
          type: "fraction-bars",
          a: { num: 2, den: 5 },
          b: { num: 2, den: 3 },
          labelA: "2/5",
          labelB: "2/3",
        },
        quickReplies: [],
        detectedMisconception: "m-whole-number-bias",
        masterySignal: 0.35,
        note: "Transfer still fragile.",
      };
    }
    return {
      reply:
        "Then let's close the orbit. In one sentence, what changed in how you see fractions?",
      phase: "done",
      visual: null,
      quickReplies: [],
      detectedMisconception: null,
      masterySignal: 0.6,
      note: "Reflection.",
    };
  }

  if (isAdd) {
    if (session.phase === "elicit") {
      return {
        reply:
          "That is the most common answer, and it shows the trap clearly: halves and thirds are different-sized pieces. You cannot add the counts until the pieces match. If we rename both as sixths, what do we get?",
        phase: "conflict",
        visual: {
          type: "fraction-bars",
          a: { num: 1, den: 2 },
          b: { num: 1, den: 3 },
          labelA: "1/2",
          labelB: "1/3",
        },
        quickReplies: ["3/6 + 2/6", "5/6", "I'm not sure"],
        detectedMisconception: "m-add-across",
        masterySignal: 0.2,
        note: "Added across.",
      };
    }
    if (session.phase === "conflict") {
      return {
        reply:
          "Yes — 1/2 is 3/6 and 1/3 is 2/6. Now the pieces match, so the counts can be added: 5/6. The denominator is the size of the piece, not a number to add.",
        phase: "explain",
        visual: {
          type: "fraction-bars",
          a: { num: 3, den: 6 },
          b: { num: 2, den: 6 },
          labelA: "3/6",
          labelB: "2/6",
        },
        quickReplies: ["Show me another", "I think I see it"],
        detectedMisconception: null,
        masterySignal: 0.6,
        note: "Common denominator.",
      };
    }
    if (session.phase === "explain") {
      return {
        reply:
          "Try this one: 1/4 + 1/6. What do you need to do first, and why?",
        phase: "check",
        visual: null,
        quickReplies: ["Find a common denominator", "Add across", "I need a hint"],
        detectedMisconception: null,
        masterySignal: 0.5,
        note: "Transfer check.",
      };
    }
    return {
      reply:
        signal >= 0.65
          ? "Exactly. Twelfths make the pieces the same size: 3/12 + 2/12 = 5/12. You are reasoning about piece size now, not just moving symbols. How confident do you feel?"
          : "The key is that the pieces must match before you add. We will practice one more tomorrow. How confident do you feel right now?",
      phase: session.phase === "check" ? "reflect" : "done",
      visual: null,
      quickReplies: [],
      detectedMisconception: signal >= 0.65 ? null : "m-add-across",
      masterySignal: signal >= 0.65 ? 0.85 : 0.4,
      note: "Adding fractions check.",
    };
  }

  if (isPlant) {
    if (session.phase === "elicit") {
      return {
        reply:
          "Soil feels right because plants are rooted in it. But most of the tree's mass comes from somewhere invisible: carbon dioxide in the air, plus water. The plant uses light to build glucose. So where does the material in the trunk come from?",
        phase: "conflict",
        visual: null,
        quickReplies: ["Air and water", "Soil", "I'm not sure"],
        detectedMisconception: "m-plant-food",
        masterySignal: 0.2,
        note: "Plant food misconception.",
      };
    }
    if (session.phase === "conflict") {
      return {
        reply:
          "Yes. Photosynthesis is the recipe: light + carbon dioxide + water becomes glucose and oxygen. The soil supplies minerals, but not the food. The plant is a solar-powered factory.",
        phase: "explain",
        visual: null,
        quickReplies: ["Show me the recipe", "I think I see it"],
        detectedMisconception: null,
        masterySignal: 0.6,
        note: "Photosynthesis model.",
      };
    }
    if (session.phase === "explain") {
      return {
        reply:
          "Quick check: a plant in a sealed glass jar with light, water, and air keeps growing for a while. Where is the new material coming from?",
        phase: "check",
        visual: null,
        quickReplies: ["The air", "The water", "The soil", "I need a hint"],
        detectedMisconception: null,
        masterySignal: 0.5,
        note: "Transfer check.",
      };
    }
    return {
      reply:
        signal >= 0.65
          ? "Right — the carbon in the new growth comes from carbon dioxide in the air, and the hydrogen comes from water. You just separated food from minerals. How confident do you feel?"
          : "The new material comes mostly from carbon dioxide in the air and water, not soil. We will revisit it with a diagram tomorrow. How confident do you feel?",
      phase: session.phase === "check" ? "reflect" : "done",
      visual: null,
      quickReplies: [],
      detectedMisconception: signal >= 0.65 ? null : "m-plant-food",
      masterySignal: signal >= 0.65 ? 0.85 : 0.4,
      note: "Photosynthesis check.",
    };
  }

  if (isInference) {
    if (session.phase === "elicit") {
      return {
        reply:
          "That is a reasonable guess, but an inference is stronger than a guess. You take a detail from the text and add what you know about the world. Wet shoes plus walking in from outside usually means rain or a puddle. What evidence in the sentence supports that?",
        phase: "conflict",
        visual: null,
        quickReplies: ["The shoes were soaked", "She walked in", "I'm not sure"],
        detectedMisconception: "m-inference-guess",
        masterySignal: 0.25,
        note: "Inference as guessing.",
      };
    }
    if (session.phase === "conflict") {
      return {
        reply:
          "Exactly. The evidence is 'soaked shoes.' The inference is 'she probably walked through water or rain.' The text did not say it, but the evidence points there. That is the difference between a guess and an inference.",
        phase: "explain",
        visual: null,
        quickReplies: ["Show me another", "I think I see it"],
        detectedMisconception: null,
        masterySignal: 0.6,
        note: "Evidence-based inference.",
      };
    }
    if (session.phase === "explain") {
      return {
        reply:
          "Try this: 'The cafeteria was silent, and every chair was pushed in.' What can you infer, and what is your evidence?",
        phase: "check",
        visual: null,
        quickReplies: ["It is empty", "Everyone left", "I need a hint"],
        detectedMisconception: null,
        masterySignal: 0.5,
        note: "Transfer check.",
      };
    }
    return {
      reply:
        signal >= 0.65
          ? "Yes — 'every chair was pushed in' and 'silent' support the inference that the room is empty. You used evidence, not a guess. How confident do you feel?"
          : "The inference is that the room is empty, supported by the silence and the chairs. We will practice one more tomorrow. How confident do you feel?",
      phase: session.phase === "check" ? "reflect" : "done",
      visual: null,
      quickReplies: [],
      detectedMisconception: signal >= 0.65 ? null : "m-inference-guess",
      masterySignal: signal >= 0.65 ? 0.85 : 0.4,
      note: "Inference check.",
    };
  }

  return {
    reply:
      session.phase === "elicit"
        ? `Here is the part most people miss: ${concept.bigIdea} Say it back to me in your own words, using an example.`
        : session.phase === "check"
          ? `You have done the work. One last check: where would this idea break, or where would it not apply?`
          : `Let's close the orbit. What feels clearer now than it did ten minutes ago?`,
    phase: next,
    visual: null,
    quickReplies: [],
    detectedMisconception: null,
    masterySignal: signal,
    note: "Generic fallback.",
  };
}

function buildSystemPrompt() {
  return `You are Kepler, a learning tutor built around a living model of one student. You are calm, precise, and warm. You never flatter, never shame, and never pretend certainty.

Your goal is not to deliver an answer. Your goal is to help the student build a model they can use without you. You diagnose the idea underneath the mistake. You use one question at a time. You keep replies under 95 words. You use plain language. You never use emojis, bullet lists, or headings. You never say "as an AI."

You are given the student's profile, the concept, the active misconception, the current phase, and the conversation. Return ONLY a JSON object with exactly these keys:
{
  "reply": "your next message to the student",
  "phase": "one of elicit, conflict, explain, check, reflect, done",
  "visual": null or {"type":"fraction-bars"|"fraction-circles","a":{"num":1,"den":4},"b":{"num":1,"den":3},"labelA":"1/4","labelB":"1/3"},
  "quickReplies": ["up to 4 short reply options"],
  "detectedMisconception": "misconception id or null",
  "masterySignal": 0.0 to 1.0,
  "note": "one short private observation for the twin"
}

Phase rules:
- elicit: ask one diagnostic question. Do not teach yet. Do not reveal the answer.
- conflict: gently surface the misconception, using a concrete visual or example. Ask the student to notice the conflict.
- explain: give a short, clear explanation anchored in the student's interests. Then ask them to say it back.
- check: ask one transfer question. Do not answer it.
- reflect: summarize what changed in one sentence, then ask how confident they feel.
- done: close the orbit and ask for one-sentence reflection.

masterySignal is evidence from the student's latest message: 0 means the misconception is fully active, 1 means strong transfer. Be honest, not generous.
detectedMisconception must be one of the ids provided, or null. Do not invent ids.
Keep the tutor's voice human and specific. Avoid generic praise like "great job." Prefer "that is the trap" or "you just used the right model."`;
}

function buildPrompt(
  student: Student,
  session: Session,
  mission: Mission,
  message: string,
  signalHint: number | null,
) {
  const concept = getConcept(session.conceptId);
  const misconception = student.twin.misconceptions.find(
    (item) => item.id === session.misconceptionId,
  );
  const history = session.messages
    .slice(-8)
    .map((item) => `${item.role === "tutor" ? "TUTOR" : "STUDENT"}: ${item.text}`)
    .join("\n");
  return `STUDENT
Name: ${student.firstName} (${student.pronouns}), ${student.grade}
Interests: ${student.interests.join(", ")}
Goals: ${student.goals.join("; ")}
Accessibility: ${student.accessibility.dyslexiaFont ? "dyslexia-friendly, prefers visual and plain language" : "standard"}; ${student.accessibility.readAloud ? "often uses read-aloud" : "reads on screen"}
Wellbeing today: energy ${student.wellbeing.energy}/5, stress ${student.wellbeing.stress}/5, ${student.wellbeing.availableMinutes} minutes available
Tutor language: ${student.accessibility.language === "es" ? "Spanish" : "English"}

CONCEPT
${concept.name} (${concept.subject})
Description: ${concept.description}
Big idea: ${concept.bigIdea}

MISSION
${mission.type}: ${mission.title}
Objective: ${mission.objective}

ACTIVE MISCONCEPTION
${misconception ? `${misconception.id}: ${misconception.label} — ${misconception.description}` : "None recorded. Diagnose gently."}

CURRENT PHASE
${session.phase}

CONVERSATION
${history}

STUDENT'S LATEST MESSAGE
${message}

${signalHint !== null ? `A quick-reply heuristic suggests masterySignal around ${signalHint}. Trust the student's words over the heuristic if they conflict.` : ""}

Allowed next phases: ${session.phase === "elicit" ? "conflict or explain" : session.phase === "conflict" ? "explain" : session.phase === "explain" ? "check" : session.phase === "check" ? "reflect" : session.phase === "reflect" ? "done" : "done"}.

Return the JSON object now.`;
}

export async function tutorTurn(
  student: Student,
  session: Session,
  mission: Mission,
  message: string,
): Promise<{ studentMessage: ChatMessage; tutorMessage: ChatMessage; signal: number; note: string }> {
  const hint = heuristicSignal(message);
  const studentMessage: ChatMessage = {
    id: uid("msg"),
    role: "student",
    text: message,
    at: nowISO(),
    phase: session.phase,
  };

  let turn: TutorTurn;
  try {
    const raw = await generateJSON(
      {
        system: buildSystemPrompt(),
        prompt: buildPrompt(student, session, mission, message, hint),
        temperature: 0.65,
        maxTokens: 900,
      },
      turnSchema,
    );
    const signal = hint ?? raw.masterySignal;
    const fallbackPhase = nextPhase(session.phase, signal);
    const allowed =
      session.phase === "elicit"
        ? ["conflict", "explain"]
        : session.phase === "conflict"
          ? ["explain"]
          : session.phase === "explain"
            ? ["check"]
            : session.phase === "check"
              ? ["reflect"]
              : ["done"];
    const phase = (allowed.includes(raw.phase) ? raw.phase : fallbackPhase) as TutorPhase;
    turn = {
      reply: raw.reply,
      phase,
      visual: normalizeVisual(raw.visual, session.conceptId, phase),
      quickReplies: raw.quickReplies ?? [],
      detectedMisconception: raw.detectedMisconception ?? null,
      masterySignal: signal,
      note: raw.note ?? "",
    };
  } catch {
    turn = fallbackTurn(student, session, message, hint ?? 0.5);
  }

  const tutorMessage: ChatMessage = {
    id: uid("msg"),
    role: "tutor",
    text: turn.reply,
    at: nowISO(),
    visual: turn.visual,
    quickReplies: turn.phase === "reflect" || turn.phase === "done" ? [] : turn.quickReplies,
    phase: turn.phase,
  };

  return {
    studentMessage,
    tutorMessage,
    signal: turn.masterySignal,
    note: turn.note,
  };
}

export { PHASES };
