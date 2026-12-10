export type Subject = "Math" | "Science" | "Reading";

export type Language = "en" | "es";

export type AccessibilitySettings = {
  dyslexiaFont: boolean;
  readAloud: boolean;
  highContrast: boolean;
  reduceMotion: boolean;
  lowBandwidth: boolean;
  largeText: boolean;
  language: Language;
};

export type Wellbeing = {
  energy: number;
  stress: number;
  availableMinutes: number;
  lastCheckIn: string | null;
  note?: string;
};

export type MasteryState = {
  conceptId: string;
  score: number;
  confidence: number;
  evidence: number;
  lastSeen: string | null;
  trend: number;
};

export type Misconception = {
  id: string;
  conceptId: string;
  label: string;
  description: string;
  rootConceptId?: string;
  severity: number;
  status: "active" | "repairing" | "repaired";
  detectedAt: string;
  evidence: string;
};

export type Twin = {
  mastery: Record<string, MasteryState>;
  misconceptions: Misconception[];
  calibration: { predicted: number; actual: number; samples: number };
  preferredRepresentations: string[];
  pace: number;
  illumination: number;
  lastUpdated: string;
};

export type DayPoint = {
  date: string;
  minutes: number;
  illumination: number;
  energy: number;
  focus: number;
};

export type Student = {
  id: string;
  name: string;
  firstName: string;
  grade: string;
  pronouns: string;
  avatarHue: number;
  interests: string[];
  goals: string[];
  examInDays: number | null;
  language: Language;
  accessibility: AccessibilitySettings;
  wellbeing: Wellbeing;
  twin: Twin;
  streak: number;
  history: DayPoint[];
  lastActive: string;
};

export type Concept = {
  id: string;
  name: string;
  subject: Subject;
  cluster: string;
  description: string;
  bigIdea: string;
  prerequisites: string[];
  difficulty: number;
  position: { x: number; y: number };
  size: number;
};

export type MissionType = "repair" | "strengthen" | "retrieve" | "stretch" | "reflect";

export type Mission = {
  id: string;
  conceptId: string;
  type: MissionType;
  title: string;
  objective: string;
  minutes: number;
  rationale: string;
  status: "ready" | "active" | "done";
  gain: number;
  mode: "visual" | "audio" | "text" | "mixed";
};

export type DailyPlan = {
  id: string;
  studentId: string;
  date: string;
  greeting: string;
  summary: string;
  totalMinutes: number;
  missions: Mission[];
  reasoning: string;
  createdAt: string;
};

export type TutorPhase = "elicit" | "conflict" | "explain" | "check" | "reflect" | "done";

export type Fraction = { num: number; den: number };

export type VisualSpec =
  | { type: "fraction-bars"; a: Fraction; b: Fraction; labelA?: string; labelB?: string }
  | { type: "fraction-circles"; a: Fraction; b: Fraction; labelA?: string; labelB?: string }
  | { type: "none" };

export type ChatMessage = {
  id: string;
  role: "tutor" | "student" | "system";
  text: string;
  at: string;
  visual?: VisualSpec | null;
  quickReplies?: string[];
  phase?: TutorPhase;
};

export type Session = {
  id: string;
  studentId: string;
  missionId: string;
  mission: Mission;
  conceptId: string;
  phase: TutorPhase;
  messages: ChatMessage[];
  startedAt: string;
  completedAt: string | null;
  reflection: { confidence: number; takeaway: string; submittedAt: string } | null;
  masteryBefore: number;
  masteryAfter: number | null;
  misconceptionId?: string;
  lastSignal: number | null;
  notes: string[];
};

export type TeacherClass = {
  id: string;
  name: string;
  teacher: string;
  studentIds: string[];
};

export type GeneratedLesson = {
  id: string;
  misconceptionId: string;
  title: string;
  duration: number;
  objective: string;
  steps: { title: string; detail: string; minutes: number }[];
  check: string;
  rationale: string;
  createdAt: string;
};

export type DB = {
  version: number;
  students: Student[];
  plans: Record<string, DailyPlan>;
  sessions: Session[];
  class: TeacherClass;
  lessons: GeneratedLesson[];
};

export type TutorTurn = {
  reply: string;
  phase: TutorPhase;
  visual: VisualSpec | null;
  quickReplies: string[];
  detectedMisconception: string | null;
  masterySignal: number;
  note: string;
};
