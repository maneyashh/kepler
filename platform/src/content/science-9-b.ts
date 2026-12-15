import { quick, type ScienceChapterSpec } from "./science-utils";

/** Class 9 Science: motion, force, gravitation, work, sound and food resources. */
export const science9B: ScienceChapterSpec[] = [
  {
    id: "9-motion",
    no: 7,
    title: "Motion",
    subject: "physics",
    blurb: "Distance, displacement, acceleration and the graphs that describe movement.",
    weightage: 10,
    study: {
      overview: [
        "Motion turns everyday movement into measurable quantities. You need a clear frame of reference, and you must keep distance and displacement, speed and velocity apart before attempting any numerical.",
        "The chapter then adds acceleration, three equations for uniform acceleration and motion graphs. A graph question is really a reading question: slope and area carry the physics, so label the axes and units before you calculate.",
      ],
      keyIdeas: [
        "Distance is the actual path length and is a scalar; displacement is the straight-line change in position and is a vector.",
        "Speed is distance per unit time; velocity is displacement per unit time.",
        "Average speed uses the total path length and the total time, not the mean of the individual speeds.",
        "Acceleration is the rate of change of velocity; a negative acceleration can mean slowing down.",
        "For uniform acceleration, v = u + at, s = ut + ½at² and v² = u² + 2as.",
        "On a distance-time graph the slope gives speed; on a velocity-time graph the slope gives acceleration and the area gives displacement.",
        "In uniform circular motion the speed is constant but the velocity changes continuously because the direction changes.",
      ],
      formulas: [
        { name: "Average speed", formula: "average speed = total distance / total time" },
        { name: "Velocity", formula: "velocity = displacement / time", note: "Displacement carries direction." },
        { name: "Acceleration", formula: "a = (v − u) / t", note: "A negative value means retardation when motion is positive." },
        { name: "First equation of motion", formula: "v = u + at" },
        { name: "Second equation of motion", formula: "s = ut + ½at²" },
        { name: "Third equation of motion", formula: "v² = u² + 2as", note: "Useful when time is not given." },
        { name: "Average velocity", formula: "average velocity = (u + v) / 2", note: "Only for uniform acceleration." },
        { name: "Circumference", formula: "C = 2πr" },
      ],
      branches: [
        { title: "Describing motion", leaves: ["Distance", "Displacement", "Speed", "Velocity"] },
        { title: "Acceleration", leaves: ["Uniform acceleration", "Non-uniform acceleration", "Retardation", "Free fall"] },
        { title: "Graphs", leaves: ["Distance-time graph", "Velocity-time graph", "Slope", "Area under the graph"] },
        { title: "Circular motion", leaves: ["Radius", "Circumference", "Constant speed", "Changing direction"] },
      ],
      examTips: [
        "Convert km/h to m/s by multiplying by 5/18 before substituting into any equation.",
        "For a journey in parts, find the total distance and the total time separately; never average the speeds unless the times are equal.",
        "On a velocity-time graph, a negative slope means retardation, and the area between the line and the time axis gives displacement.",
      ],
      shortNotes: [
        {
          heading: "Scalar or vector",
          points: [
            "Distance, speed, time and mass are scalars: magnitude only.",
            "Displacement, velocity and acceleration are vectors: magnitude and direction.",
            "The magnitude of displacement can never exceed the distance travelled.",
          ],
        },
        {
          heading: "Choosing an equation",
          points: [
            "Use v = u + at when you know u, a and t and want v.",
            "Use s = ut + ½at² when you know u, a and t and want displacement.",
            "Use v² = u² + 2as when time is neither given nor asked.",
          ],
        },
        {
          heading: "Graph checklist",
          points: [
            "Label both axes with quantity and unit before reading a graph.",
            "A straight distance-time graph means uniform speed; a curved one means changing speed.",
            "A horizontal velocity-time graph means zero acceleration, not zero velocity.",
          ],
        },
      ],
      diagrams: [
        {
          name: "motion-graphs",
          caption: "Distance-time and velocity-time graphs for uniform and accelerated motion",
          note: "Mark the slope and the shaded area so you can explain what each represents.",
        },
      ],
    },
    concepts: [
      {
        id: "9-motion-speed",
        title: "Distance, displacement, speed and velocity",
        outcome: "Distinguish scalars from vectors and calculate average speed and velocity for a journey.",
        why: "Every motion numerical begins with the same decision: are you measuring path length or change in position?",
        minutes: 12,
        misconceptions: [
          ["Distance and displacement are always equal.", "They are equal only for straight-line motion in one direction; a round trip has zero displacement but non-zero distance."],
          ["Average speed is the average of the speeds.", "Average speed is total distance divided by total time, so different times give a weighted result."],
        ],
        worked: {
          problem: "A runner completes one round of a circular track of radius 35 m in 44 s. Find the distance covered, the displacement and the average speed. (Take π = 22/7.)",
          steps: [
            "Circumference = 2πr = 2 × 22/7 × 35 = 220 m, so the distance for one round is 220 m.",
            "The runner returns to the starting point, so the displacement is 0 m.",
            "Average speed = total distance / total time = 220 / 44 = 5 m/s.",
          ],
          answer: "Distance 220 m, displacement 0 m, average speed 5 m/s",
        },
        quick: [
          quick("Which of the following is a vector quantity?", "Displacement", ["Distance", "Speed", "Time"], "It has both magnitude and direction.", "Displacement is the straight-line change in position, so it has direction; distance, speed and time are scalars."),
          quick("A person walks 3 km east and then 4 km west. The magnitude of the displacement is", "1 km", ["7 km", "5 km", "4 km"], "Displacement uses the net change in position.", "The east and west displacements partly cancel: 3 − 4 = −1 km, so the magnitude is 1 km."),
          quick("A car covers the first half of the distance at 20 km/h and the second half at 30 km/h. Its average speed is", "24 km/h", ["25 km/h", "26 km/h", "50 km/h"], "Equal distances do not mean equal times.", "Average speed = 2 × 20 × 30 / (20 + 30) = 1200 / 50 = 24 km/h."),
          quick("The SI unit of velocity is", "m/s", ["m/s²", "km/h", "m"], "Velocity is displacement divided by time.", "Displacement is measured in metres and time in seconds, so velocity is in m/s."),
          quick("An athlete completes one full round of a circular track. The displacement is", "zero", ["equal to the circumference", "equal to the diameter", "half the circumference"], "The start and finish points coincide.", "Displacement depends only on the initial and final positions, which are the same after one full round."),
        ],
      },
      {
        id: "9-motion-acceleration",
        title: "Acceleration and the equations of motion",
        outcome: "Calculate acceleration and use the three equations of motion for uniform acceleration.",
        why: "These equations turn a description of motion into a prediction, and they carry a large share of the chapter's numerical marks.",
        minutes: 15,
        misconceptions: [
          ["Zero acceleration means the body is at rest.", "Zero acceleration means constant velocity; the body may be moving steadily."],
          ["Acceleration always means speeding up.", "Acceleration is any change in velocity; when it opposes the velocity, the body slows down."],
        ],
        worked: {
          problem: "A car accelerates uniformly from 18 km/h to 54 km/h in 10 s. Find its acceleration and the distance travelled in this time.",
          steps: [
            "Convert the speeds: 18 km/h = 18 × 5/18 = 5 m/s and 54 km/h = 15 m/s.",
            "Acceleration a = (v − u)/t = (15 − 5)/10 = 1 m/s².",
            "Distance s = (u + v)t/2 = (5 + 15) × 10/2 = 100 m.",
          ],
          answer: "Acceleration 1 m/s², distance 100 m",
        },
        quick: [
          quick("The SI unit of acceleration is", "m/s²", ["m/s", "N", "m²/s"], "Acceleration is the change in velocity per unit time.", "Velocity is in m/s and time in s, so acceleration is in m/s²."),
          quick("A body starts from rest and accelerates at 2 m/s² for 5 s. Its final velocity is", "10 m/s", ["5 m/s", "2.5 m/s", "20 m/s"], "Use v = u + at with u = 0.", "v = 0 + 2 × 5 = 10 m/s."),
          quick("Retardation means that the acceleration is", "opposite to the velocity", ["zero", "in the direction of the velocity", "equal to the velocity"], "The body is slowing down.", "When acceleration opposes velocity, the speed decreases; this is called retardation or deceleration."),
          quick("Which equation is most useful when the time is not given?", "v² = u² + 2as", ["v = u + at", "s = ut + ½at²", "average speed = distance/time"], "Look for the equation that does not contain t.", "The third equation links u, v, a and s without requiring time."),
          quick("A car moving at 20 m/s stops in 4 s. Its acceleration is", "−5 m/s²", ["5 m/s²", "−4 m/s²", "−80 m/s²"], "Use a = (v − u)/t with v = 0.", "a = (0 − 20)/4 = −5 m/s²; the negative sign shows retardation."),
        ],
      },
      {
        id: "9-motion-graphs",
        title: "Motion graphs and uniform circular motion",
        outcome: "Read distance-time and velocity-time graphs and describe uniform circular motion.",
        why: "Graph interpretation is a reliable scoring area, and circular motion tests whether you separate speed from velocity.",
        minutes: 13,
        misconceptions: [
          ["The slope of a distance-time graph gives acceleration.", "Its slope gives speed; acceleration comes from the slope of a velocity-time graph."],
          ["Uniform circular motion has constant velocity.", "The speed is constant, but the direction changes continuously, so velocity changes."],
        ],
        worked: {
          problem: "A vehicle's velocity rises uniformly from 5 m/s to 15 m/s in 4 s, then stays at 15 m/s for 6 s. Find the acceleration in the first phase and the total distance travelled.",
          steps: [
            "In the first phase, a = (15 − 5)/4 = 2.5 m/s².",
            "Distance in the first phase = area of the trapezium = (5 + 15) × 4/2 = 40 m.",
            "Distance in the second phase = area of the rectangle = 15 × 6 = 90 m.",
            "Total distance = 40 + 90 = 130 m.",
          ],
          answer: "Acceleration 2.5 m/s², total distance 130 m",
        },
        quick: [
          quick("The slope of a distance-time graph gives", "speed", ["acceleration", "displacement", "force"], "Slope is distance divided by time.", "The gradient of a distance-time graph is the speed of the body."),
          quick("The area under a velocity-time graph gives", "displacement", ["acceleration", "speed", "force"], "Velocity multiplied by time is a length.", "The area under a velocity-time graph has the dimensions of displacement."),
          quick("A distance-time graph that is a horizontal line means the body is", "at rest", ["moving uniformly", "accelerating", "decelerating"], "The distance is not changing.", "A horizontal distance-time graph means zero speed, so the body is at rest."),
          quick("In uniform circular motion, which quantity remains constant?", "speed", ["velocity", "acceleration", "direction of motion"], "The direction changes continuously.", "The magnitude of velocity, which is speed, stays constant; the direction and hence the velocity change."),
          quick("A velocity-time graph that is a horizontal line represents", "zero acceleration", ["zero velocity", "increasing acceleration", "retardation"], "The slope of the line is zero.", "Acceleration is the slope of a velocity-time graph; a horizontal line has zero slope."),
        ],
      },
    ],
  },
  {
    id: "9-force-laws",
    no: 8,
    title: "Force and Laws of Motion",
    subject: "physics",
    blurb: "Inertia, F = ma, action-reaction pairs and the conservation of momentum.",
    weightage: 10,
    study: {
      overview: [
        "Force is the push or pull that changes a body's state of motion. Newton's three laws turn that idea into a set of predictions: the first law explains inertia, the second law measures force, and the third law pairs every action with a reaction.",
        "Momentum is the bridge between force and motion. Most board numericals ask you to find a force, a change in momentum, a recoil speed or a common velocity after a collision; the physics is the same in each case.",
      ],
      keyIdeas: [
        "A resultant force is needed to change a body's speed or direction; balanced forces leave the motion unchanged.",
        "Inertia is the tendency of a body to resist a change in its state of rest or uniform motion, and it depends on mass.",
        "Newton's second law: the net force equals the rate of change of momentum, which reduces to F = ma when mass is constant.",
        "Impulse is force multiplied by the time for which it acts, and it equals the change in momentum.",
        "Newton's third law: every action has an equal and opposite reaction, and the two forces act on different bodies.",
        "In an isolated system, the total momentum before a collision equals the total momentum after it.",
      ],
      formulas: [
        { name: "Newton's second law", formula: "F = ma", note: "F is the resultant force in newtons." },
        { name: "Momentum", formula: "p = mv", note: "Momentum is a vector in the direction of velocity." },
        { name: "Force from momentum", formula: "F = (mv − mu) / t" },
        { name: "Impulse", formula: "F × t = mv − mu", note: "A longer contact time reduces the force for the same change in momentum." },
        { name: "Conservation of momentum", formula: "m₁u₁ + m₂u₂ = m₁v₁ + m₂v₂" },
        { name: "One newton", formula: "1 N = 1 kg m/s²" },
      ],
      branches: [
        { title: "Force and inertia", leaves: ["Balanced forces", "Unbalanced forces", "Inertia of rest", "Inertia of motion"] },
        { title: "Second law", leaves: ["F = ma", "Momentum", "Impulse", "Rate of change of momentum"] },
        { title: "Third law", leaves: ["Action", "Reaction", "Different bodies", "Equal magnitude"] },
        { title: "Momentum", leaves: ["p = mv", "Conservation", "Collisions", "Recoil"] },
      ],
      examTips: [
        "Draw a simple free-body diagram and choose one direction as positive before writing F = ma.",
        "Remember that action and reaction act on different bodies, so they do not cancel each other.",
        "For recoil and collision questions, write the total momentum before and after the event and equate them.",
      ],
      shortNotes: [
        {
          heading: "Newton's laws in one line each",
          points: [
            "First law: a body continues in its state of rest or uniform motion unless a net external force acts.",
            "Second law: the net force equals the rate of change of momentum, or F = ma for constant mass.",
            "Third law: every action has an equal and opposite reaction on a different body.",
          ],
        },
        {
          heading: "Momentum and impulse",
          points: [
            "Momentum p = mv is a vector; its unit is kg m/s.",
            "Impulse = F × t = change in momentum.",
            "Cushioning increases contact time and reduces the force for the same momentum change.",
          ],
        },
        {
          heading: "Common traps",
          points: [
            "Mass is not weight: mass is in kg, weight is a force in N.",
            "A constant velocity means zero acceleration and therefore zero net force.",
            "In a collision, momentum is conserved even when kinetic energy is not.",
          ],
        },
      ],
      diagrams: [
        {
          name: "force-body",
          caption: "Free-body diagram: applied force, friction, weight and normal reaction",
          note: "Draw each force from the body and label its direction; the net force decides the acceleration.",
        },
      ],
    },
    concepts: [
      {
        id: "9-force-inertia",
        title: "Force, balanced forces and inertia",
        outcome: "Identify balanced and unbalanced forces and explain everyday examples of inertia.",
        why: "The first law is the conceptual base for force numericals and for explaining why motion continues without a push.",
        minutes: 12,
        misconceptions: [
          ["A moving body must have a force pushing it.", "After the push stops, inertia keeps the body moving; friction is the force that eventually slows it."],
          ["Mass and weight are the same.", "Mass is the amount of matter in kilograms; weight is the gravitational force on it in newtons."],
        ],
        worked: {
          problem: "A book of mass 1.5 kg rests on a table. A horizontal push of 4 N is exactly balanced by 4 N of friction. Describe the forces and the resulting motion.",
          steps: [
            "The weight is 1.5 × 9.8 = 14.7 N downward, and the normal reaction is 14.7 N upward; these balance.",
            "The horizontal push is 4 N and friction is 4 N in the opposite direction; these also balance.",
            "The resultant force is zero, so the book remains at rest or, if already moving, continues with uniform velocity.",
          ],
          answer: "All forces balance; the resultant force is zero, so the state of motion does not change.",
        },
        quick: [
          quick("The SI unit of force is the", "newton", ["joule", "pascal", "dyne"], "It is named after the scientist who described the laws of motion.", "Force is measured in newtons, where 1 N = 1 kg m/s²."),
          quick("The inertia of a body depends on its", "mass", ["speed", "shape", "position"], "A heavier body is harder to start or stop.", "Inertia is a measure of mass; the greater the mass, the greater the resistance to a change in motion."),
          quick("Balanced forces acting on a body produce", "no change in its state of motion", ["a constant acceleration", "a change in direction only", "an increase in mass"], "The resultant force is zero.", "When the net force is zero, the body stays at rest or moves with constant velocity."),
          quick("A passenger tends to fall backward when a bus starts suddenly because of", "inertia of rest", ["inertia of motion", "gravity only", "air resistance"], "The lower part of the body moves with the bus while the upper part tends to stay behind.", "The body resists the sudden change from rest to motion, so it appears to fall backward."),
          quick("Which has greater inertia: 5 kg of iron or 5 kg of cotton?", "They have equal inertia", ["5 kg of iron", "5 kg of cotton", "It cannot be compared"], "Inertia depends on mass, not on the material.", "Both have the same mass, so their inertia is equal."),
        ],
      },
      {
        id: "9-force-second-law",
        title: "Newton's second law and momentum",
        outcome: "Use F = ma and the momentum form of the second law to solve force problems.",
        why: "This is the chapter's main numerical tool, linking force, mass, acceleration and momentum.",
        minutes: 15,
        misconceptions: [
          ["F = ma means force and acceleration are always along the velocity.", "Acceleration is along the net force; it can oppose the velocity and slow the body."],
          ["Momentum and force are the same quantity.", "Momentum is mass times velocity; force is the rate of change of momentum."],
        ],
        worked: {
          problem: "A car of mass 1200 kg moving at 20 m/s is brought to rest in 8 s. Find its retardation and the braking force.",
          steps: [
            "Acceleration a = (v − u)/t = (0 − 20)/8 = −2.5 m/s².",
            "The negative sign shows retardation; its magnitude is 2.5 m/s².",
            "Braking force F = ma = 1200 × (−2.5) = −3000 N.",
            "The magnitude is 3000 N, directed opposite to the motion.",
          ],
          answer: "Retardation 2.5 m/s²; braking force 3000 N opposite to the motion",
        },
        quick: [
          quick("A force of 10 N acts on a mass of 2 kg. The acceleration is", "5 m/s²", ["20 m/s²", "0.2 m/s²", "12 m/s²"], "Use a = F/m.", "a = 10/2 = 5 m/s²."),
          quick("The SI unit of momentum is", "kg m/s", ["kg m/s²", "N/m", "J s"], "Momentum is mass multiplied by velocity.", "The unit follows from kg × m/s, which is kg m/s."),
          quick("Impulse is equal to", "the change in momentum", ["the rate of change of momentum", "the product of mass and acceleration", "the work done by the force"], "Impulse is force multiplied by time.", "From F = Δp/t, multiplying by t gives F t = Δp, so impulse equals the change in momentum."),
          quick("The same force acts on two bodies of different masses. The smaller mass will have", "greater acceleration", ["smaller acceleration", "the same acceleration", "zero acceleration"], "Acceleration is inversely proportional to mass.", "For a fixed force, a = F/m, so a smaller mass gives a larger acceleration."),
          quick("A ball of mass 0.2 kg moves at 10 m/s. Its momentum is", "2 kg m/s", ["0.02 kg m/s", "20 kg m/s", "50 kg m/s"], "Use p = mv.", "p = 0.2 × 10 = 2 kg m/s."),
        ],
      },
      {
        id: "9-force-third-law",
        title: "Newton's third law and conservation of momentum",
        outcome: "Apply action-reaction pairs and momentum conservation to recoil and collisions.",
        why: "Recoil, rockets and collisions are standard board applications of the third law.",
        minutes: 13,
        misconceptions: [
          ["Action and reaction cancel each other.", "They are equal and opposite but act on different bodies, so they do not cancel."],
          ["Momentum is conserved only when bodies stick together.", "Total momentum is conserved in all isolated collisions, whether or not the bodies stick."],
        ],
        worked: {
          problem: "A rifle of mass 4 kg fires a bullet of mass 20 g at 400 m/s. Find the recoil speed of the rifle.",
          steps: [
            "Convert the bullet mass: 20 g = 0.02 kg.",
            "Total momentum before firing is zero because both are at rest.",
            "By conservation of momentum, 0.02 × 400 + 4 × v = 0.",
            "8 + 4v = 0, so v = −2 m/s.",
          ],
          answer: "The rifle recoils at 2 m/s opposite to the bullet",
        },
        quick: [
          quick("Action and reaction forces always act on", "different bodies", ["the same body", "only moving bodies", "only heavy bodies"], "Think of a gun and the bullet.", "The two forces of a third-law pair act on different bodies, so they cannot balance each other."),
          quick("The recoil of a gun is best explained by", "conservation of momentum", ["conservation of energy only", "the first law only", "the weight of the gun"], "The total momentum before firing is zero.", "The forward momentum of the bullet is balanced by the backward momentum of the gun."),
          quick("A rocket moves forward because", "it ejects gases backward", ["the air pushes it forward", "its mass decreases", "gravity pulls it upward"], "The rocket and the ejected gases form an action-reaction pair.", "The backward momentum of the exhaust gives the rocket an equal forward momentum."),
          quick("Two carts collide and stick together. Which quantity is conserved?", "Total momentum", ["Total kinetic energy", "Total speed", "Total acceleration"], "No external force acts along the track.", "In a perfectly inelastic collision, momentum is conserved; kinetic energy is not."),
          quick("A 2 kg ball moving at 3 m/s rebounds at 3 m/s in the opposite direction. The magnitude of its change in momentum is", "12 kg m/s", ["0 kg m/s", "6 kg m/s", "18 kg m/s"], "Take one direction as positive and the other as negative.", "Δp = m(v − u) = 2(−3 − 3) = −12 kg m/s, so the magnitude is 12 kg m/s."),
        ],
      },
    ],
  },
  {
    id: "9-gravitation",
    no: 9,
    title: "Gravitation",
    subject: "physics",
    blurb: "Universal attraction, free fall, weight, pressure and the force that makes bodies float.",
    weightage: 8,
    study: {
      overview: [
        "Gravitation explains why an apple falls and why the Moon stays in orbit with one law. The force between two masses depends on both masses and on the square of the distance between them, and the constant G makes the result quantitative.",
        "The chapter then separates mass from weight, uses g for free fall, and moves to fluids: thrust, pressure, upthrust and the condition for floating. Numerical questions usually combine one formula with a unit check.",
      ],
      keyIdeas: [
        "Every particle of matter attracts every other particle with a force along the line joining them.",
        "The gravitational force is proportional to the product of the masses and inversely proportional to the square of the distance between them.",
        "G is a universal constant; g is the acceleration due to gravity at a particular place.",
        "Mass is constant everywhere; weight = mg and changes with g.",
        "Pressure is thrust per unit area, so the same force produces more pressure on a smaller area.",
        "The upthrust on a body equals the weight of the fluid it displaces; a body floats if its average density is less than that of the fluid.",
      ],
      formulas: [
        { name: "Universal law of gravitation", formula: "F = G m₁m₂ / r²", note: "G = 6.67 × 10⁻¹¹ N m² kg⁻²." },
        { name: "Acceleration due to gravity", formula: "g = GM / R²", note: "On Earth, g ≈ 9.8 m/s²." },
        { name: "Weight", formula: "W = mg", note: "Weight is a force in newtons." },
        { name: "Free-fall velocity", formula: "v = u + gt" },
        { name: "Free-fall distance", formula: "h = ut + ½gt²" },
        { name: "Free-fall without time", formula: "v² = u² + 2gh" },
        { name: "Pressure", formula: "P = F / A", note: "The force acts normally to the surface." },
        { name: "Upthrust", formula: "F_b = ρVg", note: "ρ is the density of the displaced fluid." },
      ],
      branches: [
        { title: "Universal law", leaves: ["Attractive force", "Masses", "Inverse-square distance", "G"] },
        { title: "Free fall and weight", leaves: ["g", "Mass vs weight", "Equations of free fall", "Weight on the Moon"] },
        { title: "Pressure", leaves: ["Thrust", "Area", "Pascal", "Everyday applications"] },
        { title: "Buoyancy", leaves: ["Upthrust", "Archimedes' principle", "Float or sink", "Relative density"] },
      ],
      examTips: [
        "Use g = 9.8 m/s² unless the question explicitly gives another value.",
        "Keep gravitational force in scientific notation and check the power of ten; the numbers are usually very small.",
        "For pressure, convert area to m² before dividing, and remember that 1 Pa = 1 N/m².",
      ],
      shortNotes: [
        {
          heading: "Mass and weight",
          points: [
            "Mass is the quantity of matter and is measured in kg; it does not change with place.",
            "Weight is the gravitational pull, W = mg, and is measured in N.",
            "A body's mass on the Moon is the same as on Earth, but its weight is about one-sixth.",
          ],
        },
        {
          heading: "Float or sink",
          points: [
            "If the average density of the body is less than the fluid, it floats.",
            "If the density is greater, it sinks; if equal, it stays suspended.",
            "A ship floats because its hollow shape lowers its average density.",
          ],
        },
        {
          heading: "Pressure in one line",
          points: [
            "Pressure = force perpendicular to the surface ÷ area.",
            "A sharp knife cuts easily because its small area gives a large pressure.",
            "A wide foundation spreads the weight and reduces pressure on the ground.",
          ],
        },
      ],
      diagrams: [
        {
          name: "force-body",
          caption: "Free-body diagram of a block: weight, normal reaction, applied force and friction",
          note: "For a block at rest on a horizontal surface, N = mg; the pressure it exerts depends on N and the contact area.",
        },
      ],
    },
    concepts: [
      {
        id: "9-gravitation-law",
        title: "The universal law of gravitation",
        outcome: "Calculate the gravitational force between two masses and explain how it depends on mass and distance.",
        why: "The inverse-square law is the foundation for orbits, g and weight, and it appears directly in numerical questions.",
        minutes: 12,
        misconceptions: [
          ["Gravity acts only on large objects such as planets.", "Every mass attracts every other mass; the force is simply tiny for ordinary objects."],
          ["G changes from place to place.", "G is a universal constant; g, the acceleration due to gravity, varies with place."],
        ],
        worked: {
          problem: "Two spheres of masses 5 kg and 10 kg are placed with their centres 2 m apart. Find the gravitational force between them. (G = 6.67 × 10⁻¹¹ N m² kg⁻².)",
          steps: [
            "Use F = G m₁m₂ / r².",
            "m₁m₂ = 5 × 10 = 50 kg² and r² = 2² = 4 m².",
            "F = 6.67 × 10⁻¹¹ × 50 / 4 = 6.67 × 12.5 × 10⁻¹¹.",
            "F = 8.3375 × 10⁻¹⁰ N ≈ 8.34 × 10⁻¹⁰ N.",
          ],
          answer: "8.34 × 10⁻¹⁰ N, attractive",
        },
        quick: [
          quick("The gravitational force between two masses is always", "attractive", ["repulsive", "zero", "perpendicular to the line joining them"], "Matter pulls matter together.", "Gravitation is an attractive force; it has no repulsive form."),
          quick("If the distance between two bodies is doubled, the gravitational force becomes", "one-fourth", ["half", "double", "four times"], "The force is inversely proportional to the square of the distance.", "Replacing r by 2r multiplies the denominator by 4, so the force falls to one-fourth."),
          quick("The SI unit of G is", "N m² kg⁻²", ["N kg²/m²", "N m/kg", "kg m/s²"], "Start from F = G m₁m₂/r² and rearrange for G.", "G = F r²/(m₁m₂), so its unit is N m² kg⁻²."),
          quick("The Earth pulls an apple downward. The apple pulls the Earth", "with an equal magnitude of force", ["with a much smaller force", "with a much larger force", "not at all"], "Newton's third law applies to gravitation too.", "The two forces form an action-reaction pair and have equal magnitude, though the Earth's acceleration is negligible because of its huge mass."),
          quick("If the mass of one of two attracting bodies is doubled, the gravitational force", "doubles", ["halves", "becomes four times", "stays the same"], "The force is proportional to the product of the masses.", "Doubling one mass doubles the product m₁m₂, so the force doubles."),
        ],
      },
      {
        id: "9-gravitation-weight",
        title: "Free fall, g and weight",
        outcome: "Distinguish mass from weight and solve free-fall problems using g.",
        why: "Weight and free fall are common one-mark and numerical questions, and the mass-weight distinction is a classic trap.",
        minutes: 14,
        misconceptions: [
          ["Mass changes when you go to the Moon.", "Mass is the amount of matter and stays the same; weight changes because g changes."],
          ["A freely falling body has no weight.", "The gravitational force still acts; the body feels weightless because everything around it accelerates at the same rate."],
        ],
        worked: {
          problem: "An astronaut has a mass of 60 kg. Find the astronaut's weight on Earth (g = 9.8 m/s²) and on the Moon (g = 1.63 m/s²).",
          steps: [
            "On Earth, W = mg = 60 × 9.8 = 588 N.",
            "On the Moon, W = mg = 60 × 1.63 = 97.8 N.",
            "The mass remains 60 kg in both places.",
          ],
          answer: "Weight 588 N on Earth and 97.8 N on the Moon; mass remains 60 kg",
        },
        quick: [
          quick("The SI unit of weight is the", "newton", ["kilogram", "joule", "pascal"], "Weight is a force.", "Weight is the gravitational force on a body, so it is measured in newtons."),
          quick("An object of mass 60 kg is taken to the Moon. Its mass there is", "60 kg", ["10 kg", "360 kg", "zero"], "Mass is the amount of matter.", "Mass does not depend on g, so it remains 60 kg."),
          quick("The value of g on the Earth's surface is approximately", "9.8 m/s²", ["1.63 m/s²", "6.67 × 10⁻¹¹ m/s²", "98 m/s²"], "It is the acceleration of a freely falling body.", "The standard value used in Class 9 numericals is 9.8 m/s²."),
          quick("A body is dropped from rest. Its initial velocity is", "zero", ["9.8 m/s", "equal to its weight", "equal to g"], "The word dropped means no initial push.", "A dropped body starts from rest, so u = 0."),
          quick("The weight of a 10 kg body on Earth is", "98 N", ["10 N", "9.8 N", "980 N"], "Use W = mg with g = 9.8 m/s².", "W = 10 × 9.8 = 98 N."),
        ],
      },
      {
        id: "9-gravitation-pressure",
        title: "Thrust, pressure and buoyancy",
        outcome: "Calculate pressure and upthrust, and decide whether a body will float or sink.",
        why: "Fluid questions combine a formula with a physical reason, and the float-sink rule is a frequent application.",
        minutes: 13,
        misconceptions: [
          ["Pressure depends only on the force.", "Pressure also depends on the area over which the force acts."],
          ["Heavy objects always sink.", "Average density decides floating; a heavy steel ship floats because it is hollow."],
        ],
        worked: {
          problem: "A block weighs 50 N. It is first placed on a face of area 0.25 m² and then on a face of area 0.05 m². Find the pressure in each case.",
          steps: [
            "Pressure P = F/A; the force is the weight, 50 N.",
            "On the larger face, P = 50/0.25 = 200 Pa.",
            "On the smaller face, P = 50/0.05 = 1000 Pa.",
            "The smaller area produces five times the pressure.",
          ],
          answer: "200 Pa on the larger face and 1000 Pa on the smaller face",
        },
        quick: [
          quick("The SI unit of pressure is the", "pascal", ["newton", "joule", "kilogram"], "One pascal is one newton per square metre.", "Pressure is force divided by area, so its unit is N/m², called the pascal."),
          quick("For the same force, a smaller area produces", "greater pressure", ["less pressure", "the same pressure", "zero pressure"], "Pressure is inversely proportional to area.", "P = F/A, so reducing A increases P."),
          quick("The upthrust on a body immersed in a fluid is equal to the", "weight of the fluid displaced", ["weight of the body", "volume of the body", "density of the body"], "This is Archimedes' principle.", "The buoyant force equals the weight of the fluid pushed aside by the body."),
          quick("A body will float in a liquid if its average density is", "less than that of the liquid", ["greater than that of the liquid", "equal to its weight", "zero"], "Compare the body's density with the liquid's density.", "A lower average density gives an upthrust greater than the body's weight, so it floats."),
          quick("A body weighs 20 N in air and 15 N in water. The upthrust is", "5 N", ["35 N", "20 N", "15 N"], "The apparent loss in weight equals the upthrust.", "Upthrust = weight in air − weight in water = 20 − 15 = 5 N."),
        ],
      },
    ],
  },
  {
    id: "9-work-energy",
    no: 10,
    title: "Work and Energy",
    subject: "physics",
    blurb: "Work done by a force, kinetic and potential energy, conservation and power.",
    weightage: 9,
    study: {
      overview: [
        "Work is done when a force produces displacement in its own direction. That single definition connects force, motion and energy, and it explains why carrying a load horizontally does no work against gravity.",
        "Energy is the capacity to do work. Kinetic and potential energy can change into each other, and in the absence of friction their sum stays constant. Power then measures how quickly work is done.",
      ],
      keyIdeas: [
        "Work = force × displacement × cos θ, where θ is the angle between the force and the displacement.",
        "Work is positive when the force has a component along the displacement and negative when it opposes the displacement.",
        "The SI unit of work and energy is the joule; 1 J = 1 N m.",
        "Kinetic energy is ½mv² and potential energy near the Earth is mgh.",
        "Mechanical energy is conserved when only conservative forces act; friction converts some energy into heat.",
        "Power is the rate of doing work, P = W/t, and its unit is the watt.",
        "The commercial unit of electrical energy is the kilowatt-hour: 1 kWh = 3.6 × 10⁶ J.",
      ],
      formulas: [
        { name: "Work", formula: "W = Fs cos θ", note: "θ is the angle between force and displacement." },
        { name: "Work at 90°", formula: "W = 0", note: "A force perpendicular to displacement does no work." },
        { name: "Kinetic energy", formula: "KE = ½mv²" },
        { name: "Potential energy", formula: "PE = mgh", note: "h is measured from a chosen reference level." },
        { name: "Conservation of energy", formula: "KE₁ + PE₁ = KE₂ + PE₂", note: "Only when friction is negligible." },
        { name: "Power", formula: "P = W / t" },
        { name: "Power and speed", formula: "P = Fv", note: "For a force acting along the velocity." },
        { name: "Kilowatt-hour", formula: "1 kWh = 3.6 × 10⁶ J" },
      ],
      branches: [
        { title: "Work", leaves: ["Force and displacement", "Positive work", "Negative work", "Zero work"] },
        { title: "Energy forms", leaves: ["Kinetic energy", "Potential energy", "Chemical energy", "Electrical energy"] },
        { title: "Conservation", leaves: ["Pendulum", "Free fall", "Friction losses", "Energy chains"] },
        { title: "Power", leaves: ["Watt", "P = W/t", "P = Fv", "kWh"] },
      ],
      examTips: [
        "Check that the force and displacement are parallel before using W = Fs; otherwise include cos θ.",
        "Use g = 9.8 m/s² and keep energy in joules; convert mass to kg and height to m first.",
        "For power bills, convert watts to kilowatts and time to hours before multiplying to get kWh.",
      ],
      shortNotes: [
        {
          heading: "When is work zero?",
          points: [
            "No displacement, however large the force.",
            "Displacement perpendicular to the force, as when a coolie carries a load horizontally.",
            "A centripetal force in uniform circular motion does no work because it is always perpendicular to velocity.",
          ],
        },
        {
          heading: "Energy conversions",
          points: [
            "Falling body: potential energy → kinetic energy.",
            "Pendulum: PE ↔ KE twice in every oscillation.",
            "With friction, some mechanical energy becomes heat and sound.",
          ],
        },
        {
          heading: "Power checklist",
          points: [
            "Power tells you how fast work is done, not how much work is done.",
            "1 W = 1 J/s; 1 kW = 1000 W.",
            "Electrical energy in kWh = power in kW × time in hours.",
          ],
        },
      ],
      diagrams: [
        {
          name: "force-body",
          caption: "Applied force, friction, weight and normal reaction on a block",
          note: "Only the component of the applied force along the displacement does work; friction does negative work.",
        },
      ],
    },
    concepts: [
      {
        id: "9-work-work",
        title: "Work done by a force",
        outcome: "Calculate work and decide whether it is positive, negative or zero.",
        why: "The sign of work controls whether energy is added to or removed from a body, and it is a common one-mark trap.",
        minutes: 12,
        misconceptions: [
          ["Work is done whenever a force acts.", "Work needs displacement in the direction of the force; a force alone does not guarantee work."],
          ["Carrying a load horizontally does work against gravity.", "The carrying force is upward while the displacement is horizontal, so the work against gravity is zero."],
        ],
        worked: {
          problem: "A force of 25 N moves a box 8 m along a floor. Friction is 10 N. Find the work done by the applied force, by friction and the net work.",
          steps: [
            "Work by the applied force = 25 × 8 = 200 J.",
            "Friction opposes the displacement, so its work is −10 × 8 = −80 J.",
            "The net force is 25 − 10 = 15 N, so the net work is 15 × 8 = 120 J.",
            "Check: 200 − 80 = 120 J.",
          ],
          answer: "Applied force 200 J, friction −80 J, net work 120 J",
        },
        quick: [
          quick("The SI unit of work is the", "joule", ["newton", "watt", "pascal"], "It is the unit of energy as well.", "Work is force times displacement, so 1 J = 1 N m."),
          quick("A force acts perpendicular to the displacement. The work done is", "zero", ["maximum", "negative", "equal to the force"], "Only the component along the displacement does work.", "cos 90° = 0, so W = Fs cos 90° = 0."),
          quick("One joule is equal to", "1 N m", ["1 N/m", "1 kg m/s", "1 W s²"], "Work is force multiplied by displacement.", "A force of 1 N moving a body through 1 m in its direction does 1 J of work."),
          quick("A coolie carries a load horizontally at constant speed. The work done by him against gravity is", "zero", ["equal to the weight", "maximum", "negative"], "The vertical force is perpendicular to the horizontal displacement.", "There is no displacement in the direction of the vertical supporting force, so no work is done against gravity."),
          quick("A force of 10 N moves a body 5 m in its own direction. The work done is", "50 J", ["2 J", "15 J", "0.5 J"], "Use W = Fs.", "W = 10 × 5 = 50 J."),
        ],
      },
      {
        id: "9-work-energy",
        title: "Kinetic energy, potential energy and conservation",
        outcome: "Calculate kinetic and potential energy and apply conservation of mechanical energy.",
        why: "Energy conservation converts a difficult force problem into a simple before-and-after comparison.",
        minutes: 14,
        misconceptions: [
          ["A heavier body always has more kinetic energy.", "Kinetic energy also depends on speed; a light fast body can have more KE than a heavy slow one."],
          ["Potential energy has an absolute value.", "Potential energy is measured relative to a chosen reference level; only changes matter."],
        ],
        worked: {
          problem: "A ball of mass 2 kg is dropped from a height of 20 m. Find its speed just before it hits the ground and its kinetic energy there. (g = 9.8 m/s².)",
          steps: [
            "Potential energy at the top = mgh = 2 × 9.8 × 20 = 392 J.",
            "This converts completely to kinetic energy at the ground: ½mv² = 392 J.",
            "v² = 2 × 392 / 2 = 392, so v = √392 ≈ 19.8 m/s.",
            "The kinetic energy at the ground is 392 J.",
          ],
          answer: "Speed ≈ 19.8 m/s; kinetic energy 392 J",
        },
        quick: [
          quick("The kinetic energy of a body is given by", "½mv²", ["mgh", "mv", "F/t"], "It depends on mass and the square of speed.", "The standard expression for kinetic energy is KE = ½mv²."),
          quick("If the speed of a body is doubled, its kinetic energy becomes", "four times", ["twice", "half", "unchanged"], "Kinetic energy depends on v².", "Doubling v multiplies v² by 4, so the kinetic energy becomes four times."),
          quick("The potential energy of a body at height h is", "mgh", ["½mv²", "mg/h", "mv²/2h"], "It is the work done against gravity in lifting the body.", "Lifting a mass m through height h requires work mgh, which is stored as potential energy."),
          quick("At the highest point of a vertical throw, the body has", "minimum kinetic energy and maximum potential energy", ["maximum kinetic energy and minimum potential energy", "equal kinetic and potential energy", "zero total energy"], "The body stops momentarily at the top.", "At the top the speed is zero, so KE is zero and all the energy is potential."),
          quick("A 1 kg body moves at 10 m/s. Its kinetic energy is", "50 J", ["10 J", "100 J", "5 J"], "Use KE = ½mv².", "KE = ½ × 1 × 10² = 50 J."),
        ],
      },
      {
        id: "9-work-power",
        title: "Power and the commercial unit of energy",
        outcome: "Calculate power, compare machines and convert between joules and kilowatt-hours.",
        why: "Power questions connect mechanics to electricity bills and to the practical meaning of a watt.",
        minutes: 11,
        misconceptions: [
          ["Power and energy are the same.", "Power is the rate of using energy; the same energy can be delivered slowly or quickly."],
          ["The kilowatt-hour is a unit of power.", "It is a unit of energy, equal to 3.6 × 10⁶ J."],
        ],
        worked: {
          problem: "A pump lifts 200 kg of water through a height of 10 m in 20 s. Find its power. (g = 9.8 m/s².)",
          steps: [
            "Work done against gravity = mgh = 200 × 9.8 × 10 = 19,600 J.",
            "Power = work / time = 19,600 / 20.",
            "P = 980 W.",
          ],
          answer: "980 W",
        },
        quick: [
          quick("The SI unit of power is the", "watt", ["joule", "newton", "pascal"], "It measures energy per unit time.", "One watt is one joule per second."),
          quick("One watt is equal to", "1 J/s", ["1 J s", "1 N/s", "1 kg/s"], "Power is work divided by time.", "A power of 1 W means 1 J of work is done each second."),
          quick("One kilowatt-hour is equal to", "3.6 × 10⁶ J", ["1000 J", "3600 J", "3.6 × 10³ J"], "Convert 1 kW to W and 1 h to s.", "1000 W × 3600 s = 3.6 × 10⁶ J."),
          quick("Two motors do the same amount of work, but motor A takes less time. Motor A has", "greater power", ["less power", "the same power", "zero power"], "Power is work divided by time.", "For the same work, a shorter time gives a larger power."),
          quick("A 500 W appliance runs for 2 hours. The energy used is", "1 kWh", ["0.5 kWh", "2 kWh", "1000 kWh"], "Convert watts to kilowatts first.", "500 W = 0.5 kW, so energy = 0.5 × 2 = 1 kWh."),
        ],
      },
    ],
  },
  {
    id: "9-sound",
    no: 11,
    title: "Sound",
    subject: "physics",
    blurb: "Vibrations, wave characteristics, speed, echo and the uses of ultrasound.",
    weightage: 8,
    study: {
      overview: [
        "Sound is a mechanical wave produced by a vibrating body. It travels as compressions and rarefactions through a material medium, so it cannot cross a vacuum.",
        "The chapter links the wave equation v = fλ to pitch, loudness and speed, then applies reflection to echoes, sonar and ultrasound. Echo numericals are really round-trip distance problems.",
      ],
      keyIdeas: [
        "Sound is produced by vibration and needs a material medium for propagation.",
        "In air, sound travels as a longitudinal wave of compressions and rarefactions.",
        "Frequency decides pitch; amplitude decides loudness.",
        "The speed of sound depends on the medium and its temperature, not on the frequency of the wave.",
        "For any wave, speed = frequency × wavelength, and the time period is the reciprocal of frequency.",
        "An echo is the reflection of sound; the sound travels to the reflector and back, so 2d = vt.",
        "Humans hear frequencies from about 20 Hz to 20 kHz; ultrasound lies above 20 kHz.",
      ],
      formulas: [
        { name: "Wave equation", formula: "v = fλ" },
        { name: "Time period", formula: "T = 1/f" },
        { name: "Frequency from period", formula: "f = 1/T" },
        { name: "Speed from distance and time", formula: "v = d/t" },
        { name: "Echo distance", formula: "2d = vt", note: "The sound covers the distance to the reflector and back." },
        { name: "Audible range", formula: "20 Hz to 20,000 Hz" },
        { name: "Speed of sound in air", formula: "344 m/s", note: "Use this value unless the question gives another." },
      ],
      branches: [
        { title: "Production and propagation", leaves: ["Vibration", "Medium", "Compression", "Rarefaction"] },
        { title: "Characteristics", leaves: ["Frequency", "Amplitude", "Pitch", "Loudness"] },
        { title: "Speed and wavelength", leaves: ["v = fλ", "Time period", "Medium", "Temperature"] },
        { title: "Reflection and uses", leaves: ["Echo", "Reverberation", "Ultrasound", "Sonar"] },
      ],
      examTips: [
        "For an echo, double the distance before dividing by speed, or double the time before dividing by two; do not forget the return journey.",
        "Keep frequency in hertz and wavelength in metres so that the speed comes out in m/s.",
        "Do not say that loudness depends on frequency; loudness depends on amplitude, while pitch depends on frequency.",
      ],
      shortNotes: [
        {
          heading: "Wave vocabulary",
          points: [
            "Compression: a region of high pressure and high particle density.",
            "Rarefaction: a region of low pressure and low particle density.",
            "Wavelength: the distance between two successive compressions or two successive rarefactions.",
          ],
        },
        {
          heading: "Hearing limits",
          points: [
            "Audible range for a healthy young human: 20 Hz to 20,000 Hz.",
            "Below 20 Hz: infrasound; above 20 kHz: ultrasound.",
            "Bats, dolphins and some insects use ultrasound for navigation or hunting.",
          ],
        },
        {
          heading: "Echo checklist",
          points: [
            "The reflector must be far enough away for the echo to arrive after the original sound.",
            "At 344 m/s, a distinct echo needs a minimum one-way distance of about 17.2 m.",
            "Sonar measures depth using the time for an ultrasound pulse to go down and return.",
          ],
        },
      ],
      diagrams: [
        {
          name: "sound-wave",
          caption: "A sound wave: compressions, rarefactions and wavelength",
          note: "Mark one full wavelength between two consecutive compressions or two consecutive rarefactions.",
        },
        {
          name: "ear",
          caption: "The human ear: pinna, ear canal, eardrum and inner ear",
          note: "Trace the path of the vibration and note where it is converted into a nerve signal.",
        },
      ],
    },
    concepts: [
      {
        id: "9-sound-production",
        title: "Production and propagation of sound",
        outcome: "Explain how sound is produced and why it needs a material medium.",
        why: "The particle picture of compressions and rarefactions underpins echo, ultrasound and every wave calculation.",
        minutes: 11,
        misconceptions: [
          ["Sound can travel through a vacuum.", "Sound needs particles to carry compressions; a vacuum has none."],
          ["Sound is a transverse wave in air.", "In air, sound is longitudinal: the particles vibrate along the direction of travel."],
        ],
        worked: {
          problem: "A bell is ringing inside a glass jar. As the air is pumped out, the sound becomes fainter and finally disappears. Explain.",
          steps: [
            "The ringing bell vibrates and pushes the surrounding air, creating compressions and rarefactions.",
            "Air particles carry these pressure changes to the walls of the jar.",
            "When the air is removed, there are no particles to carry the wave, so no sound reaches the listener.",
          ],
          answer: "Sound needs a material medium; in a vacuum there are no particles to propagate the wave.",
        },
        quick: [
          quick("Sound is produced by a", "vibrating body", ["stationary body", "body at constant temperature", "body with large mass only"], "A tuning fork hums when its prongs move to and fro.", "Vibration of the source disturbs the medium and creates a sound wave."),
          quick("Sound cannot travel through", "a vacuum", ["steel", "water", "air"], "It needs particles that can be compressed.", "A vacuum has no particles, so there is no medium to carry the wave."),
          quick("In air, a sound wave is", "longitudinal", ["transverse", "electromagnetic", "stationary"], "The particles vibrate along the direction of propagation.", "Air particles move back and forth along the line in which the sound travels, so the wave is longitudinal."),
          quick("A compression in a sound wave is a region of", "high pressure and high density", ["low pressure and low density", "zero pressure", "constant pressure"], "Particles crowd together there.", "Compressions form where particles are pushed closer, raising pressure and density."),
          quick("Sound travels fastest in", "steel", ["air", "water", "vacuum"], "Elasticity and close packing help the wave pass quickly.", "Solids are generally more elastic than liquids and gases, so sound travels fastest in steel among these choices."),
        ],
      },
      {
        id: "9-sound-characteristics",
        title: "Frequency, amplitude, speed and wavelength",
        outcome: "Use v = fλ and relate frequency and amplitude to pitch and loudness.",
        why: "The wave equation is the main numerical tool of the chapter and connects directly to hearing limits.",
        minutes: 13,
        misconceptions: [
          ["A louder sound has a higher pitch.", "Loudness depends on amplitude; pitch depends on frequency."],
          ["Changing the frequency changes the speed in the same medium.", "In a given medium at a given temperature, speed is fixed; frequency and wavelength adjust inversely."],
        ],
        worked: {
          problem: "A sound wave has a frequency of 500 Hz and a wavelength of 0.688 m. Find its speed.",
          steps: [
            "Use v = fλ.",
            "v = 500 × 0.688.",
            "v = 344 m/s.",
          ],
          answer: "344 m/s",
        },
        quick: [
          quick("The pitch of a sound depends on its", "frequency", ["amplitude", "speed", "wavelength only"], "A high-pitched sound has more vibrations per second.", "Pitch rises with frequency; amplitude controls loudness."),
          quick("The loudness of a sound depends on its", "amplitude", ["frequency", "wavelength", "speed"], "A larger vibration carries more energy.", "A larger amplitude means a larger pressure variation and a louder sound."),
          quick("The audible range of frequencies for a normal human ear is", "20 Hz to 20,000 Hz", ["2 Hz to 200 Hz", "20 Hz to 2000 Hz", "20,000 Hz to 200,000 Hz"], "It spans three orders of magnitude.", "Humans typically hear from about 20 Hz to 20 kHz."),
          quick("A tuning fork has a frequency of 50 Hz. Its time period is", "0.02 s", ["0.5 s", "50 s", "0.05 s"], "Use T = 1/f.", "T = 1/50 = 0.02 s."),
          quick("A wave has frequency 170 Hz and wavelength 2 m. Its speed is", "340 m/s", ["85 m/s", "172 m/s", "680 m/s"], "Use v = fλ.", "v = 170 × 2 = 340 m/s."),
        ],
      },
      {
        id: "9-sound-echo",
        title: "Reflection, echo and ultrasound",
        outcome: "Calculate echo distances and times and describe practical uses of ultrasound.",
        why: "Echo and sonar questions are the standard application of sound reflection, and the round trip is the usual source of error.",
        minutes: 12,
        misconceptions: [
          ["The echo time is the time for a one-way trip.", "The sound travels to the reflector and back, so the distance is halved only after using the full time."],
          ["Ultrasound is audible to humans.", "Ultrasound frequencies are above 20 kHz, beyond the human hearing range."],
        ],
        worked: {
          problem: "A person claps and hears the echo from a wall after 0.8 s. If the speed of sound is 344 m/s, find the distance to the wall.",
          steps: [
            "The sound travels to the wall and back, so total distance = 2d.",
            "2d = v × t = 344 × 0.8 = 275.2 m.",
            "d = 275.2 / 2 = 137.6 m.",
          ],
          answer: "137.6 m",
        },
        quick: [
          quick("An echo is produced by", "reflection of sound", ["refraction of sound", "absorption of sound", "diffraction of light"], "The sound bounces back from a distant surface.", "A distant hard surface reflects the sound, and the reflected sound reaches the listener as an echo."),
          quick("At 344 m/s, the minimum distance for a distinct echo is about", "17.2 m", ["1.72 m", "34.4 m", "172 m"], "The sound must take at least 0.1 s for the return trip.", "2d = 344 × 0.1 = 34.4 m, so d = 17.2 m."),
          quick("Ultrasound has a frequency", "above 20 kHz", ["below 20 Hz", "between 20 Hz and 20 kHz", "equal to 344 Hz"], "It lies beyond the upper limit of human hearing.", "Frequencies above 20,000 Hz are called ultrasound."),
          quick("Sonar measures the depth of water or the distance to an object by using", "ultrasound", ["infrasound only", "audible sound only", "light waves only"], "It sends a pulse and times its return.", "Sonar sends ultrasound pulses and measures the time they take to return."),
          quick("Bats locate obstacles and prey by", "echolocation", ["photosynthesis", "magnetism", "refraction through water"], "They emit high-frequency sounds and listen for the returning echoes.", "Bats use ultrasound echoes to build a picture of their surroundings."),
        ],
      },
    ],
  },
  {
    id: "9-food-resources",
    no: 12,
    title: "Improvement in Food Resources",
    subject: "biology",
    blurb: "Crop production, plant nutrients, storage and the science of animal husbandry.",
    weightage: 7,
    study: {
      overview: [
        "Food comes from plants and animals, and a growing population needs more of it from the same land. This chapter studies the management practices that raise crop yields without damaging the soil: better seeds, balanced nutrients, careful irrigation and planned cropping patterns.",
        "The second half moves to animal husbandry. Cattle, bees, poultry and fish are managed with the same logic: choose good breeds, provide proper feed and shelter, prevent disease and use the products efficiently.",
      ],
      keyIdeas: [
        "The Green Revolution raised food-grain production by combining high-yielding varieties with irrigation, fertilisers and better management.",
        "Kharif crops are sown with the monsoon and harvested in autumn; rabi crops are sown in winter and harvested in spring.",
        "Plants need macronutrients such as nitrogen, phosphorus and potassium in large amounts, and micronutrients such as iron, boron and zinc in small amounts.",
        "Manure is organic and improves soil texture and water retention; fertilisers are concentrated mineral nutrients.",
        "Irrigation supplies water at the right stage of growth; drip and sprinkler systems reduce wastage.",
        "Mixed cropping, intercropping and crop rotation reduce risk, use land efficiently and help maintain soil fertility.",
        "Weeds, pests and diseases must be controlled by mechanical, biological or chemical methods, and grain must be stored dry and airtight.",
        "Animal husbandry includes cattle for milk and draught work, bee-keeping for honey and pollination, poultry for eggs and meat, and fish culture for protein.",
      ],
      formulas: [
        { name: "Macronutrients", formula: "N, P, K, Ca, Mg, S", note: "Nitrogen, phosphorus and potassium are the main fertiliser nutrients." },
        { name: "Micronutrients", formula: "Fe, Mn, B, Zn, Cu, Mo, Cl" },
        { name: "Manure", formula: "organic matter + nutrients → better soil structure" },
        { name: "Mixed cropping", formula: "two or more crops grown together" },
        { name: "Intercropping", formula: "crops in definite rows" },
        { name: "Crop rotation", formula: "cereal → legume → cereal", note: "Legumes add nitrogen through Rhizobium." },
        { name: "Bee communication", formula: "round dance = nearby food; waggle dance = distant food" },
        { name: "Composite fish culture", formula: "surface + column + bottom feeders in one pond" },
      ],
      branches: [
        { title: "Crop production", leaves: ["Kharif and rabi", "Seed selection", "Soil preparation", "Irrigation"] },
        { title: "Plant nutrition", leaves: ["Macronutrients", "Micronutrients", "Manure", "Fertilisers"] },
        { title: "Cropping and protection", leaves: ["Mixed cropping", "Intercropping", "Crop rotation", "Weed and pest control"] },
        { title: "Animal husbandry", leaves: ["Cattle", "Bee-keeping", "Poultry", "Fish culture"] },
      ],
      examTips: [
        "Distinguish manure from fertiliser by origin, concentration and effect on soil; examiners look for both sides of the comparison.",
        "For cropping-pattern questions, state the pattern, its arrangement and one advantage.",
        "In animal husbandry answers, name the breed or practice and then link it to the product or benefit.",
      ],
      shortNotes: [
        {
          heading: "Crop seasons and practices",
          points: [
            "Kharif: paddy, maize, groundnut, cotton; sown in June-July and harvested in autumn.",
            "Rabi: wheat, gram, mustard, pea; sown in October-December and harvested in spring.",
            "Good seeds are healthy, uniform and free from admixture; transplanting gives paddy a head start.",
          ],
        },
        {
          heading: "Nutrients and protection",
          points: [
            "Nitrogen supports leafy growth; phosphorus supports roots and seeds; potassium supports overall vigour.",
            "Excess fertiliser can pollute water and damage soil; manure adds humus and improves texture.",
            "Store grain at low moisture in clean, airtight containers and control insects, rodents and fungi.",
          ],
        },
        {
          heading: "Animal husbandry terms",
          points: [
            "Milch cattle give milk; draught cattle work in fields.",
            "A bee colony has one queen, many sterile workers and a few drones.",
            "Broilers are raised for meat; layers are raised for eggs; composite fish culture uses species from different feeding zones.",
          ],
        },
      ],
      diagrams: [
        {
          name: "flower",
          caption: "Flower structure: anther, stigma and ovary",
          note: "Label the anther, stigma and ovary, and mark where pollen lands during pollination.",
        },
        {
          name: "food-chain",
          caption: "A crop-field food chain: grass, grasshopper, frog, snake and eagle",
          note: "Trace the direction of energy flow from the producer to the top consumer.",
        },
      ],
    },
    concepts: [
      {
        id: "9-food-crops",
        title: "Crop seasons and production practices",
        outcome: "Classify crops by season and describe the main steps in crop production.",
        why: "Seasonal classification and production practices are the vocabulary base for every later question on food resources.",
        minutes: 12,
        misconceptions: [
          ["All crops grow in the same season.", "Crops are adapted to different temperature, day length and water conditions, so they are grouped into kharif and rabi seasons."],
          ["More irrigation always gives a better yield.", "Excess water can waterlog the soil, reduce oxygen for roots and lower the yield."],
        ],
        worked: {
          problem: "A farmer has a field that receives heavy monsoon rain and another that is irrigated in winter. Suggest one suitable crop for each field and give a reason.",
          steps: [
            "The field with heavy monsoon rain suits a kharif crop such as paddy, which needs abundant water.",
            "The winter-irrigated field suits a rabi crop such as wheat, which grows in cool weather with controlled irrigation.",
            "Matching the crop to the season and water supply reduces risk and improves yield.",
          ],
          answer: "Paddy for the monsoon field and wheat for the winter-irrigated field.",
        },
        quick: [
          quick("Which of the following is a rabi crop?", "Wheat", ["Paddy", "Maize", "Groundnut"], "It is sown in winter and harvested in spring.", "Wheat is a rabi crop; paddy, maize and groundnut are typically kharif crops."),
          quick("Which of the following is a kharif crop?", "Paddy", ["Wheat", "Mustard", "Gram"], "It is sown with the onset of the monsoon.", "Paddy needs plenty of water and is grown in the kharif season."),
          quick("Drip irrigation is mainly used to", "save water in dry regions", ["flood the entire field", "increase evaporation", "grow aquatic plants"], "Water is delivered drop by drop near the roots.", "Drip irrigation reduces wastage and is useful where water is scarce."),
          quick("Transplanting is commonly practised for", "paddy", ["wheat", "gram", "mustard"], "Seedlings are raised first and then moved to the field.", "Paddy seedlings are transplanted so that the crop establishes quickly in the main field."),
          quick("Ploughing is done mainly to", "loosen the soil and improve aeration", ["harvest the crop", "store the grain", "kill all soil organisms"], "It turns and breaks the topsoil.", "Ploughing loosens soil, helps roots penetrate and improves air and water movement."),
        ],
      },
      {
        id: "9-food-nutrients",
        title: "Nutrients, cropping patterns and protection",
        outcome: "Choose suitable nutrients and cropping patterns, and explain how grain is protected and stored.",
        why: "This is the chapter's main application area: management decisions must be justified, not merely named.",
        minutes: 14,
        misconceptions: [
          ["Fertilisers are always better than manure.", "Fertilisers are concentrated but do not add humus; manure improves soil texture and water retention."],
          ["Mixed cropping and intercropping are the same.", "Both grow several crops together, but intercropping uses a definite row pattern."],
        ],
        worked: {
          problem: "Why is a legume often included in a crop rotation with a cereal?",
          steps: [
            "Legumes such as gram and pea form a symbiotic association with Rhizobium bacteria in their root nodules.",
            "Rhizobium fixes atmospheric nitrogen into a form the plant can use, and some nitrogen remains in the soil.",
            "The next cereal crop therefore needs less nitrogen fertiliser, and the rotation also interrupts pest cycles.",
          ],
          answer: "Legumes add nitrogen to the soil and improve the yield of the following cereal.",
        },
        quick: [
          quick("Which of the following is a macronutrient for plants?", "Nitrogen", ["Iron", "Boron", "Zinc"], "Plants need it in relatively large amounts.", "Nitrogen is a macronutrient, along with phosphorus, potassium, calcium, magnesium and sulphur."),
          quick("Manure is preferred over fertiliser when the aim is to", "improve soil texture and humus", ["supply only nitrogen", "act instantly", "reduce soil organisms"], "Manure is organic and bulky.", "Manure adds organic matter, improves water retention and supports soil life."),
          quick("Intercropping is characterised by", "a definite row pattern of different crops", ["growing only one crop", "growing crops without any pattern", "growing crops in separate fields only"], "The crops are arranged in rows.", "Intercropping uses a definite row arrangement, which makes harvesting and spraying easier."),
          quick("A weed is best defined as", "an unwanted plant in a crop field", ["a leguminous crop", "a soil bacterium", "a type of manure"], "It competes with the crop.", "Weeds compete for light, water and nutrients, so they reduce crop yield."),
          quick("Grain is best stored", "dry and in airtight containers", ["moist and in open bags", "mixed with fresh leaves", "in a warm, humid room"], "Moisture encourages fungi and insects.", "Drying and airtight storage reduce biotic and abiotic losses."),
        ],
      },
      {
        id: "9-food-animals",
        title: "Animal husbandry: cattle, bees, poultry and fish",
        outcome: "Describe the main practices and products of cattle rearing, bee-keeping, poultry and fish culture.",
        why: "Animal husbandry questions are mostly matching and short-answer items, and the vocabulary must be precise.",
        minutes: 13,
        misconceptions: [
          ["All bees in a colony are workers.", "A colony has one queen, a few drones and many sterile workers."],
          ["Fish culture means catching wild fish.", "Fish culture is the managed rearing of fish in ponds, often with several species together."],
        ],
        worked: {
          problem: "Why are bee boxes placed near a flowering crop?",
          steps: [
            "Honeybees collect nectar and pollen from flowers for food.",
            "While moving between flowers, they transfer pollen and improve pollination and fruit set.",
            "The farmer gets honey and wax, and the crop benefits from better pollination.",
          ],
          answer: "The crop provides nectar and pollen, and the bees improve pollination while producing honey.",
        },
        quick: [
          quick("Cattle reared mainly for milk are called", "milch cattle", ["draught cattle", "broilers", "layers"], "The word refers to milk production.", "Milch cattle are dairy animals; draught cattle are used for work."),
          quick("The bee that lays eggs in a colony is the", "queen", ["worker", "drone", "forager"], "There is usually only one in a hive.", "The queen is the only fertile female and lays the eggs."),
          quick("Poultry birds raised for meat are called", "broilers", ["layers", "milch", "draught"], "They are bred to grow quickly.", "Broilers are meat-type birds; layers are kept for eggs."),
          quick("Composite fish culture involves", "different species feeding at different depths", ["only one species in a pond", "only bottom feeders", "only surface feeders"], "The pond's food resources are used at several levels.", "Surface, column and bottom feeders are stocked together so that all food zones are used."),
          quick("Honeybees are economically important mainly because they", "pollinate crops and produce honey", ["fix nitrogen in soil", "kill insect pests", "add humus to the soil"], "They visit flowers for food.", "Bee-keeping gives honey and wax, and bee pollination raises the yield of many crops."),
        ],
      },
    ],
  },
];
