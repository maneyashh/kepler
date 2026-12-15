import { buildScienceBank, num, rotateOptions } from "./science-utils";
import type { ContentItem } from "./types";

/** Deterministic difficulty and mark bands for the practice bank. */
const band = (index: number): 3 | 4 | 5 =>
  index % 3 === 0 ? 5 : index % 3 === 1 ? 4 : 3;

const marks = (index: number) => (index % 5 === 0 ? 3 : 2);

const SUP: Record<string, string> = {
  "-": "⁻",
  "0": "⁰",
  "1": "¹",
  "2": "²",
  "3": "³",
  "4": "⁴",
  "5": "⁵",
  "6": "⁶",
  "7": "⁷",
  "8": "⁸",
  "9": "⁹",
};

/** Formats a small or large number in scientific notation with Unicode powers. */
function sci(value: number, digits = 2) {
  const exponent = Math.floor(Math.log10(Math.abs(value)));
  const mantissa = value / 10 ** exponent;
  const power = String(exponent)
    .split("")
    .map((character) => SUP[character] ?? character)
    .join("");
  return `${num(mantissa, digits)} × 10${power}`;
}

const motionBank = buildScienceBank("9-motion", "physics", 50, (index) => {
  const family = index % 5;
  const variant = Math.floor(index / 5);
  const difficulty = band(index);
  const m = marks(index);

  if (family === 0) {
    const d1 = [12, 30, 10, 24, 5, 18, 8, 45, 20, 16][variant];
    const s1 = [6, 60, 20, 8, 10, 6, 4, 15, 5, 8][variant];
    const d2 = [18, 30, 15, 36, 15, 24, 12, 60, 30, 20][variant];
    const s2 = [9, 40, 30, 12, 20, 8, 6, 20, 10, 10][variant];
    const t1 = d1 / s1;
    const t2 = d2 / s2;
    const average = (d1 + d2) / (t1 + t2);
    return {
      prompt: `A delivery van covers ${d1} km at ${s1} km/h and then ${d2} km at ${s2} km/h. Find its average speed for the whole journey in km/h.`,
      value: num(average),
      hints: [
        "Average speed is total distance divided by total time, not the average of the two speeds.",
        `Find the time for each part: ${d1}/${s1} h and ${d2}/${s2} h.`,
        "Add the distances and the times separately, then divide.",
      ],
      solution: `Time for the first part = ${d1}/${s1} = ${num(t1)} h. Time for the second part = ${d2}/${s2} = ${num(t2)} h. Total distance = ${d1 + d2} km and total time = ${num(t1 + t2)} h. Average speed = ${d1 + d2}/${num(t1 + t2)} = ${num(average)} km/h.`,
      difficulty,
      marks: m,
      label: "Average speed · numerical",
    };
  }

  if (family === 1) {
    const u = [0, 5, 10, 15, 20, 8, 12, 25, 6, 30][variant];
    const a = [2, 3, 4, -2, 5, 1.5, 2.5, -3, 0.5, 4][variant];
    const t = [5, 4, 6, 3, 2, 8, 4, 2, 10, 5][variant];
    const v = u + a * t;
    const s = u * t + 0.5 * a * t * t;
    const motionStart =
      u === 0 ? "starts from rest" : `moves with an initial velocity of ${u} m/s`;
    if (variant % 2 === 0) {
      return {
        prompt: `A body ${motionStart} and has a uniform acceleration of ${a} m/s² for ${t} s. Find its final velocity in m/s.`,
        value: num(v),
        hints: [
          "Use the first equation of motion, v = u + at.",
          `Substitute u = ${u}, a = ${a} and t = ${t}.`,
          "Keep the sign of the acceleration; a negative value reduces the velocity.",
        ],
        solution: `v = u + at = ${u} + (${a}) × ${t} = ${num(v)} m/s. The sign of the acceleration is included in the substitution.`,
        difficulty,
        marks: m,
        label: "First equation of motion · numerical",
      };
    }
    return {
      prompt: `A body ${u === 0 ? "starts from rest" : `has an initial velocity of ${u} m/s`} and moves with a uniform acceleration of ${a} m/s² for ${t} s. Find the distance travelled in m.`,
      value: num(s),
      hints: [
        "Use s = ut + ½at².",
        `Substitute u = ${u}, a = ${a} and t = ${t}.`,
        "Square the time before multiplying by ½a.",
      ],
      solution: `s = ut + ½at² = ${u} × ${t} + ½ × (${a}) × ${t}² = ${num(u * t)} + ${num(0.5 * a * t * t)} = ${num(s)} m.`,
      difficulty,
      marks: m,
      label: "Second equation of motion · numerical",
    };
  }

  if (family === 2) {
    const radius = [14, 21, 28, 35, 7, 42, 49, 56, 63, 70][variant];
    const fraction = [0.25, 0.5, 0.75, 1, 0.25, 0.5, 0.75, 1, 0.25, 0.5][variant];
    const fractionWord =
      fraction === 0.25
        ? "one-quarter"
        : fraction === 0.5
          ? "one-half"
          : fraction === 0.75
            ? "three-quarters"
            : "one full round";
    const distance = 2 * (22 / 7) * radius * fraction;
    const displacement =
      fraction === 1 ? 0 : fraction === 0.5 ? 2 * radius : radius * Math.SQRT2;
    return {
      prompt: `An athlete runs ${fractionWord} of a circular track of radius ${radius} m. Find the distance covered and the magnitude of the displacement. (Take π = 22/7.)`,
      answer: `distance ${num(distance)} m, displacement ${num(displacement)} m`,
      hints: [
        "Distance follows the curved path; displacement is the straight line from start to finish.",
        `The full circumference is 2πr = 2 × 22/7 × ${radius} m.`,
        "For a quarter or three-quarter round, the displacement is the chord r√2; for a half round it is the diameter.",
      ],
      solution: `Distance = ${fraction} × 2 × 22/7 × ${radius} = ${num(distance)} m. The start and finish points give a displacement of ${num(displacement)} m. Displacement is never larger than distance.`,
      difficulty,
      marks: 3,
      label: "Circular track · written",
    };
  }

  if (family === 3) {
    const u = [0, 5, 10, 15, 20, 25, 30, 8, 12, 18][variant];
    const v = [20, 15, 30, 25, 40, 35, 50, 20, 24, 30][variant];
    const t = [4, 5, 6, 5, 8, 10, 5, 4, 6, 3][variant];
    const a = (v - u) / t;
    const s = ((u + v) * t) / 2;
    return {
      prompt: `A vehicle ${u === 0 ? "starts from rest and reaches" : `moves at ${u} m/s and accelerates uniformly to`} ${v} m/s in ${t} s. Find its acceleration and the distance travelled in this interval.`,
      answer: `acceleration ${num(a)} m/s², distance ${num(s)} m`,
      hints: [
        "Acceleration is the slope of a velocity-time graph: a = (v − u)/t.",
        "Distance is the area under the velocity-time graph, which is a trapezium here.",
        "Area of a trapezium = ½ × (sum of parallel sides) × height.",
      ],
      solution: `a = (v − u)/t = (${v} − ${u})/${t} = ${num(a)} m/s². Distance = area of the trapezium = ½ × (${u} + ${v}) × ${t} = ${num(s)} m.`,
      difficulty,
      marks: 3,
      label: "Velocity-time graph · written",
    };
  }

  const height = 4.9 * (variant + 1) * (variant + 1);
  const time = variant + 1;
  const speed = 9.8 * (variant + 1);
  if (variant % 2 === 0) {
    return {
      prompt: `A stone is dropped from rest from a height of ${height} m. Taking g = 9.8 m/s², find the time it takes to reach the ground in seconds.`,
      value: num(time),
      hints: [
        "The stone starts from rest, so u = 0.",
        "Use h = ut + ½gt², which becomes h = ½gt².",
        `Substitute h = ${height} and g = 9.8, then take the square root.`,
      ],
      solution: `h = ½gt² gives ${height} = ½ × 9.8 × t², so 4.9t² = ${height} and t² = ${num(height / 4.9)}. Therefore t = ${num(time)} s.`,
      difficulty,
      marks: m,
      label: "Free fall · numerical",
    };
  }
  return {
    prompt: `A stone is dropped from rest from a height of ${height} m. Taking g = 9.8 m/s², find its speed just before it reaches the ground in m/s.`,
    value: num(speed),
    hints: [
      "Use v² = u² + 2gh with u = 0.",
      `Substitute g = 9.8 and h = ${height}.`,
      "Take the positive square root because speed is a magnitude.",
    ],
    solution: `v² = 2gh = 2 × 9.8 × ${height} = ${num(2 * 9.8 * height)}, so v = ${num(speed)} m/s. The same result follows from v = gt with t = ${num(time)} s.`,
    difficulty,
    marks: m,
    label: "Free fall speed · numerical",
  };
});

const forceBank = buildScienceBank("9-force-laws", "physics", 50, (index) => {
  const family = index % 5;
  const variant = Math.floor(index / 5);
  const difficulty = band(index);
  const m = marks(index);

  if (family === 0) {
    const mass = [2, 5, 10, 4, 8, 12, 0.5, 20, 6, 15][variant];
    const acceleration = [3, 4, 2, 5, 2.5, 1.5, 8, 0.5, 3.5, 2][variant];
    const force = mass * acceleration;
    return {
      prompt: `A net force acts on a body of mass ${mass} kg and produces an acceleration of ${acceleration} m/s². Find the force in N.`,
      value: num(force),
      hints: [
        "Use Newton's second law, F = ma.",
        `Substitute m = ${mass} kg and a = ${acceleration} m/s².`,
        "The unit of the answer is the newton, equal to kg m/s².",
      ],
      solution: `F = ma = ${mass} × ${acceleration} = ${num(force)} N. The force acts in the direction of the acceleration.`,
      difficulty,
      marks: m,
      label: "F = ma · numerical",
    };
  }

  if (family === 1) {
    const mass = [0.5, 2, 4, 1, 3, 5, 2.5, 0.2, 6, 1.5][variant];
    const u = [2, 5, 10, 0, 4, 8, 6, 12, 3, 9][variant];
    const v = [10, 15, 25, 20, 12, 20, 18, 30, 9, 21][variant];
    const t = [2, 4, 5, 2, 4, 6, 5, 0.1, 3, 4][variant];
    const change = mass * (v - u);
    const force = change / t;
    return {
      prompt: `A ball of mass ${mass} kg moving at ${u} m/s is brought to ${v} m/s in ${t} s. Find the average force acting on it in N.`,
      value: num(force),
      hints: [
        "First find the change in momentum, Δp = m(v − u).",
        `Then use F = Δp/t with t = ${t} s.`,
        "The force is in the direction of the velocity change.",
      ],
      solution: `Δp = m(v − u) = ${mass} × (${v} − ${u}) = ${num(change)} kg m/s. Average force = Δp/t = ${num(change)}/${t} = ${num(force)} N.`,
      difficulty,
      marks: m,
      label: "Impulse and force · numerical",
    };
  }

  if (family === 2) {
    const m1 = [2, 3, 4, 5, 1, 6, 2.5, 4, 3, 8][variant];
    const u1 = [4, 6, 5, 3, 10, 2, 8, 4, 7, 1][variant];
    const m2 = [2, 1, 2, 5, 4, 2, 2.5, 6, 2, 2][variant];
    const u2 = [0, 2, 1, 1, 0, 4, 4, 0, 1, 3][variant];
    const common = (m1 * u1 + m2 * u2) / (m1 + m2);
    return {
      prompt: `Two carts of masses ${m1} kg and ${m2} kg move in the same direction, the first at ${u1} m/s and the second ${u2 === 0 ? "at rest" : `at ${u2} m/s`}. They collide and stick together. Find their common velocity in m/s.`,
      value: num(common),
      hints: [
        "Total momentum is conserved because no external horizontal force acts.",
        "Write m₁u₁ + m₂u₂ = (m₁ + m₂)v.",
        `Substitute the masses and the two initial velocities.`,
      ],
      solution: `Total momentum before = ${m1} × ${u1} + ${m2} × ${u2} = ${num(m1 * u1 + m2 * u2)} kg m/s. After sticking, total mass = ${m1 + m2} kg. So v = ${num(m1 * u1 + m2 * u2)}/${m1 + m2} = ${num(common)} m/s in the original direction.`,
      difficulty,
      marks: 3,
      label: "Conservation of momentum · written",
    };
  }

  if (family === 3) {
    const bulletMass = [0.02, 0.01, 0.05, 0.02, 0.03, 0.04, 0.015, 0.025, 0.02, 0.05][variant];
    const bulletSpeed = [400, 500, 200, 300, 400, 250, 600, 320, 450, 360][variant];
    const gunMass = [4, 5, 10, 6, 8, 12, 3, 5, 9, 15][variant];
    const recoil = (bulletMass * bulletSpeed) / gunMass;
    return {
      prompt: `A gun of mass ${gunMass} kg fires a bullet of mass ${bulletMass} kg at ${bulletSpeed} m/s. Find the recoil speed of the gun in m/s.`,
      value: num(recoil),
      hints: [
        "Before firing, the total momentum of the gun and bullet is zero.",
        "Use conservation of momentum: m_bullet v_bullet = m_gun v_gun.",
        "The gun moves in the direction opposite to the bullet; the question asks for speed.",
      ],
      solution: `Bullet momentum = ${bulletMass} × ${bulletSpeed} = ${num(bulletMass * bulletSpeed)} kg m/s. The gun must have equal backward momentum, so ${gunMass} × v = ${num(bulletMass * bulletSpeed)}, giving v = ${num(recoil)} m/s.`,
      difficulty,
      marks: m,
      label: "Recoil · numerical",
    };
  }

  const mass = [1000, 1200, 800, 1500, 600, 2000, 900, 750, 1100, 500][variant];
  const speed = [20, 15, 25, 10, 30, 12, 18, 24, 16, 8][variant];
  const distance = [50, 30, 40, 20, 60, 24, 36, 48, 32, 16][variant];
  const acceleration = -(speed * speed) / (2 * distance);
  const brakingForce = mass * Math.abs(acceleration);
  return {
    prompt: `A car of mass ${mass} kg moving at ${speed} m/s is brought to rest in ${distance} m. Find the magnitude of the braking force in N.`,
    value: num(brakingForce),
    hints: [
      "First find the acceleration using v² = u² + 2as with v = 0.",
      `The car stops over ${distance} m, so s = ${distance} m and a is negative.`,
      "Then use F = ma; the question asks for the magnitude of the force.",
    ],
    solution: `0 = ${speed}² + 2a × ${distance}, so a = −${num(Math.abs(acceleration))} m/s². The magnitude of the braking force is F = ${mass} × ${num(Math.abs(acceleration))} = ${num(brakingForce)} N, directed opposite to the motion.`,
    difficulty,
    marks: 3,
    label: "Braking force · written",
  };
});

const gravitationBank = buildScienceBank("9-gravitation", "physics", 50, (index) => {
  const family = index % 5;
  const variant = Math.floor(index / 5);
  const difficulty = band(index);
  const m = marks(index);

  if (family === 0) {
    const m1 = [1, 2, 5, 10, 50, 100, 3, 4, 6, 8][variant];
    const m2 = [1, 3, 2, 5, 20, 10, 7, 9, 11, 12][variant];
    const r = [1, 2, 5, 10, 0.5, 2, 3, 4, 6, 8][variant];
    const force = (6.67e-11 * m1 * m2) / (r * r);
    return {
      prompt: `Two spheres of masses ${m1} kg and ${m2} kg have their centres ${r} m apart. Find the gravitational force between them in N. (G = 6.67 × 10⁻¹¹ N m² kg⁻².)`,
      value: sci(force),
      hints: [
        "Use F = G m₁m₂/r².",
        `Find the product ${m1} × ${m2} and the square ${r}².`,
        "The force is very small; keep the answer in scientific notation.",
      ],
      solution: `m₁m₂ = ${m1} × ${m2} = ${m1 * m2} kg² and r² = ${r * r} m². F = 6.67 × 10⁻¹¹ × ${m1 * m2}/${r * r} = ${sci(force)} N, attractive.`,
      difficulty,
      marks: m,
      label: "Universal gravitation · numerical",
    };
  }

  if (family === 1) {
    const mass = [5, 10, 20, 50, 60, 2, 8, 25, 40, 75][variant];
    const onMoon = [false, true, false, false, true, false, true, false, true, false][variant];
    const g = onMoon ? 1.63 : 9.8;
    const weight = mass * g;
    return {
      prompt: `Find the weight of a body of mass ${mass} kg on ${onMoon ? "the Moon" : "Earth"} in N. (Take g = ${g} m/s².)`,
      value: num(weight),
      hints: [
        "Weight is the gravitational force, W = mg.",
        `Substitute m = ${mass} kg and g = ${g} m/s².`,
        "The mass stays the same; only the weight changes with g.",
      ],
      solution: `W = mg = ${mass} × ${g} = ${num(weight)} N. The mass remains ${mass} kg because mass is the amount of matter, not the gravitational pull.`,
      difficulty,
      marks: m,
      label: "Weight · numerical",
    };
  }

  if (family === 2) {
    const n = variant + 1;
    const height = 4.9 * n * n;
    const speed = 9.8 * n;
    return {
      prompt: `An object is dropped from rest from a height of ${height} m. Find its speed just before striking the ground in m/s. (Take g = 9.8 m/s².)`,
      value: num(speed),
      hints: [
        "Use v² = u² + 2gh with u = 0.",
        `Substitute g = 9.8 m/s² and h = ${height} m.`,
        "The mass of the object cancels, so it is not needed.",
      ],
      solution: `v² = 2gh = 2 × 9.8 × ${height} = ${num(2 * 9.8 * height)}, so v = ${num(speed)} m/s. Equivalently, the fall takes t = ${n} s and v = gt = 9.8 × ${n} = ${num(speed)} m/s.`,
      difficulty,
      marks: m,
      label: "Free fall · numerical",
    };
  }

  if (family === 3) {
    const force = [100, 200, 50, 500, 80, 1200, 150, 300, 600, 90][variant];
    const area = [0.5, 0.2, 0.25, 1.0, 0.04, 0.6, 0.15, 0.3, 0.8, 0.05][variant];
    const pressure = force / area;
    return {
      prompt: `A force of ${force} N acts normally on a surface of area ${area} m². Find the pressure in Pa.`,
      value: num(pressure),
      hints: [
        "Pressure is force divided by area, P = F/A.",
        "The force must act perpendicular to the surface, which it does here.",
        `Substitute F = ${force} N and A = ${area} m².`,
      ],
      solution: `P = F/A = ${force}/${area} = ${num(pressure)} Pa. One pascal is one newton per square metre.`,
      difficulty,
      marks: m,
      label: "Pressure · numerical",
    };
  }

  const volume = [0.002, 0.005, 0.01, 0.004, 0.02, 0.001, 0.003, 0.006, 0.008, 0.015][variant];
  const density = [1000, 1000, 800, 1200, 1000, 1000, 900, 1000, 1000, 800][variant];
  const upthrust = density * volume * 9.8;
  return {
    prompt: `A body fully immersed in a liquid displaces ${volume} m³ of the liquid. The liquid has a density of ${density} kg/m³. Find the upthrust on the body in N. (Take g = 9.8 m/s².)`,
    value: num(upthrust),
    hints: [
      "Archimedes' principle: upthrust = weight of the displaced liquid.",
      "Weight of displaced liquid = density × volume × g.",
      `Substitute ρ = ${density} kg/m³, V = ${volume} m³ and g = 9.8 m/s².`,
    ],
    solution: `Upthrust = ρVg = ${density} × ${volume} × 9.8 = ${num(upthrust)} N. This is the apparent loss in weight of the fully immersed body.`,
    difficulty,
    marks: 3,
    label: "Buoyancy · written",
  };
});

const workBank = buildScienceBank("9-work-energy", "physics", 50, (index) => {
  const family = index % 5;
  const variant = Math.floor(index / 5);
  const difficulty = band(index);
  const m = marks(index);

  if (family === 0) {
    const force = [10, 20, 50, 5, 100, 25, 40, 15, 60, 8][variant];
    const distance = [5, 10, 2, 8, 3, 4, 6, 12, 5, 25][variant];
    const opposite = [false, false, false, true, false, false, true, false, false, true][variant];
    const work = opposite ? -force * distance : force * distance;
    return {
      prompt: `A force of ${force} N acts on a body and moves it through ${distance} m. The force acts ${opposite ? "opposite to" : "in the direction of"} the displacement. Find the work done in J.`,
      value: num(work),
      hints: [
        "Use W = Fs cos θ.",
        opposite
          ? "The angle between the force and displacement is 180°, so cos θ = −1."
          : "The angle between the force and displacement is 0°, so cos θ = 1.",
        `Multiply ${force} N by ${distance} m and include the sign.`,
      ],
      solution: `W = Fs cos θ = ${force} × ${distance} × ${opposite ? "cos 180° = −1" : "cos 0° = 1"} = ${num(work)} J. ${opposite ? "The negative sign shows that the force removes energy from the body." : "The force adds energy to the body."}`,
      difficulty,
      marks: m,
      label: "Work done · numerical",
    };
  }

  if (family === 1) {
    const mass = [1, 2, 5, 0.5, 10, 4, 3, 8, 0.2, 6][variant];
    const speed = [10, 5, 4, 20, 3, 6, 8, 2, 30, 4][variant];
    const energy = 0.5 * mass * speed * speed;
    return {
      prompt: `Find the kinetic energy of a body of mass ${mass} kg moving at ${speed} m/s, in J.`,
      value: num(energy),
      hints: [
        "Use KE = ½mv².",
        `Square the speed first: ${speed}² = ${speed * speed}.`,
        "Then multiply by half the mass.",
      ],
      solution: `KE = ½mv² = ½ × ${mass} × ${speed}² = ½ × ${mass} × ${speed * speed} = ${num(energy)} J.`,
      difficulty,
      marks: m,
      label: "Kinetic energy · numerical",
    };
  }

  if (family === 2) {
    const mass = [2, 5, 10, 1, 4, 8, 3, 6, 0.5, 12][variant];
    const height = [10, 4, 5, 20, 8, 3, 12, 6, 15, 2][variant];
    const energy = mass * 9.8 * height;
    return {
      prompt: `Find the gravitational potential energy gained by a body of mass ${mass} kg when it is lifted through a height of ${height} m, in J. (Take g = 9.8 m/s².)`,
      value: num(energy),
      hints: [
        "Use PE = mgh.",
        `Substitute m = ${mass} kg, g = 9.8 m/s² and h = ${height} m.`,
        "Potential energy is measured relative to the chosen reference level.",
      ],
      solution: `PE = mgh = ${mass} × 9.8 × ${height} = ${num(energy)} J. This is the work done against gravity in lifting the body.`,
      difficulty,
      marks: m,
      label: "Potential energy · numerical",
    };
  }

  if (family === 3) {
    const work = [1000, 500, 2000, 750, 120, 3000, 450, 900, 250, 6000][variant];
    const time = [10, 5, 8, 3, 2, 15, 5, 6, 10, 20][variant];
    const power = work / time;
    return {
      prompt: `A machine does ${work} J of work in ${time} s. Find its power in W.`,
      value: num(power),
      hints: [
        "Power is the rate of doing work, P = W/t.",
        `Substitute W = ${work} J and t = ${time} s.`,
        "One watt is one joule per second.",
      ],
      solution: `P = W/t = ${work}/${time} = ${num(power)} W. The machine transfers ${num(power)} J of energy each second.`,
      difficulty,
      marks: m,
      label: "Power · numerical",
    };
  }

  const height = [5, 10, 20, 45, 80, 1.8, 3.2, 7.2, 12.8, 0.8][variant];
  const mass = [2, 1, 5, 3, 4, 0.5, 2, 6, 1, 10][variant];
  const speed = Math.sqrt(2 * 9.8 * height);
  return {
    prompt: `A body of mass ${mass} kg falls from rest through a height of ${height} m. Find its speed at the bottom in m/s. (Take g = 9.8 m/s².)`,
    value: num(speed),
    hints: [
      "Use conservation of energy: mgh = ½mv².",
      "The mass cancels from both sides, so the answer does not depend on it.",
      "Solve v² = 2gh and take the positive square root.",
    ],
    solution: `mgh = ½mv² gives v² = 2gh = 2 × 9.8 × ${height} = ${num(2 * 9.8 * height)}. Therefore v = ${num(speed)} m/s. The mass ${mass} kg cancels and does not affect the speed.`,
    difficulty,
    marks: 3,
    label: "Energy conservation · written",
  };
});

const soundBank = buildScienceBank("9-sound", "physics", 50, (index) => {
  const family = index % 5;
  const variant = Math.floor(index / 5);
  const difficulty = band(index);
  const m = marks(index);

  if (family === 0) {
    const frequency = [172, 344, 86, 430, 688, 500, 750, 2500, 1000, 3440][variant];
    const speed = [344, 344, 344, 344, 344, 1500, 1500, 5000, 5000, 344][variant];
    const wavelength = speed / frequency;
    return {
      prompt: `A sound wave of frequency ${frequency} Hz travels in a medium at ${speed} m/s. Find its wavelength in m.`,
      value: num(wavelength, 4),
      hints: [
        "Use the wave equation, v = fλ.",
        `Rearrange to λ = v/f and substitute v = ${speed} m/s and f = ${frequency} Hz.`,
        "The wavelength is smaller when the frequency is higher for the same speed.",
      ],
      solution: `λ = v/f = ${speed}/${frequency} = ${num(wavelength, 4)} m. The frequency stays the same when the wave enters a new medium, but the speed and wavelength change.`,
      difficulty,
      marks: m,
      label: "Wave equation · numerical",
    };
  }

  if (family === 1) {
    const time = [0.4, 0.6, 0.8, 1.0, 1.2, 1.5, 2.0, 0.2, 0.5, 0.9][variant];
    const distance = (344 * time) / 2;
    return {
      prompt: `A person hears the echo of a clap after ${time} s. If the speed of sound is 344 m/s, find the distance to the reflecting surface in m.`,
      value: num(distance),
      hints: [
        "The sound travels to the surface and back, so the total distance is 2d.",
        "Use 2d = vt with v = 344 m/s.",
        `Substitute t = ${time} s and divide the total distance by 2.`,
      ],
      solution: `Total distance travelled = vt = 344 × ${time} = ${num(344 * time)} m. This is twice the distance to the surface, so d = ${num(344 * time)}/2 = ${num(distance)} m.`,
      difficulty,
      marks: m,
      label: "Echo distance · numerical",
    };
  }

  if (family === 2) {
    const distance = [17.2, 34.4, 51.6, 68.8, 86, 103.2, 120.4, 137.6, 154.8, 172][variant];
    const time = (2 * distance) / 344;
    return {
      prompt: `A sound is reflected from a cliff ${distance} m away. Find the time after which the echo is heard, in s. (Take the speed of sound as 344 m/s.)`,
      value: num(time),
      hints: [
        "The sound must travel to the cliff and back, a total of 2d.",
        "Use t = 2d/v.",
        `Substitute d = ${distance} m and v = 344 m/s.`,
      ],
      solution: `Total distance = 2 × ${distance} = ${num(2 * distance)} m. Time = ${num(2 * distance)}/344 = ${num(time)} s.`,
      difficulty,
      marks: m,
      label: "Echo time · numerical",
    };
  }

  if (family === 3) {
    const frequency = [2, 4, 5, 8, 10, 20, 25, 50, 100, 250][variant];
    const period = 1 / frequency;
    return {
      prompt: `A body vibrates with a frequency of ${frequency} Hz. Find its time period in s.`,
      value: num(period, 4),
      hints: [
        "The time period is the reciprocal of frequency, T = 1/f.",
        `Substitute f = ${frequency} Hz.`,
        "The answer is in seconds and should be smaller than 1 s for frequencies above 1 Hz.",
      ],
      solution: `T = 1/f = 1/${frequency} = ${num(period, 4)} s. This is the time for one complete vibration.`,
      difficulty,
      marks: m,
      label: "Time period · numerical",
    };
  }

  const frequency = [10, 20, 20000, 25000, 40000, 15, 22000, 50000, 100, 15000][variant];
  const kind =
    frequency < 20 ? "infrasonic" : frequency <= 20000 ? "audible" : "ultrasonic";
  const wavelength = 344 / frequency;
  return {
    prompt: `A sound wave has a frequency of ${frequency} Hz. State whether it is infrasonic, audible or ultrasonic, and find its wavelength in air. (Take v = 344 m/s.)`,
    answer: `${kind}; wavelength ${num(wavelength, 4)} m`,
    hints: [
      "The audible range is 20 Hz to 20,000 Hz.",
      "Below 20 Hz is infrasonic; above 20,000 Hz is ultrasonic.",
      "Use λ = v/f with v = 344 m/s for the wavelength part.",
    ],
    solution: `Since ${frequency} Hz lies ${frequency < 20 ? "below 20 Hz" : frequency <= 20000 ? "between 20 Hz and 20,000 Hz" : "above 20,000 Hz"}, the wave is ${kind}. Its wavelength is λ = 344/${frequency} = ${num(wavelength, 4)} m.`,
    difficulty,
    marks: 3,
    label: "Audible range · written",
  };
});

type FoodQuestion = {
  prompt: string;
  correct: string;
  wrong: [string, string, string];
  hint: string;
  why: string;
};

const fq = (
  prompt: string,
  correct: string,
  wrong: [string, string, string],
  hint: string,
  why: string,
): FoodQuestion => ({ prompt, correct, wrong, hint, why });

const foodQuestions: FoodQuestion[] = [
  fq(
    "A farmer sows a crop in November and harvests it in March. Which crop is it most likely to be?",
    "Wheat",
    ["Paddy", "Maize", "Groundnut"],
    "Rabi crops grow in the cool winter season.",
    "Wheat is sown in winter and harvested in spring, so it is a rabi crop. Paddy, maize and groundnut are typically kharif crops.",
  ),
  fq(
    "Which crop is sown with the arrival of the monsoon?",
    "Paddy",
    ["Wheat", "Mustard", "Gram"],
    "Kharif crops depend on monsoon rain.",
    "Paddy is sown with the onset of the monsoon and is a kharif crop. Wheat, mustard and gram are rabi crops.",
  ),
  fq(
    "Rabi crops are generally sown in",
    "October to December",
    ["June to July", "March to April", "August to September"],
    "Think of the winter sowing window after the monsoon.",
    "Rabi crops are sown in October-December, grow through the cool season and are harvested in spring.",
  ),
  fq(
    "Kharif crops are generally harvested in",
    "September to October",
    ["March to April", "December to January", "May to June"],
    "Kharif crops are harvested at the end of the monsoon.",
    "Kharif crops sown in June-July mature and are harvested around September-October.",
  ),
  fq(
    "Which crop-season pair is correctly matched?",
    "Kharif — maize",
    ["Rabi — paddy", "Kharif — wheat", "Rabi — groundnut"],
    "Match the crop with the season in which it is normally grown.",
    "Maize is a kharif crop. Paddy and groundnut are kharif crops, while wheat is a rabi crop.",
  ),
  fq(
    "Good quality seed should be",
    "healthy, uniform and free from disease",
    ["large but damaged", "mixed with weed seeds", "stored in moist bags"],
    "Seed quality includes health, uniformity and freedom from pests.",
    "Healthy, uniform, disease-free seed gives better germination and a more even crop stand.",
  ),
  fq(
    "Transplanting is commonly used for",
    "paddy",
    ["wheat", "gram", "mustard"],
    "The seedling is first raised in a nursery.",
    "Paddy seedlings are raised in a nursery and then transplanted into the main field, giving them a head start over weeds.",
  ),
  fq(
    "Which practice loosens the soil and improves aeration?",
    "Ploughing",
    ["Harvesting", "Threshing", "Winnowing"],
    "The field is prepared before sowing.",
    "Ploughing turns and loosens the topsoil, improving air and water movement and helping roots penetrate.",
  ),
  fq(
    "Sowing with a seed drill helps to ensure",
    "uniform depth and spacing",
    ["more weeds in the field", "deep burial of every seed", "no need for irrigation"],
    "A drill places seeds at a measured depth and spacing.",
    "A seed drill sows seeds at a uniform depth and spacing, which improves germination and makes weeding easier.",
  ),
  fq(
    "Which operation is usually done before sowing?",
    "Ploughing",
    ["Harvesting", "Threshing", "Storage"],
    "The field must be prepared before seed is placed in it.",
    "Ploughing and levelling prepare the seedbed; harvesting, threshing and storage come after the crop has grown.",
  ),
  fq(
    "A fertiliser bag lists a nutrient that plants need in large quantities. Which element is it?",
    "Nitrogen",
    ["Iron", "Boron", "Zinc"],
    "Macronutrients are needed in large amounts.",
    "Nitrogen is a macronutrient, along with phosphorus, potassium, calcium, magnesium and sulphur.",
  ),
  fq(
    "Which of the following is a micronutrient for plants?",
    "Boron",
    ["Nitrogen", "Phosphorus", "Potassium"],
    "Micronutrients are needed in very small amounts.",
    "Boron is a micronutrient. Nitrogen, phosphorus and potassium are the major macronutrients supplied by fertilisers.",
  ),
  fq(
    "Nitrogen deficiency mainly causes",
    "yellowing and stunted growth",
    ["purple stems and roots", "white patches on flowers", "premature fruit ripening"],
    "Nitrogen is linked to chlorophyll and leafy growth.",
    "Nitrogen is needed for proteins and chlorophyll, so its deficiency causes pale, yellowing leaves and poor growth.",
  ),
  fq(
    "Manure differs from fertiliser because manure",
    "is organic and improves soil texture",
    ["is always more concentrated", "contains only nitrogen", "kills all soil organisms"],
    "Manure is bulky organic matter.",
    "Manure adds humus, improves water retention and supports soil organisms; fertilisers are concentrated mineral nutrients.",
  ),
  fq(
    "Excess chemical fertiliser can",
    "pollute water and damage soil",
    ["increase humus immediately", "kill all crops instantly", "replace the need for irrigation"],
    "Fertilisers are soluble salts; excess amounts can leach away.",
    "Excess fertiliser can run off into water bodies, cause eutrophication and degrade soil structure.",
  ),
  fq(
    "Drip irrigation is most useful for",
    "saving water in dry regions",
    ["flooding the whole field", "increasing evaporation losses", "growing only aquatic plants"],
    "Drip irrigation delivers water near the roots.",
    "Drip irrigation supplies water drop by drop near the root zone, reducing evaporation and wastage.",
  ),
  fq(
    "Which is a traditional method of irrigation?",
    "Canal irrigation",
    ["Drip irrigation", "Sprinkler irrigation", "Hydroponics"],
    "Canal irrigation has been used for a long time.",
    "Canal irrigation is a traditional method; drip and sprinkler systems are modern water-saving methods.",
  ),
  fq(
    "Over-irrigation can cause",
    "waterlogging and root damage",
    ["more soil air", "better root respiration", "reduced soil salinity"],
    "Too much water fills the air spaces in the soil.",
    "Waterlogging removes air from the soil, so roots cannot respire properly and the crop may wilt or rot.",
  ),
  fq(
    "Sprinkler irrigation is suitable for",
    "uneven land",
    ["only paddy fields", "only sandy deserts", "areas with no water source"],
    "Sprinklers spread water like rain over uneven ground.",
    "Sprinkler irrigation distributes water over the surface like rainfall and works well on uneven or undulating land.",
  ),
  fq(
    "Waterlogging reduces crop growth mainly because",
    "roots get little oxygen",
    ["soil becomes too warm", "plants receive too much sunlight", "roots absorb too much nitrogen"],
    "Roots need air as well as water.",
    "In waterlogged soil, air spaces are filled with water, so roots cannot get enough oxygen for respiration.",
  ),
  fq(
    "Growing two or more crops together in the same field is called",
    "mixed cropping",
    ["intercropping", "crop rotation", "monoculture"],
    "Mixed cropping does not follow a fixed row pattern.",
    "Mixed cropping grows two or more crops simultaneously in the same field without a definite row arrangement.",
  ),
  fq(
    "Intercropping differs from mixed cropping because intercropping uses",
    "a definite row pattern",
    ["only one crop", "no fertiliser", "only leguminous crops"],
    "The word inter suggests rows between rows.",
    "Intercropping places different crops in definite rows, which makes management and harvesting easier.",
  ),
  fq(
    "Including a legume in crop rotation helps mainly because legumes",
    "fix atmospheric nitrogen",
    ["add phosphorus only", "kill all pests", "reduce soil humus"],
    "Rhizobium lives in root nodules of legumes.",
    "Legumes form nodules with Rhizobium, which fixes atmospheric nitrogen and enriches the soil for the next crop.",
  ),
  fq(
    "Which pair is suitable for mixed cropping?",
    "Maize and cowpea",
    ["Wheat and wheat", "Paddy and paddy", "A single crop in rows"],
    "Choose crops with different heights or maturity times.",
    "Maize and cowpea differ in height and growth habit, so they use light and space more efficiently than a single crop.",
  ),
  fq(
    "Monoculture increases the risk of crop failure because",
    "a single pest can destroy the whole crop",
    ["it uses too little water", "it needs no nutrients", "it automatically improves soil fertility"],
    "One pest species can attack every plant of the same crop.",
    "A uniform crop offers a large food supply to a specialised pest, so an outbreak can spread rapidly through the whole field.",
  ),
  fq(
    "A weed is",
    "an unwanted plant in a crop field",
    ["a useful legume", "a soil bacterium", "a type of manure"],
    "It competes with the crop for resources.",
    "A weed is an unwanted plant that competes with the crop for light, water and nutrients.",
  ),
  fq(
    "Which of the following is a weed?",
    "Parthenium",
    ["Wheat", "Gram", "Rhizobium"],
    "It is a common unwanted plant of waste and crop land.",
    "Parthenium is a widespread weed. Wheat and gram are crops, and Rhizobium is a nitrogen-fixing bacterium.",
  ),
  fq(
    "Biological control of pests uses",
    "natural predators",
    ["more chemical sprays", "burning the crop residue", "flooding the field"],
    "Biological control uses living organisms.",
    "Biological control introduces or encourages predators, parasites or pathogens that reduce the pest population.",
  ),
  fq(
    "Which pest commonly attacks stored grain?",
    "Weevil",
    ["Aphid", "Stem borer", "Grasshopper"],
    "This pest is found inside grain stores and bags.",
    "Weevils breed in stored grain and damage it. Aphids, stem borers and grasshoppers are mainly field pests.",
  ),
  fq(
    "A disease-resistant variety is useful because it",
    "reduces crop loss without excessive spraying",
    ["increases weed growth", "removes the need for water", "makes the soil acidic"],
    "Resistance lowers the damage caused by a pathogen.",
    "A resistant variety suffers less disease, so the farmer can avoid repeated chemical sprays and still get a good yield.",
  ),
  fq(
    "Grain should be stored at",
    "low moisture in airtight containers",
    ["high moisture in open bags", "high humidity in a warm room", "high temperature with free air"],
    "Moisture encourages fungi and insects.",
    "Drying grain and keeping it airtight reduces insect activity, fungal growth and moisture damage.",
  ),
  fq(
    "Which factor does NOT promote storage losses?",
    "Low temperature",
    ["High moisture", "Insects", "Rodents"],
    "Most storage pests and fungi prefer warm, moist conditions.",
    "Low temperature slows insect and fungal activity, so it helps preserve grain rather than cause loss.",
  ),
  fq(
    "Fumigation is used to",
    "kill insects in stored grain",
    ["increase grain moisture", "improve the taste of grain", "help all seeds germinate"],
    "Fumigation uses a chemical vapour.",
    "Fumigants are vapours that kill insects and other pests in enclosed storage spaces.",
  ),
  fq(
    "Which is a biotic factor that causes storage loss?",
    "Fungi",
    ["Moisture", "Temperature", "Light"],
    "Biotic factors are living organisms.",
    "Fungi are living organisms that spoil grain, especially when moisture is high. Moisture, temperature and light are abiotic factors.",
  ),
  fq(
    "Drying grain before storage mainly prevents",
    "growth of mould and insects",
    ["loss of colour only", "germination of all seeds", "increase in grain size"],
    "Mould and many insects need moisture.",
    "Dry grain is less favourable for moulds and storage insects, so drying is a key step before storage.",
  ),
  fq(
    "A dairy farmer keeps animals primarily for milk. Such animals are described as",
    "milch cattle",
    ["draught cattle", "broilers", "layers"],
    "The word refers to milk production.",
    "Milch cattle are dairy animals. Draught cattle are used for ploughing and hauling; broilers and layers are poultry.",
  ),
  fq(
    "Which is a draught animal?",
    "Bullock",
    ["Cow", "Hen", "Bee"],
    "It is used for work in the field.",
    "A bullock is used for ploughing and other farm work, so it is a draught animal.",
  ),
  fq(
    "Cattle feed rich in protein and energy is called",
    "concentrate",
    ["roughage", "fodder", "manure"],
    "It is given in smaller quantities than fibrous feed.",
    "Concentrates are nutrient-dense feeds that supply protein and energy; roughage is fibrous feed such as hay.",
  ),
  fq(
    "Which disease affects cattle?",
    "Foot-and-mouth disease",
    ["Ranikhet disease", "Fowl pox", "White diarrhoea"],
    "The other options are poultry diseases.",
    "Foot-and-mouth disease is a viral disease of cattle. Ranikhet, fowl pox and white diarrhoea affect poultry.",
  ),
  fq(
    "Cross-breeding of cattle is done mainly to",
    "improve milk yield and disease resistance",
    ["reduce body size only", "make the animals wild", "remove the need for feed"],
    "Cross-breeding combines desirable traits from two breeds.",
    "Cross-breeding with high-yielding exotic breeds aims to improve milk production and disease resistance while retaining local adaptation.",
  ),
  fq(
    "In a honeybee colony, reproduction is the function of the",
    "queen",
    ["worker", "drone", "forager"],
    "There is usually only one in a hive.",
    "The queen is the only fertile female in the colony and lays the eggs.",
  ),
  fq(
    "Worker bees are",
    "sterile females",
    ["fertile males", "fertile females", "the queen's sons"],
    "They do the foraging and hive work.",
    "Workers are sterile females; drones are males, and the queen is the fertile female.",
  ),
  fq(
    "Honeybees help crops mainly by",
    "pollination",
    ["fixing nitrogen", "killing pests", "adding humus to the soil"],
    "They move pollen between flowers.",
    "As bees visit flowers for nectar and pollen, they transfer pollen and improve pollination and fruit set.",
  ),
  fq(
    "Bee boxes are placed near flowering crops because bees need",
    "nectar and pollen",
    ["only water", "only shade", "soil to build nests"],
    "Flowers supply the bees' food.",
    "Flowering crops provide nectar and pollen, and the bees in turn pollinate the crop.",
  ),
  fq(
    "Which bee product is used as food and medicine?",
    "Honey",
    ["Silk", "Wool", "Lac"],
    "It is a sweet substance stored in the hive.",
    "Honey is produced by bees from nectar and is used as food and in traditional medicine.",
  ),
  fq(
    "A poultry farmer selects birds for rapid growth and meat production. These birds are",
    "broilers",
    ["layers", "milch", "draught"],
    "They are bred to grow quickly.",
    "Broilers are meat-type poultry; layers are kept for egg production.",
  ),
  fq(
    "Poultry birds raised for eggs are called",
    "layers",
    ["broilers", "calves", "drones"],
    "The name is linked to egg laying.",
    "Layers are poultry hens selected for high egg production.",
  ),
  fq(
    "Which is a common poultry disease?",
    "Ranikhet disease",
    ["Foot-and-mouth disease", "Brucellosis", "Rinderpest"],
    "The other options are mainly cattle diseases.",
    "Ranikhet disease is a viral disease of poultry. Foot-and-mouth disease, brucellosis and rinderpest are cattle diseases.",
  ),
  fq(
    "Composite fish culture uses",
    "different species feeding at different depths",
    ["only one species", "only bottom feeders", "only surface feeders"],
    "The pond's food resources are used at several levels.",
    "Composite fish culture stocks surface, column and bottom feeders together so that all food zones in the pond are used.",
  ),
  fq(
    "Which fish is a surface feeder commonly used in composite culture?",
    "Catla",
    ["Rohu", "Mrigal", "Grass carp"],
    "It feeds near the top of the pond.",
    "Catla is a surface feeder. Rohu is a column feeder, mrigal is a bottom feeder and grass carp feeds on weeds.",
  ),
];

const foodBank = buildScienceBank("9-food-resources", "biology", 50, (index) => {
  const question = foodQuestions[index];
  const { options } = rotateOptions(question.correct, question.wrong, question.prompt);
  return {
    prompt: question.prompt,
    options,
    answer: question.correct,
    hints: [
      question.hint,
      "Eliminate options that describe a different crop, practice or animal.",
    ],
    solution: question.why,
    difficulty: band(index),
    marks: 1,
    label: "Biology MCQ · original",
  };
});

export const scienceBank9B: Record<string, ContentItem[]> = {
  "9-motion": motionBank,
  "9-force-laws": forceBank,
  "9-gravitation": gravitationBank,
  "9-work-energy": workBank,
  "9-sound": soundBank,
  "9-food-resources": foodBank,
};





