import { quick, type ScienceChapterSpec } from "./science-utils";

/** Class 10 Science: light, the eye, electricity, magnetism and environment. */
export const science10C: ScienceChapterSpec[] = [
  {
    id: "10-light",
    no: 9,
    title: "Light – Reflection and Refraction",
    subject: "physics",
    blurb: "Ray diagrams, mirrors, lenses and the sign conventions that keep optics honest.",
    weightage: 10,
    study: {
      overview: [
        "Light is the bridge between objects and our eyes. This chapter treats light as rays travelling in straight lines, then uses reflection and refraction to explain plane mirrors, spherical mirrors, lenses and a host of everyday optical effects.",
        "Board questions reward a clean ray diagram and a disciplined sign convention. Write down u, v and f with signs before substituting into the mirror or lens formula, and always state whether the image is real or virtual, erect or inverted.",
      ],
      keyIdeas: [
        "The angle of incidence equals the angle of reflection, and the incident ray, reflected ray and normal lie in one plane.",
        "A plane mirror forms a virtual, erect, same-sized image as far behind the mirror as the object is in front.",
        "A concave mirror converges parallel rays; a convex mirror diverges them. Real images are inverted and can be caught on a screen.",
        "Sign convention: distances are measured from the pole or optical centre; distances against the incident light are negative and along it positive. Thus u is negative, a concave mirror has negative f and a convex mirror positive f.",
        "A convex lens has positive focal length and a concave lens negative; the lens formula is 1/v − 1/u = 1/f.",
        "Refractive index n = c/v; a denser medium slows light and bends it towards the normal. Lens power is P = 1/f with f in metres.",
      ],
      formulas: [
        { name: "Mirror formula", formula: "1/v + 1/u = 1/f", note: "Use the Cartesian sign convention; u is negative for a real object." },
        { name: "Mirror magnification", formula: "m = h′/h = −v/u", note: "Negative m means an inverted image; positive m means erect." },
        { name: "Lens formula", formula: "1/v − 1/u = 1/f", note: "Convex f positive, concave f negative; u negative." },
        { name: "Lens magnification", formula: "m = h′/h = v/u" },
        { name: "Refractive index", formula: "n = c/v = sin i / sin r", note: "c = 3 × 10⁸ m/s in vacuum or air." },
        { name: "Relative refractive index", formula: "n₂₁ = v₁/v₂" },
        { name: "Power of a lens", formula: "P = 1/f (f in metres)", note: "Unit: dioptre (D); convex positive, concave negative." },
      ],
      branches: [
        { title: "Reflection", leaves: ["Laws of reflection", "Plane mirror image", "Real and virtual images", "Lateral inversion"] },
        { title: "Spherical mirrors", leaves: ["Concave mirror", "Convex mirror", "Focus and focal length", "Ray rules"] },
        { title: "Refraction", leaves: ["Glass slab", "Snell's law", "Refractive index", "Speed of light in a medium"] },
        { title: "Lenses", leaves: ["Convex lens", "Concave lens", "Lens formula", "Power in dioptres"] },
      ],
      examTips: [
        "Write u, f and v with signs before substitution; a correct formula with wrong signs earns little.",
        "For a nature-of-image answer, state real or virtual, erect or inverted, and magnified or diminished; use m to justify the size.",
        "Convert focal length to metres before calculating power in dioptres.",
      ],
      shortNotes: [
        {
          heading: "Sign convention at a glance",
          points: [
            "Place the pole or optical centre at the origin and measure distances along the principal axis.",
            "Distances measured against the incident light are negative; distances measured along it are positive.",
            "u is negative for a real object; concave mirror f negative, convex mirror f positive; convex lens f positive, concave lens f negative.",
          ],
        },
        {
          heading: "Mirror or lens?",
          points: [
            "Mirror: 1/v + 1/u = 1/f and m = −v/u.",
            "Lens: 1/v − 1/u = 1/f and m = v/u.",
            "A positive m means an erect image; a negative m means an inverted image.",
          ],
        },
        {
          heading: "Ray-diagram checklist",
          points: [
            "A ray parallel to the principal axis passes through the focus after reflection or refraction.",
            "A ray through the focus emerges parallel to the principal axis.",
            "A ray through the centre of curvature of a mirror, or the optical centre of a lens, goes undeviated; mark virtual rays with dashed lines.",
          ],
        },
      ],
      diagrams: [
        {
          name: "ray-mirror",
          caption: "Ray diagram for a concave mirror: parallel ray, focal ray and image",
          note: "Label the pole, principal axis, focus, centre of curvature and the two reflected rays.",
        },
        {
          name: "refraction-slab",
          caption: "Refraction through a rectangular glass slab",
          note: "Mark the incident ray, refracted ray, emergent ray, normals and the lateral displacement.",
        },
      ],
    },
    concepts: [
      {
        id: "10-light-reflection",
        title: "Reflection and plane mirrors",
        outcome: "Apply the laws of reflection and locate the image formed by a plane mirror.",
        why: "Ray diagrams begin with reflection, and lateral inversion and virtual images are common one-mark checks.",
        minutes: 12,
        misconceptions: [
          ["A plane mirror forms a real image.", "The image is virtual, behind the mirror, and cannot be caught on a screen."],
          ["The image is the same size but closer than the object.", "The image is as far behind the mirror as the object is in front, so object and image are equidistant from the mirror."],
        ],
        worked: {
          problem: "A candle is placed 18 cm in front of a plane mirror. Find the distance between the candle and its image, and state two properties of the image.",
          steps: [
            "The image in a plane mirror lies as far behind the mirror as the object is in front.",
            "Image distance behind the mirror = 18 cm.",
            "Distance between object and image = 18 + 18 = 36 cm.",
            "The image is virtual, erect, the same size as the candle and laterally inverted.",
          ],
          answer: "36 cm; the image is virtual, erect, the same size and laterally inverted.",
        },
        quick: [
          quick("A ray of light strikes a plane mirror at an angle of incidence of 35°. What is the angle of reflection?", "35°", ["55°", "70°", "0°"], "Use the law of reflection.", "The angle of reflection equals the angle of incidence, so it is 35°."),
          quick("A pencil stands 12 cm in front of a plane mirror. How far behind the mirror is its image?", "12 cm", ["6 cm", "24 cm", "0 cm"], "A plane mirror image is as far behind the mirror as the object is in front.", "Object distance = image distance = 12 cm behind the mirror."),
          quick("The image formed by a plane mirror is", "virtual and erect", ["real and inverted", "real and erect", "virtual and inverted"], "It cannot be projected on a screen.", "A plane mirror forms a virtual, erect, laterally inverted image of the same size."),
          quick("A ray falls normally on a plane mirror. The angle of reflection is", "0°", ["90°", "45°", "180°"], "The incident ray is along the normal.", "The angle of incidence is 0°, so the angle of reflection is also 0°."),
          quick("Which statement about a plane-mirror image is false?", "It can be caught on a screen.", ["It is erect.", "It is laterally inverted.", "It is as far behind the mirror as the object is in front."], "Decide whether the image is real or virtual first.", "The image is virtual, so it cannot be caught on a screen; the other statements are true."),
        ],
      },
      {
        id: "10-light-mirrors",
        title: "Spherical mirrors and the mirror formula",
        outcome: "Use the mirror formula and magnification with the Cartesian sign convention.",
        why: "Numericals and ray diagrams for concave and convex mirrors carry steady board marks.",
        minutes: 16,
        misconceptions: [
          ["The focal length of a concave mirror is positive.", "With the usual sign convention it is negative because its focus lies in front of the pole, against the incident light."],
          ["A convex mirror can form a real image of a real object.", "It always forms a virtual, erect and diminished image of a real object."],
        ],
        worked: {
          problem: "An object is placed 10 cm in front of a concave mirror of focal length 15 cm. Find the image distance and magnification, and describe the image.",
          steps: [
            "Use 1/v + 1/u = 1/f with u = −10 cm and f = −15 cm.",
            "1/v = 1/f − 1/u = −1/15 + 1/10 = (−2 + 3)/30 = 1/30.",
            "v = +30 cm, so the image is 30 cm behind the mirror.",
            "m = −v/u = −30/(−10) = +3.",
          ],
          answer: "v = +30 cm and m = +3; the image is virtual, erect and three times magnified.",
        },
        quick: [
          quick("For a concave mirror of focal length 10 cm, the focal length in the sign convention is", "−10 cm", ["+10 cm", "−20 cm", "+20 cm"], "A concave mirror focus lies in front of the pole.", "Distances against the incident light are negative, so f = −10 cm."),
          quick("An object is at the centre of curvature of a concave mirror. The image is", "at the centre of curvature, real and inverted", ["at the focus, virtual and erect", "at infinity, real and inverted", "behind the mirror, virtual and erect"], "The object is at 2f; use the mirror formula with u = −2f.", "For u = −2f, v = −2f and m = −1; the image is real, inverted and the same size at C."),
          quick("A convex mirror always forms an image that is", "virtual, erect and diminished", ["real, inverted and magnified", "virtual, inverted and enlarged", "real, erect and the same size"], "Its focus is behind the mirror and its rays diverge.", "A convex mirror gives a virtual, erect, diminished image for every real object."),
          quick("The mirror formula is", "1/v + 1/u = 1/f", ["1/v − 1/u = 1/f", "1/v + 1/u = 1/f²", "v/u = f"], "It differs from the lens formula by one sign.", "The mirror formula is 1/v + 1/u = 1/f with the Cartesian sign convention."),
          quick("An object is 15 cm from a concave mirror of focal length 10 cm. The image is formed", "30 cm in front of the mirror", ["30 cm behind the mirror", "15 cm behind the mirror", "10 cm in front of the mirror"], "Use u = −15 cm and f = −10 cm.", "1/v = −1/10 + 1/15 = −1/30, so v = −30 cm: 30 cm in front, real and inverted."),
        ],
      },
      {
        id: "10-light-refraction",
        title: "Refraction, lenses and power",
        outcome: "Apply Snell's law, the lens formula and lens power to real optical situations.",
        why: "Refraction explains the bent pencil and the swimming-pool illusion, and it underpins every lens numerical.",
        minutes: 18,
        misconceptions: [
          ["Light always bends towards the normal when it enters a new medium.", "It bends towards the normal only when entering an optically denser medium; it bends away when entering a rarer medium."],
          ["A concave lens can form a real image of a real object.", "A concave lens always forms a virtual, erect and diminished image of a real object."],
        ],
        worked: {
          problem: "An object is placed 30 cm in front of a convex lens of focal length 20 cm. Find the image distance and magnification, and describe the image.",
          steps: [
            "Use 1/v − 1/u = 1/f with u = −30 cm and f = +20 cm.",
            "1/v = 1/f + 1/u = 1/20 − 1/30 = 1/60.",
            "v = +60 cm, so the image is 60 cm on the other side of the lens.",
            "m = v/u = 60/(−30) = −2.",
          ],
          answer: "v = +60 cm and m = −2; the image is real, inverted and twice the size of the object.",
        },
        quick: [
          quick("The refractive index of a medium in which light travels at 2 × 10⁸ m/s is", "1.5", ["2.0", "0.67", "3.0"], "Use n = c/v with c = 3 × 10⁸ m/s.", "n = (3 × 10⁸)/(2 × 10⁸) = 1.5."),
          quick("When light passes from air into glass, it bends", "towards the normal", ["away from the normal", "along the normal", "back into air"], "Glass is optically denser than air.", "Light slows down in glass and bends towards the normal."),
          quick("A convex lens of focal length 10 cm forms an image of an object placed 20 cm away at", "20 cm on the other side", ["10 cm on the other side", "20 cm on the same side", "infinity"], "The object is at 2f.", "With u = −20 cm and f = +10 cm, v = +20 cm: a real, inverted, same-sized image."),
          quick("The power of a concave lens of focal length 25 cm is", "−4 D", ["+4 D", "−0.04 D", "+0.04 D"], "Convert 25 cm to 0.25 m and use P = 1/f.", "P = 1/(−0.25) = −4 D; a concave lens has negative power."),
          quick("A concave lens always forms an image that is", "virtual, erect and diminished", ["real, inverted and magnified", "virtual, inverted and magnified", "real, erect and the same size"], "A concave lens diverges rays.", "Its image is always virtual, erect and diminished for a real object."),
        ],
      },
    ],
  },
  {
    id: "10-human-eye",
    no: 10,
    title: "The Human Eye and the Colourful World",
    subject: "physics",
    blurb: "How the eye focuses, why vision fails, and how prisms and air paint the sky.",
    weightage: 7,
    study: {
      overview: [
        "The eye is a living optical instrument: a cornea and lens focus a real image on the retina, while the iris controls the light entering and the ciliary muscles change the lens curvature. Understanding this system explains accommodation and the common defects of vision.",
        "The second half of the chapter explains colour: a prism separates white light because different colours refract by different amounts, and the atmosphere scatters blue light more strongly than red. These ideas explain rainbows, red sunsets and the twinkling of stars.",
      ],
      keyIdeas: [
        "The cornea does most of the bending of light; the eye lens fine-tunes the focus onto the retina.",
        "Accommodation is the ability of the ciliary muscles to change the curvature, and hence focal length, of the eye lens.",
        "The near point of a normal adult eye is about 25 cm and the far point is infinity.",
        "Myopia is corrected by a concave lens, hypermetropia by a convex lens, and presbyopia by bifocal lenses.",
        "A prism disperses white light into the spectrum because violet is deviated more than red.",
        "Rayleigh scattering is stronger for shorter wavelengths, so the sky looks blue and the setting Sun looks red.",
      ],
      formulas: [
        { name: "Power of a lens", formula: "P = 1/f (f in metres)", note: "Unit: dioptre (D)." },
        { name: "Myopia correction", formula: "f = −(far point), P = −1/d", note: "d is the far point in metres; use a concave lens." },
        { name: "Hypermetropia correction", formula: "1/f = 1/v − 1/u", note: "v = −near point and u = −25 cm; f comes out positive." },
        { name: "Angular dispersion", formula: "δᵥ − δᵣ", note: "Difference between the deviations of violet and red." },
        { name: "Refractive index", formula: "n = c/v" },
        { name: "Least distance of distinct vision", formula: "25 cm for a normal adult eye" },
      ],
      branches: [
        { title: "Eye structure", leaves: ["Cornea", "Iris and pupil", "Eye lens", "Retina and optic nerve"] },
        { title: "Accommodation", leaves: ["Ciliary muscles", "Near point", "Far point", "Pupil reflex"] },
        { title: "Defects of vision", leaves: ["Myopia", "Hypermetropia", "Presbyopia", "Cataract"] },
        { title: "Colourful world", leaves: ["Dispersion", "Spectrum", "Rainbow", "Scattering and atmospheric refraction"] },
      ],
      examTips: [
        "For a defect-correction numerical, draw the defective eye and place the corrective lens in front of it before calculating.",
        "Use the lens formula with a virtual image at the defective near or far point; the sign of v is negative in both myopia and hypermetropia.",
        "In dispersion questions, red deviates least and violet most; in scattering questions, shorter wavelengths scatter more.",
      ],
      shortNotes: [
        {
          heading: "Parts of the eye",
          points: [
            "Cornea: transparent front surface that refracts incoming light.",
            "Iris: controls the pupil size and hence the amount of light entering.",
            "Retina: light-sensitive screen where a real, inverted image forms; the optic nerve carries signals to the brain.",
          ],
        },
        {
          heading: "Defects and corrections",
          points: [
            "Myopia: distant objects blurred; corrected by a concave lens.",
            "Hypermetropia: near objects blurred; corrected by a convex lens.",
            "Presbyopia: age-related loss of accommodation; corrected by bifocal lenses. Cataract is treated by surgery.",
          ],
        },
        {
          heading: "Colour phenomena",
          points: [
            "Dispersion: white light splits into VIBGYOR because each colour has a different refractive index.",
            "Rainbow: refraction, internal reflection and dispersion of sunlight in water droplets.",
            "Blue sky: shorter blue wavelengths are scattered more; red sunset: blue is scattered out over a long path.",
          ],
        },
      ],
      diagrams: [
        {
          name: "human-eye",
          caption: "Section of the human eye",
          note: "Label the cornea, iris, pupil, lens, ciliary muscles, retina and optic nerve.",
        },
        {
          name: "prism-dispersion",
          caption: "Dispersion of white light by a glass prism",
          note: "Show the incident white ray, the violet ray bending most and the red ray bending least.",
        },
      ],
    },
    concepts: [
      {
        id: "10-eye-structure",
        title: "The eye and accommodation",
        outcome: "Describe how the eye focuses light and how the pupil and ciliary muscles adjust.",
        why: "Structure-function questions and the accommodation diagram are regular board items.",
        minutes: 13,
        misconceptions: [
          ["The lens of the eye is fixed.", "The ciliary muscles change its curvature and focal length, which is accommodation."],
          ["The retina forms a virtual image.", "The retina receives a real, inverted image; the brain interprets it as upright."],
        ],
        worked: {
          problem: "Why does the pupil enlarge in dim light?",
          steps: [
            "In dim light, the retina receives too little illumination.",
            "The iris relaxes its circular muscles and contracts its radial muscles.",
            "The pupil opening becomes larger, so more light enters the eye.",
            "Rods in the retina are also more sensitive in low light.",
          ],
          answer: "The pupil enlarges to admit more light, while the more sensitive rods improve vision in dim conditions.",
        },
        quick: [
          quick("The part of the eye that controls the size of the pupil is the", "iris", ["retina", "cornea", "optic nerve"], "It is the coloured muscular ring around the pupil.", "The iris adjusts the pupil diameter and controls the light entering the eye."),
          quick("The image formed on the retina is", "real and inverted", ["virtual and erect", "real and erect", "virtual and inverted"], "The cornea and lens act as a converging system.", "A real, inverted image forms on the retina and is interpreted by the brain."),
          quick("Power of accommodation is the ability of the eye to", "change the focal length of its lens", ["change the size of the retina", "move the eyeball", "change the colour of the iris"], "The ciliary muscles act on the eye lens.", "The ciliary muscles alter the lens curvature, changing its focal length to focus objects at different distances."),
          quick("The near point of a normal adult human eye is about", "25 cm", ["2.5 cm", "1 m", "infinity"], "It is the least distance of distinct vision.", "A normal adult eye can focus clearly down to about 25 cm."),
          quick("The blind spot contains no", "rods or cones", ["blood vessels", "optic nerve fibres", "sclera"], "It is where the optic nerve leaves the eye.", "There are no photoreceptors at the optic disc, so an image there is not seen."),
        ],
      },
      {
        id: "10-eye-defects",
        title: "Defects of vision and their correction",
        outcome: "Identify myopia and hypermetropia and calculate the power of the corrective lens.",
        why: "Defect-correction numericals are among the most predictable application questions in the chapter.",
        minutes: 15,
        misconceptions: [
          ["Myopia is corrected by a convex lens.", "A concave lens diverges the rays so that the image moves back onto the retina."],
          ["Presbyopia is the same as hypermetropia.", "Presbyopia is an age-related loss of accommodation; hypermetropia is a refractive defect present from birth or early life."],
        ],
        worked: {
          problem: "A myopic person can see clearly only up to 80 cm. Find the focal length and power of the corrective lens.",
          steps: [
            "The lens must form the image of a distant object at the person's far point, 80 cm in front of the eye.",
            "For the corrective lens, u = ∞ and v = −0.80 m.",
            "1/f = 1/v − 1/u = −1/0.80 − 0 = −1.25 m⁻¹.",
            "f = −0.80 m and P = 1/f = −1.25 D.",
          ],
          answer: "f = −0.80 m and P = −1.25 D; a concave lens is required.",
        },
        quick: [
          quick("Myopia is corrected by a", "concave lens", ["convex lens", "cylindrical lens", "bifocal lens only"], "The distant image forms in front of the retina.", "A concave lens diverges light so the image moves back onto the retina."),
          quick("Hypermetropia is corrected by a", "convex lens", ["concave lens", "plane mirror", "prism"], "The near image would form behind the retina.", "A convex lens converges light further so the image falls on the retina."),
          quick("A myopic eye has a far point of 50 cm. The power of the corrective lens is", "−2 D", ["+2 D", "−0.5 D", "+0.5 D"], "Use f = −0.50 m.", "P = 1/(−0.50) = −2 D."),
          quick("Presbyopia is caused by", "loss of flexibility of the eye lens with age", ["a shortened eyeball only", "excess vitreous humour", "damage to the optic nerve"], "It usually appears in middle age.", "The lens becomes less flexible and the ciliary muscles weaken, reducing accommodation."),
          quick("Cataract is treated by", "surgical replacement of the lens", ["concave spectacles", "convex spectacles", "eye exercises"], "The lens becomes cloudy, not merely mis-focused.", "Cataract surgery removes the cloudy lens and inserts an intraocular lens."),
        ],
      },
      {
        id: "10-eye-dispersion",
        title: "Dispersion, rainbows and scattering",
        outcome: "Explain dispersion, rainbow formation and the scattering of light.",
        why: "The colourful world is a favourite conceptual zone; the order of colours and Rayleigh scattering are often examined.",
        minutes: 14,
        misconceptions: [
          ["A prism adds colour to white light.", "It separates colours already present by refracting them unequally."],
          ["The sky is blue because it reflects the ocean.", "Air molecules scatter shorter blue wavelengths much more strongly than red."],
        ],
        worked: {
          problem: "A prism deviates red light by 38° and violet light by 42°. Find the angular dispersion.",
          steps: [
            "Angular dispersion is the difference between the deviations of the extreme colours.",
            "Angular dispersion = δᵥ − δᵣ.",
            "= 42° − 38° = 4°.",
          ],
          answer: "4°",
        },
        quick: [
          quick("The splitting of white light into its component colours is called", "dispersion", ["reflection", "scattering", "diffraction"], "A prism produces a spectrum.", "Different colours refract by different amounts, so a prism separates them."),
          quick("Which colour is deviated most by a glass prism?", "Violet", ["Red", "Yellow", "Green"], "The refractive index is greatest for the shortest visible wavelength.", "Violet has the highest refractive index in glass and is deviated most."),
          quick("The sky appears blue mainly because", "air molecules scatter blue light more than red", ["the ocean reflects blue light", "blue light has the longest wavelength", "the atmosphere absorbs red light"], "Shorter wavelengths are scattered more strongly.", "Rayleigh scattering varies as 1/λ⁴, so blue light is scattered much more than red."),
          quick("At sunrise and sunset, the Sun appears reddish because", "blue light is scattered away over a long path", ["the Sun emits only red light", "red light has a shorter wavelength", "the atmosphere absorbs all colours equally"], "Sunlight travels a longer path through the atmosphere.", "Most blue light is scattered out of the line of sight, leaving red and orange."),
          quick("The sequence of colours in a rainbow from the outer to the inner edge is", "red to violet", ["violet to red", "green to red", "yellow to blue"], "The least deviated colour appears on the outside.", "A primary rainbow runs from red on the outside through VIBGYOR to violet inside."),
        ],
      },
    ],
  },
  {
    id: "10-electricity",
    no: 11,
    title: "Electricity",
    subject: "physics",
    blurb: "Charge, Ohm's law, resistor networks and the cost of every unit you consume.",
    weightage: 10,
    study: {
      overview: [
        "Electric current is the flow of charge, driven by a potential difference. This chapter connects the microscopic picture of moving electrons to the measurable quantities of current, voltage and resistance, and then builds circuits from those quantities.",
        "The board paper tests Ohm's law, series and parallel networks, power and the cost of electrical energy. Keep units consistent: convert minutes to seconds, centimetres to metres and watts to kilowatts before substituting.",
      ],
      keyIdeas: [
        "Electric current is the rate of flow of charge: I = Q/t, measured in amperes.",
        "Potential difference is the work done per unit charge: V = W/Q, measured in volts.",
        "Ohm's law, V = IR, holds for a metallic conductor at constant temperature.",
        "Resistance depends on length, area of cross-section, material and temperature: R = ρl/A.",
        "In series, the current is the same and voltages add; in parallel, the voltage is the same and currents add.",
        "Electrical power is the rate of energy transfer: P = VI = I²R = V²/R.",
        "The commercial unit of energy is the kilowatt-hour; 1 kWh = 3.6 × 10⁶ J.",
      ],
      formulas: [
        { name: "Current", formula: "I = Q/t", note: "Q in coulombs, t in seconds, I in amperes." },
        { name: "Potential difference", formula: "V = W/Q", note: "W in joules, Q in coulombs, V in volts." },
        { name: "Ohm's law", formula: "V = IR", note: "Valid at constant temperature for a metallic conductor." },
        { name: "Resistance of a wire", formula: "R = ρl/A", note: "ρ in Ω m, l in m, A in m²." },
        { name: "Series resistance", formula: "Rₛ = R₁ + R₂ + R₃ + …" },
        { name: "Parallel resistance", formula: "1/Rₚ = 1/R₁ + 1/R₂ + 1/R₃ + …" },
        { name: "Electrical power", formula: "P = VI = I²R = V²/R", note: "P in watts when V is in volts and I in amperes." },
        { name: "Electrical energy", formula: "E = Pt", note: "1 kWh = 3.6 × 10⁶ J; kWh = kW × h." },
        { name: "Joule heating", formula: "H = I²Rt" },
      ],
      branches: [
        { title: "Current and charge", leaves: ["Electric charge", "Current", "Ampere", "Direction of current"] },
        { title: "Potential difference", leaves: ["Work and charge", "Volt", "Ohm's law", "Resistance"] },
        { title: "Circuits", leaves: ["Series connection", "Parallel connection", "Equivalent resistance", "Ammeter and voltmeter"] },
        { title: "Power and energy", leaves: ["Electrical power", "Joule heating", "Kilowatt-hour", "Cost of electricity"] },
      ],
      examTips: [
        "Convert minutes to seconds for charge and heating calculations, and centimetres to metres for resistivity.",
        "For parallel resistors, add reciprocals and invert at the end; the equivalent resistance must be smaller than the smallest resistor.",
        "For electricity bills, use kWh = kW × hours, then multiply by the rate per unit.",
      ],
      shortNotes: [
        {
          heading: "Quantities and units",
          points: [
            "Charge Q: coulomb (C); current I: ampere (A); potential difference V: volt (V).",
            "Resistance R: ohm (Ω); resistivity ρ: ohm metre (Ω m).",
            "Power P: watt (W); electrical energy: joule (J) or kilowatt-hour (kWh).",
          ],
        },
        {
          heading: "Series versus parallel",
          points: [
            "Series: same current, voltages add, Rₛ = R₁ + R₂ + …",
            "Parallel: same voltage, currents add, 1/Rₚ = 1/R₁ + 1/R₂ + …",
            "A parallel combination has a smaller resistance than any single branch.",
          ],
        },
        {
          heading: "Power and cost",
          points: [
            "P = VI = I²R = V²/R; choose the form that matches the known quantities.",
            "Energy in kWh = power in kW × time in hours.",
            "Cost = energy in kWh × rate per kWh; a fuse protects a circuit from excessive current.",
          ],
        },
      ],
      diagrams: [
        {
          name: "electric-circuit",
          caption: "A simple circuit with a cell, switch, ammeter, resistor and voltmeter",
          note: "Connect the ammeter in series and the voltmeter in parallel with the resistor.",
        },
        {
          name: "domestic-circuit",
          caption: "Domestic wiring: live, neutral, earth and fuse",
          note: "Label the fuse, the live wire, the neutral wire and the earth connection.",
        },
      ],
    },
    concepts: [
      {
        id: "10-electricity-current",
        title: "Charge, current and Ohm's law",
        outcome: "Relate charge, current, potential difference and resistance.",
        why: "Every circuit numerical starts with these definitions and Ohm's law.",
        minutes: 13,
        misconceptions: [
          ["Current is used up in a resistor.", "Charge is conserved; the current is the same in series, while electrical energy is converted to heat."],
          ["Potential difference and current are the same thing.", "Potential difference is energy per unit charge; current is charge per unit time."],
        ],
        worked: {
          problem: "A current of 0.5 A flows through a conductor for 5 minutes. Calculate the charge that passes.",
          steps: [
            "Convert time to seconds: t = 5 × 60 = 300 s.",
            "Use I = Q/t, so Q = It.",
            "Q = 0.5 × 300 = 150 C.",
          ],
          answer: "150 C",
        },
        quick: [
          quick("Electric current is the rate of flow of", "charge", ["voltage", "resistance", "power"], "Its unit is the ampere.", "Current measures how much charge passes a point per second, I = Q/t."),
          quick("The SI unit of potential difference is the", "volt", ["ampere", "ohm", "watt"], "It is energy per unit charge.", "One volt is one joule per coulomb."),
          quick("A current of 2 A flows for 30 s. The charge that passes is", "60 C", ["15 C", "2 C", "0.07 C"], "Use Q = It.", "Q = 2 × 30 = 60 C."),
          quick("Ohm's law is valid when", "temperature remains constant", ["resistance changes with voltage", "the conductor is a semiconductor", "the current is alternating"], "The law describes a metallic conductor under steady conditions.", "V = IR holds for a metallic conductor at constant temperature."),
          quick("A 12 V supply drives 3 A through a resistor. Its resistance is", "4 Ω", ["36 Ω", "0.25 Ω", "15 Ω"], "Use R = V/I.", "R = 12/3 = 4 Ω."),
        ],
      },
      {
        id: "10-electricity-circuits",
        title: "Series and parallel circuits",
        outcome: "Calculate equivalent resistance and branch currents in series and parallel circuits.",
        why: "Circuit diagrams and equivalent resistance are guaranteed board questions.",
        minutes: 16,
        misconceptions: [
          ["Parallel resistance is the sum of the resistances.", "Reciprocals add, so the equivalent resistance is smaller than each branch."],
          ["Current is the same in every branch of a parallel circuit.", "Current divides between branches; the voltage is the same across each branch."],
        ],
        worked: {
          problem: "A 6 Ω resistor and a 3 Ω resistor are connected in parallel across a 12 V battery. Find the equivalent resistance, the total current and the current in each branch.",
          steps: [
            "1/Rₚ = 1/6 + 1/3 = 1/6 + 2/6 = 3/6 = 1/2, so Rₚ = 2 Ω.",
            "Total current I = V/Rₚ = 12/2 = 6 A.",
            "Current through 6 Ω = 12/6 = 2 A.",
            "Current through 3 Ω = 12/3 = 4 A; the branch currents add to 6 A.",
          ],
          answer: "Rₚ = 2 Ω, total current = 6 A, branch currents = 2 A and 4 A.",
        },
        quick: [
          quick("In a series circuit, the current is", "the same at every point", ["different in each resistor", "zero", "divided in proportion to resistance"], "There is only one path for the charge.", "The same current flows through every component in series."),
          quick("Two 4 Ω resistors in series give an equivalent resistance of", "8 Ω", ["2 Ω", "4 Ω", "16 Ω"], "Series resistances add.", "Rₛ = 4 + 4 = 8 Ω."),
          quick("Two 6 Ω resistors in parallel give an equivalent resistance of", "3 Ω", ["12 Ω", "6 Ω", "1.5 Ω"], "Use reciprocals.", "1/Rₚ = 1/6 + 1/6 = 1/3, so Rₚ = 3 Ω."),
          quick("In a parallel circuit, the potential difference across each branch is", "the same", ["different", "zero", "equal to the total current"], "All branches are connected across the same two nodes.", "The voltage across each parallel branch equals the supply voltage."),
          quick("The equivalent resistance of 6 Ω and 3 Ω in parallel is", "2 Ω", ["9 Ω", "4.5 Ω", "18 Ω"], "The answer must be less than 3 Ω.", "1/Rₚ = 1/6 + 1/3 = 1/2, so Rₚ = 2 Ω."),
        ],
      },
      {
        id: "10-electricity-energy",
        title: "Power, heating and the cost of energy",
        outcome: "Calculate electrical power, heat produced and the cost of electrical energy.",
        why: "Appliance and electricity-bill questions connect physics to daily life and appear every year.",
        minutes: 15,
        misconceptions: [
          ["A 1000 W appliance always uses 1 kWh.", "It uses 1 kWh only if it runs for one hour; energy depends on power and time."],
          ["Power is the same as energy.", "Power is energy per second; energy is power multiplied by time."],
        ],
        worked: {
          problem: "An electric geyser of 1500 W runs for 2 hours. Find the energy consumed in kWh and the cost at ₹6 per kWh.",
          steps: [
            "Convert power to kilowatts: 1500 W = 1.5 kW.",
            "Energy = power × time = 1.5 × 2 = 3 kWh.",
            "Cost = 3 × 6 = ₹18.",
          ],
          answer: "3 kWh; ₹18",
        },
        quick: [
          quick("The commercial unit of electrical energy is the", "kilowatt-hour", ["joule", "watt", "volt"], "Electricity bills use this unit.", "The kilowatt-hour (kWh) is the commercial unit, also called one unit of electricity."),
          quick("One kilowatt-hour equals", "3.6 × 10⁶ J", ["1000 J", "3600 J", "3.6 × 10³ J"], "Convert 1000 W × 3600 s.", "1 kWh = 1000 × 3600 = 3.6 × 10⁶ J."),
          quick("An appliance operating at 220 V draws 0.5 A. Its power is", "110 W", ["440 W", "220 W", "0.5 W"], "Use P = VI.", "P = 220 × 0.5 = 110 W."),
          quick("A 1000 W heater runs for 2 hours. The energy used is", "2 kWh", ["1 kWh", "2000 kWh", "0.5 kWh"], "Convert watts to kilowatts first.", "1 kW × 2 h = 2 kWh."),
          quick("Two 60 W bulbs run for 5 hours. The energy used is", "0.6 kWh", ["0.3 kWh", "6 kWh", "600 kWh"], "Add the powers, then convert to kW.", "Total power = 120 W = 0.12 kW; energy = 0.12 × 5 = 0.6 kWh."),
        ],
      },
    ],
  },
  {
    id: "10-magnetism",
    no: 12,
    title: "Magnetic Effects of Electric Current",
    subject: "physics",
    blurb: "Fields, forces, motors, generators and the transformer equation.",
    weightage: 9,
    study: {
      overview: [
        "A current-carrying wire creates a magnetic field, and a current-carrying conductor placed in a magnetic field experiences a force. These two effects connect electricity and magnetism and drive the electric motor, the generator and the transformer.",
        "The chapter is rich in rules and diagrams. Learn the right-hand thumb rule, Fleming's left-hand rule and Fleming's right-hand rule by their purpose, then support them with the few quantitative relations: F = BIL, the transformer turns ratio and the ideal-transformer power relation.",
      ],
      keyIdeas: [
        "Magnetic field lines run from the north pole to the south pole outside a magnet and never cross one another.",
        "A current-carrying straight wire produces concentric circular field lines; the right-hand thumb rule gives their direction.",
        "A current-carrying solenoid behaves like a bar magnet and produces a strong, uniform field inside.",
        "The force on a current-carrying conductor in a magnetic field is F = BIL, maximum when the conductor is perpendicular to the field.",
        "Fleming's left-hand rule gives the direction of the force on a conductor; Fleming's right-hand rule gives the direction of induced current.",
        "A transformer changes AC voltage using mutual induction; for an ideal transformer, Vs/Vp = Ns/Np and VpIp = VsIs.",
      ],
      formulas: [
        { name: "Force on a conductor", formula: "F = BIL", note: "B in tesla, I in ampere, L in metre perpendicular to B; F in newton." },
        { name: "Magnetic field from force", formula: "B = F/(IL)" },
        { name: "Transformer voltage ratio", formula: "Vs/Vp = Ns/Np" },
        { name: "Ideal transformer power", formula: "VpIp = VsIs" },
        { name: "Transformer efficiency", formula: "η = (VsIs)/(VpIp) × 100%" },
        { name: "AC frequency and period", formula: "T = 1/f" },
        { name: "Electrical power", formula: "P = VI" },
      ],
      branches: [
        { title: "Magnetic field", leaves: ["Field lines", "Bar magnet", "Right-hand thumb rule", "Solenoid and electromagnet"] },
        { title: "Force and motor", leaves: ["F = BIL", "Fleming's left-hand rule", "Electric motor", "Split-ring commutator"] },
        { title: "Induction", leaves: ["Faraday's experiments", "Fleming's right-hand rule", "AC generator", "DC generator"] },
        { title: "Transformer", leaves: ["Mutual induction", "Step-up and step-down", "Turns ratio", "Energy losses"] },
      ],
      examTips: [
        "Use Fleming's left-hand rule for motors and forces, and Fleming's right-hand rule for generators and induced currents.",
        "Identify a transformer as step-up or step-down from the turns ratio before calculating voltages or currents.",
        "In F = BIL, the length must be perpendicular to the field and expressed in metres.",
      ],
      shortNotes: [
        {
          heading: "Field-line facts",
          points: [
            "Field lines are closed curves; outside a magnet they run from north to south.",
            "The closer the lines, the stronger the field; lines never intersect.",
            "A solenoid's field resembles that of a bar magnet, with a uniform field inside.",
          ],
        },
        {
          heading: "Three rules, three jobs",
          points: [
            "Right-hand thumb rule: direction of the magnetic field around a current-carrying wire.",
            "Fleming's left-hand rule: direction of force on a current-carrying conductor.",
            "Fleming's right-hand rule: direction of induced current in a generator.",
          ],
        },
        {
          heading: "Transformer in one line",
          points: [
            "A step-up transformer has more secondary turns and raises voltage; a step-down transformer lowers it.",
            "An ideal transformer conserves power: VpIp = VsIs.",
            "It works only on AC because it needs a changing magnetic flux; it does not change frequency.",
          ],
        },
      ],
      diagrams: [
        {
          name: "magnetic-field",
          caption: "Magnetic field lines around a bar magnet and a current-carrying wire",
          note: "Mark the north and south poles and the direction of the field lines.",
        },
        {
          name: "ac-generator",
          caption: "AC generator: coil, magnets, slip rings and external circuit",
          note: "Label the coil, magnetic poles, slip rings, brushes and the direction of induced current.",
        },
      ],
    },
    concepts: [
      {
        id: "10-magnetism-field",
        title: "Magnetic fields and the solenoid",
        outcome: "Map magnetic fields and explain the field of a current-carrying wire and solenoid.",
        why: "Field-line diagrams and the right-hand thumb rule are common one-mark and diagram questions.",
        minutes: 13,
        misconceptions: [
          ["Magnetic field lines can cross.", "They never cross because the field has only one direction at a point."],
          ["A solenoid has a magnetic field only outside it.", "The field is strong and uniform inside the solenoid and resembles a bar magnet's field outside."],
        ],
        worked: {
          problem: "Why does a current-carrying solenoid behave like a bar magnet?",
          steps: [
            "Each turn of the solenoid produces a circular magnetic field.",
            "The fields of adjacent turns add along the axis, producing a strong uniform field inside.",
            "Outside, the field lines emerge from one end and enter the other, creating north and south poles.",
            "Reversing the current reverses the poles, just as turning a bar magnet end-for-end does.",
          ],
          answer: "The combined field of its turns gives the solenoid a north pole and a south pole, with a strong uniform field inside.",
        },
        quick: [
          quick("Magnetic field lines outside a bar magnet run from", "north to south", ["south to north", "east to west", "west to east"], "The field leaves the north pole.", "By convention, field lines outside a magnet go from the north pole to the south pole."),
          quick("Magnetic field lines", "never cross one another", ["always cross at the poles", "are open curves", "start at the south pole"], "The field direction at a point is unique.", "If lines crossed, the field would have two directions at the same point, which is impossible."),
          quick("The right-hand thumb rule gives the direction of", "the magnetic field around a current-carrying wire", ["the force on a charge", "the induced current", "the current in a solenoid"], "Point the thumb along the current.", "The curled fingers show the direction of the circular magnetic field lines."),
          quick("A long solenoid carrying current behaves like", "a bar magnet", ["a capacitor", "a resistor", "an electromagnet with no poles"], "Its field has north and south ends.", "The solenoid's field is equivalent to that of a bar magnet."),
          quick("Inside a long solenoid, the magnetic field is", "uniform and strong", ["zero", "weak and non-uniform", "always circular"], "The turns add their fields along the axis.", "The field inside is nearly uniform in magnitude and direction."),
        ],
      },
      {
        id: "10-magnetism-force",
        title: "Force on a conductor and the electric motor",
        outcome: "Calculate the force on a current-carrying conductor and explain the electric motor.",
        why: "F = BIL numericals and the motor's commutator are standard board items.",
        minutes: 14,
        misconceptions: [
          ["A current-carrying wire always experiences a force in a magnetic field.", "The force is maximum when the wire is perpendicular to the field and zero when it is parallel."],
          ["An electric motor works on electromagnetic induction.", "A motor works on the magnetic force on a current-carrying conductor; a generator works on induction."],
        ],
        worked: {
          problem: "A straight wire of length 0.2 m carries a current of 4 A at right angles to a magnetic field of 0.5 T. Find the force on the wire.",
          steps: [
            "The wire is perpendicular to the field, so use F = BIL.",
            "F = 0.5 × 4 × 0.2.",
            "F = 0.4 N.",
          ],
          answer: "0.4 N",
        },
        quick: [
          quick("The force on a current-carrying conductor in a magnetic field is given by", "F = BIL", ["F = ma", "V = IR", "P = VI"], "The force depends on field, current and length.", "F = BIL for a conductor perpendicular to the field."),
          quick("The force is maximum when the conductor is", "perpendicular to the magnetic field", ["parallel to the magnetic field", "at 45° to the field", "outside the field"], "Only the perpendicular component of length contributes.", "The force is maximum at 90° and zero when the wire is parallel to the field."),
          quick("Fleming's left-hand rule gives the direction of", "the force on the conductor", ["the induced current", "the magnetic field only", "the current in a circuit"], "It links field, current and motion.", "The forefinger is the field, the middle finger the current and the thumb the force."),
          quick("The split-ring commutator in a motor", "reverses the current every half rotation", ["increases the current", "converts AC to DC", "stops the motor"], "The coil must keep turning in the same sense.", "Reversing the current every half turn keeps the torque in the same direction."),
          quick("A 0.5 T field acts on 2 A in 0.3 m of wire perpendicular to the field. The force is", "0.3 N", ["0.15 N", "3 N", "0.03 N"], "Use F = BIL.", "F = 0.5 × 2 × 0.3 = 0.3 N."),
        ],
      },
      {
        id: "10-magnetism-induction",
        title: "Electromagnetic induction and transformers",
        outcome: "Explain induction, the AC generator and the transformer equation.",
        why: "Transformer numericals and the difference between motor and generator are frequently asked.",
        minutes: 15,
        misconceptions: [
          ["A transformer changes the frequency of AC.", "It changes voltage and current, not frequency."],
          ["A transformer works on DC.", "It needs a changing magnetic flux, so it works only on AC."],
        ],
        worked: {
          problem: "A transformer has 200 turns in the primary and 1200 turns in the secondary. The primary is connected to 240 V. Find the secondary voltage. If the secondary current is 0.1 A, find the primary current of an ideal transformer.",
          steps: [
            "Use Vs/Vp = Ns/Np.",
            "Vs = Vp × Ns/Np = 240 × 1200/200 = 1440 V.",
            "For an ideal transformer, VpIp = VsIs.",
            "240 × Ip = 1440 × 0.1 = 144, so Ip = 0.6 A.",
          ],
          answer: "Vs = 1440 V and Ip = 0.6 A.",
        },
        quick: [
          quick("Electromagnetic induction was discovered by", "Michael Faraday", ["Hans Christian Oersted", "André-Marie Ampère", "Georg Ohm"], "He moved a magnet near a coil.", "Faraday showed that a changing magnetic field induces an emf."),
          quick("An AC generator converts", "mechanical energy into electrical energy", ["electrical energy into mechanical energy", "chemical energy into electrical energy", "heat into light"], "The coil is rotated in a magnetic field.", "Rotation changes the flux through the coil and induces an emf."),
          quick("A transformer works on the principle of", "mutual induction", ["self-induction", "electrostatic induction", "resistance heating"], "A changing current in one coil induces an emf in the other.", "The changing flux in the primary links the secondary coil by mutual induction."),
          quick("A step-up transformer has", "more turns in the secondary than the primary", ["fewer turns in the secondary than the primary", "equal turns in both coils", "no secondary coil"], "It raises the voltage.", "Ns > Np gives Vs > Vp."),
          quick("A transformer has 100 primary turns and 200 secondary turns. If the input is 220 V, the output is", "440 V", ["110 V", "220 V", "4400 V"], "Use Vs/Vp = Ns/Np.", "Vs = 220 × 200/100 = 440 V."),
        ],
      },
    ],
  },
  {
    id: "10-environment",
    no: 13,
    title: "Our Environment",
    subject: "biology",
    blurb: "Ecosystems, energy flow, biomagnification, the ozone layer and smarter waste.",
    weightage: 7,
    study: {
      overview: [
        "Our environment is a network of living organisms interacting with one another and with the non-living surroundings. Food chains and webs trace the transfer of matter and energy, while the 10% law explains why large top predators are rare and why food chains are short.",
        "The chapter also connects ecology to action. Biomagnification shows how a pollutant can become more concentrated at each trophic level, ozone depletion shows how a useful atmospheric shield can be damaged, and waste management shows how segregation, composting and recycling reduce harm.",
      ],
      keyIdeas: [
        "An ecosystem includes all living organisms in an area together with the abiotic components such as sunlight, water, air and soil.",
        "Producers make their own food; consumers feed on other organisms; decomposers break down dead matter and recycle nutrients.",
        "A food chain shows a single path of energy transfer; a food web shows the interconnected chains in an ecosystem.",
        "Energy flow is unidirectional and only about 10% passes to the next trophic level; most is lost as heat.",
        "Biomagnification is the increasing concentration of a non-biodegradable pollutant at higher trophic levels.",
        "The ozone layer in the stratosphere absorbs ultraviolet radiation; CFCs destroy ozone and are controlled by the Montreal Protocol.",
        "Waste management follows reduce, reuse, recycle, with segregation at source and safe disposal of hazardous waste.",
      ],
      formulas: [
        { name: "10% law", formula: "Eₙ₊₁ = 0.10 × Eₙ", note: "Only about one-tenth of the energy passes to the next trophic level." },
        { name: "Energy at trophic level n", formula: "Eₙ = E₁ × (0.1)ⁿ⁻¹" },
        { name: "Photosynthesis", formula: "6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂", note: "Producers convert light energy into chemical energy." },
        { name: "Ozone formation", formula: "O₂ + UV → 2O; O + O₂ → O₃" },
        { name: "Ozone depletion", formula: "Cl + O₃ → ClO + O₂", note: "Chlorine atoms from CFCs catalyse ozone destruction." },
        { name: "Biomagnification", formula: "pollutant concentration rises with trophic level", note: "The pollutant is stored in fat and not excreted." },
      ],
      branches: [
        { title: "Ecosystem", leaves: ["Biotic components", "Abiotic components", "Producers", "Consumers and decomposers"] },
        { title: "Food relationships", leaves: ["Food chain", "Food web", "Trophic levels", "Energy pyramid"] },
        { title: "Energy and pollution", leaves: ["10% law", "Heat loss", "Biomagnification", "Ozone depletion"] },
        { title: "Waste management", leaves: ["Biodegradable waste", "Non-biodegradable waste", "Segregation", "Reduce, reuse, recycle"] },
      ],
      examTips: [
        "In a food-chain diagram, draw arrows in the direction of energy flow, from the organism eaten to the eater.",
        "For 10% law questions, start with the producer energy and divide by 10 for each step; do not subtract 10%.",
        "Distinguish biodegradable from non-biodegradable waste with a concrete example in every answer.",
      ],
      shortNotes: [
        {
          heading: "Ecosystem roles",
          points: [
            "Producers: green plants and phytoplankton that photosynthesise.",
            "Consumers: herbivores (primary), carnivores (secondary or tertiary) and omnivores.",
            "Decomposers: bacteria and fungi that break down dead matter and return nutrients to the soil.",
          ],
        },
        {
          heading: "Energy flow",
          points: [
            "Energy enters an ecosystem as sunlight and leaves mainly as heat.",
            "Only about 10% of the energy at one trophic level reaches the next.",
            "This is why food chains rarely have more than four or five trophic levels.",
          ],
        },
        {
          heading: "Ozone and waste",
          points: [
            "Ozone in the stratosphere absorbs harmful UV radiation.",
            "CFCs release chlorine atoms that destroy ozone; the Montreal Protocol phases them out.",
            "Segregate waste at source, compost biodegradable waste and recycle non-biodegradable materials safely.",
          ],
        },
      ],
      diagrams: [
        {
          name: "food-chain",
          caption: "A simple food chain showing energy flow",
          note: "Draw arrows from grass to herbivore to carnivore and label each trophic level.",
        },
      ],
    },
    concepts: [
      {
        id: "10-environment-ecosystem",
        title: "Ecosystems, food chains and webs",
        outcome: "Classify biotic and abiotic components and build food chains and webs.",
        why: "Ecosystem vocabulary underpins every environment question, from definitions to case studies.",
        minutes: 12,
        misconceptions: [
          ["Decomposers are a type of consumer.", "They break down dead organic matter and recycle nutrients; they form a separate functional group."],
          ["A food chain shows all feeding relationships in an ecosystem.", "A food web shows the interconnected chains; a single chain shows only one path."],
        ],
        worked: {
          problem: "Classify grass, grasshopper, frog, snake and a fungus in a grassland ecosystem, and write one food chain.",
          steps: [
            "Grass is a producer because it photosynthesises.",
            "Grasshopper is a primary consumer (herbivore); frog is a secondary consumer; snake is a tertiary consumer.",
            "The fungus is a decomposer that breaks down dead remains.",
            "Food chain: grass → grasshopper → frog → snake.",
          ],
          answer: "Producer: grass; consumers: grasshopper, frog, snake; decomposer: fungus. Food chain: grass → grasshopper → frog → snake.",
        },
        quick: [
          quick("Which is an abiotic component of an ecosystem?", "Sunlight", ["Grass", "Fungi", "Bacteria"], "Abiotic means non-living.", "Sunlight is a physical factor; grass, fungi and bacteria are living."),
          quick("Organisms that make their own food are called", "producers", ["consumers", "decomposers", "predators"], "They use photosynthesis.", "Producers convert light energy into chemical energy."),
          quick("Decomposers break down", "dead organic matter", ["living plants only", "sunlight", "minerals in rocks"], "They return nutrients to the soil.", "Bacteria and fungi decompose dead remains and recycle nutrients."),
          quick("A food web is", "a network of interconnected food chains", ["a single food chain", "a pyramid of numbers", "a list of decomposers"], "Most organisms eat more than one kind of food.", "A food web links several food chains at common organisms."),
          quick("In the chain grass → grasshopper → frog, the frog is a", "secondary consumer", ["producer", "primary consumer", "decomposer"], "Count the feeding steps from the producer.", "Grass is the producer, grasshopper the primary consumer and frog the secondary consumer."),
        ],
      },
      {
        id: "10-environment-flow",
        title: "Energy flow, biomagnification and ozone",
        outcome: "Apply the 10% law and explain biomagnification and ozone depletion.",
        why: "Energy-flow numericals and pollutant concentration are high-yield application questions.",
        minutes: 15,
        misconceptions: [
          ["Energy is recycled in an ecosystem.", "Nutrients are recycled, but energy flows one way and is gradually lost as heat."],
          ["Biomagnification means the pollutant becomes less harmful.", "Its concentration increases at higher trophic levels, so top consumers receive the largest dose."],
        ],
        worked: {
          problem: "Producers in a food chain contain 10,000 kJ of energy. Using the 10% law, find the energy available to tertiary consumers.",
          steps: [
            "Primary consumers receive 10% of 10,000 = 1,000 kJ.",
            "Secondary consumers receive 10% of 1,000 = 100 kJ.",
            "Tertiary consumers receive 10% of 100 = 10 kJ.",
          ],
          answer: "10 kJ",
        },
        quick: [
          quick("According to the 10% law, the energy transferred to the next trophic level is about", "10%", ["90%", "50%", "1%"], "Most energy is lost as heat.", "Only about one-tenth of the energy at one trophic level is passed on."),
          quick("Producers contain 20,000 kJ of energy. Primary consumers receive about", "2,000 kJ", ["20,000 kJ", "200 kJ", "10,000 kJ"], "Take one-tenth of the producer energy.", "10% of 20,000 = 2,000 kJ."),
          quick("Biomagnification means that a pollutant", "increases in concentration at higher trophic levels", ["decreases in concentration at higher trophic levels", "is broken down by decomposers", "enters only producers"], "The pollutant is non-biodegradable and stored in fat.", "A persistent pollutant becomes more concentrated as it passes up a food chain."),
          quick("The ozone layer is found in the", "stratosphere", ["troposphere", "mesosphere", "ionosphere"], "It is above the weather layer.", "Most atmospheric ozone lies in the stratosphere."),
          quick("Ozone depletion is mainly caused by", "chlorofluorocarbons", ["carbon dioxide", "oxygen", "water vapour"], "These compounds were used in refrigerators and aerosols.", "CFCs release chlorine atoms that destroy ozone catalytically."),
        ],
      },
      {
        id: "10-environment-waste",
        title: "Waste management and sustainability",
        outcome: "Distinguish biodegradable and non-biodegradable waste and choose sustainable management methods.",
        why: "Waste-management questions connect science to civic responsibility and often appear as case studies.",
        minutes: 12,
        misconceptions: [
          ["All waste can be composted.", "Only biodegradable waste can be composted; plastic, glass and metals cannot."],
          ["Recycling is the first step of waste management.", "Reduce and reuse come before recycling because they prevent waste in the first place."],
        ],
        worked: {
          problem: "A city generates 500 tonnes of solid waste per day. If 60% is biodegradable, how much waste can be composted and how much must be managed as non-biodegradable waste?",
          steps: [
            "Biodegradable waste = 60% of 500 = 0.60 × 500 = 300 tonnes.",
            "Non-biodegradable waste = 500 − 300 = 200 tonnes.",
            "The 300 tonnes can be composted; the 200 tonnes should be segregated for recycling or safe disposal.",
          ],
          answer: "300 tonnes compostable; 200 tonnes non-biodegradable.",
        },
        quick: [
          quick("Which waste is biodegradable?", "Vegetable peels", ["Plastic bottle", "Glass jar", "Aluminium can"], "Micro-organisms can break it down.", "Vegetable peels are organic and decompose naturally."),
          quick("The best order of waste management is", "reduce, reuse, recycle", ["recycle, reuse, reduce", "reuse, reduce, recycle", "recycle, reduce, reuse"], "Prevention comes before reprocessing.", "Reducing waste at source is best, followed by reuse and then recycling."),
          quick("Composting converts biodegradable waste into", "manure", ["plastic", "glass", "fuel oil"], "Decomposers act on the waste.", "Composting produces nutrient-rich manure for soil."),
          quick("E-waste should be", "recycled through authorised centres", ["burnt in the open", "dumped in a landfill", "mixed with wet waste"], "Electronic waste contains toxic metals.", "Authorised e-waste recyclers recover materials and prevent toxic contamination."),
          quick("Segregation at source means", "separating biodegradable and non-biodegradable waste at source", ["burning all waste together", "dumping waste in rivers", "mixing waste before transport"], "Households and shops do the first sorting.", "Separating waste where it is generated makes composting and recycling possible."),
        ],
      },
    ],
  },
];
