import { NextResponse } from "next/server";

type Question = {
  question: string;
  expectedKeywords: string[];
};

const questionBank: Record<string, Record<string, Record<string, Question[]>>> = {
  "9": {
    Science: {
      "Matter in Our Surroundings": [
        {
          question: "What is matter?",
          expectedKeywords: ["anything", "mass", "space"],
        },
        {
          question: "What are the three states of matter?",
          expectedKeywords: ["solid", "liquid", "gas"],
        },
        {
          question: "Why does evaporation cause cooling?",
          expectedKeywords: ["heat", "energy", "evaporation", "cooling"],
        },
      ],
      "Atoms and Molecules": [
        {
          question: "What is an atom?",
          expectedKeywords: ["smallest", "particle", "element"],
        },
        {
          question: "What is a molecule?",
          expectedKeywords: ["group", "atoms", "bonded"],
        },
        {
          question: "What is atomicity?",
          expectedKeywords: ["number", "atoms", "molecule"],
        },
      ],
      "The Fundamental Unit of Life": [
        {
          question: "Why is cell called the basic unit of life?",
          expectedKeywords: ["structural", "functional", "unit", "life"],
        },
        {
          question: "What is the function of nucleus?",
          expectedKeywords: ["control", "cell", "DNA"],
        },
        {
          question: "What is plasma membrane?",
          expectedKeywords: ["outer", "boundary", "selectively permeable"],
        },
      ],
      Tissues: [
        {
          question: "What is a tissue?",
          expectedKeywords: ["group", "cells", "similar function"],
        },
        {
          question: "What is epithelial tissue?",
          expectedKeywords: ["covering", "protection", "lining"],
        },
        {
          question: "What is muscular tissue?",
          expectedKeywords: ["movement", "muscles", "contraction"],
        },
      ],
      Motion: [
        {
          question: "What is motion?",
          expectedKeywords: ["change", "position", "time"],
        },
        {
          question: "What is speed?",
          expectedKeywords: ["distance", "time", "rate"],
        },
        {
          question: "What is acceleration?",
          expectedKeywords: ["change", "velocity", "time"],
        },
      ],
      "Force and Laws of Motion": [
        {
          question: "What is force?",
          expectedKeywords: ["push", "pull", "change", "motion"],
        },
        {
          question: "State Newton's first law of motion.",
          expectedKeywords: ["rest", "uniform motion", "external force"],
        },
        {
          question: "What is inertia?",
          expectedKeywords: ["resist", "change", "state", "motion"],
        },
      ],
    },

    Computer: {
      "Computer Basics": [
        {
          question: "What is a computer?",
          expectedKeywords: ["electronic", "device", "data"],
        },
        {
          question: "What is hardware?",
          expectedKeywords: ["physical", "parts", "computer"],
        },
        {
          question: "What is software?",
          expectedKeywords: ["programs", "instructions", "computer"],
        },
      ],
      "Internet and Web": [
        {
          question: "What is the internet?",
          expectedKeywords: ["network", "computers", "connected"],
        },
        {
          question: "What is a web browser?",
          expectedKeywords: ["software", "web pages", "internet"],
        },
        {
          question: "What is a website?",
          expectedKeywords: ["web pages", "domain", "internet"],
        },
      ],
      "Programming Basics": [
        {
          question: "What is programming?",
          expectedKeywords: ["instructions", "computer", "solve"],
        },
        {
          question: "What is a variable?",
          expectedKeywords: ["store", "data", "value"],
        },
        {
          question: "What is a loop?",
          expectedKeywords: ["repeat", "code", "condition"],
        },
      ],
    },
  },

  "10": {
    Science: {
      Electricity: [
        {
          question:
            "State Ohm's Law and mention the condition under which it is valid.",
          expectedKeywords: [
            "current",
            "potential difference",
            "directly proportional",
            "constant temperature",
            "V = IR",
          ],
        },
        {
          question: "Why is an ammeter connected in series in an electric circuit?",
          expectedKeywords: ["series", "current", "same current", "low resistance"],
        },
        {
          question: "What factors affect the resistance of a conductor?",
          expectedKeywords: [
            "length",
            "area",
            "material",
            "temperature",
            "resistivity",
          ],
        },
      ],
      Light: [
        {
          question: "What is reflection of light?",
          expectedKeywords: ["bouncing back", "light", "surface", "same medium"],
        },
        {
          question: "State the laws of reflection.",
          expectedKeywords: [
            "angle of incidence",
            "angle of reflection",
            "normal",
            "same plane",
          ],
        },
        {
          question: "What is refraction of light?",
          expectedKeywords: ["bending", "light", "one medium", "another medium"],
        },
      ],
      "Life Processes": [
        {
          question: "What is photosynthesis?",
          expectedKeywords: [
            "plants",
            "sunlight",
            "carbon dioxide",
            "water",
            "glucose",
            "oxygen",
          ],
        },
        {
          question: "Why is digestion necessary?",
          expectedKeywords: ["breakdown", "food", "simple substances", "absorption"],
        },
        {
          question: "What is the function of stomata?",
          expectedKeywords: [
            "gas exchange",
            "carbon dioxide",
            "oxygen",
            "water vapour",
          ],
        },
      ],
      "Acids, Bases and Salts": [
        {
          question: "What is an acid?",
          expectedKeywords: ["sour", "hydrogen ions", "blue litmus", "red"],
        },
        {
          question: "What is a base?",
          expectedKeywords: ["bitter", "hydroxide ions", "red litmus", "blue"],
        },
        {
          question: "What is neutralization reaction?",
          expectedKeywords: ["acid", "base", "salt", "water"],
        },
      ],
      "Chemical Reactions": [
        {
          question: "What is a chemical reaction?",
          expectedKeywords: ["new substance", "reactants", "products", "change"],
        },
        {
          question: "Why do we balance a chemical equation?",
          expectedKeywords: ["same number", "atoms", "reactants", "products"],
        },
        {
          question: "What is oxidation?",
          expectedKeywords: ["oxygen", "loss of electrons", "addition"],
        },
      ],
    },

    Computer: {
      "Computer Basics": [
        {
          question: "What is the difference between hardware and software?",
          expectedKeywords: ["physical parts", "programs", "hardware", "software"],
        },
        {
          question: "What is an operating system?",
          expectedKeywords: ["system software", "hardware", "user", "interface"],
        },
        {
          question: "What is CPU?",
          expectedKeywords: ["central processing unit", "brain", "computer"],
        },
      ],
      "Internet and Web": [
        {
          question: "What is the internet?",
          expectedKeywords: ["network", "computers", "connected", "communication"],
        },
        {
          question: "What is a web browser?",
          expectedKeywords: ["software", "web pages", "internet", "access"],
        },
        {
          question: "What is a website?",
          expectedKeywords: ["web pages", "domain", "internet"],
        },
      ],
      "Programming Basics": [
        {
          question: "What is programming?",
          expectedKeywords: ["instructions", "computer", "solve problem"],
        },
        {
          question: "What is a variable?",
          expectedKeywords: ["store", "data", "value", "memory"],
        },
        {
          question: "What is a loop?",
          expectedKeywords: ["repeat", "code", "condition"],
        },
      ],
    },
  },

  "11": {
    Physics: {
      "Units and Measurements": [
        {
          question: "What is a physical quantity?",
          expectedKeywords: ["measurable", "quantity", "unit"],
        },
        {
          question: "What are fundamental units?",
          expectedKeywords: ["basic", "independent", "units"],
        },
        {
          question: "What is dimensional analysis?",
          expectedKeywords: ["dimensions", "formula", "check"],
        },
      ],
      "Motion in a Straight Line": [
        {
          question: "What is displacement?",
          expectedKeywords: ["shortest distance", "initial", "final", "direction"],
        },
        {
          question: "What is the difference between speed and velocity?",
          expectedKeywords: ["speed", "scalar", "velocity", "vector"],
        },
        {
          question: "What is acceleration?",
          expectedKeywords: ["rate", "change", "velocity", "time"],
        },
      ],
      "Laws of Motion": [
        {
          question: "State Newton's first law of motion.",
          expectedKeywords: ["rest", "uniform motion", "external force"],
        },
        {
          question: "What is inertia?",
          expectedKeywords: ["resist", "change", "state", "motion"],
        },
        {
          question: "State Newton's second law of motion.",
          expectedKeywords: ["force", "mass", "acceleration", "F = ma"],
        },
      ],
      "Work, Energy and Power": [
        {
          question: "What is work done?",
          expectedKeywords: ["force", "displacement", "direction"],
        },
        {
          question: "What is kinetic energy?",
          expectedKeywords: ["energy", "motion", "half mv square"],
        },
        {
          question: "What is power?",
          expectedKeywords: ["rate", "work", "time"],
        },
      ],
      Gravitation: [
        {
          question: "State universal law of gravitation.",
          expectedKeywords: ["force", "masses", "distance", "attraction"],
        },
        {
          question: "What is acceleration due to gravity?",
          expectedKeywords: ["acceleration", "free fall", "earth"],
        },
        {
          question: "What is weight?",
          expectedKeywords: ["force", "gravity", "mass"],
        },
      ],
      Thermodynamics: [
        {
          question: "What is heat?",
          expectedKeywords: ["energy", "temperature difference", "transfer"],
        },
        {
          question: "What is internal energy?",
          expectedKeywords: ["total energy", "molecules", "system"],
        },
        {
          question: "State first law of thermodynamics.",
          expectedKeywords: ["heat", "work", "internal energy"],
        },
      ],
    },

    Chemistry: {
      "Some Basic Concepts of Chemistry": [
        {
          question: "What is mole concept?",
          expectedKeywords: ["amount", "substance", "Avogadro"],
        },
        {
          question: "What is molar mass?",
          expectedKeywords: ["mass", "one mole", "substance"],
        },
        {
          question: "What is empirical formula?",
          expectedKeywords: ["simplest ratio", "atoms", "compound"],
        },
      ],
      "Structure of Atom": [
        {
          question: "What are subatomic particles?",
          expectedKeywords: ["electron", "proton", "neutron"],
        },
        {
          question: "What is atomic number?",
          expectedKeywords: ["number", "protons", "nucleus"],
        },
        {
          question: "What are isotopes?",
          expectedKeywords: ["same atomic number", "different mass number"],
        },
      ],
      "Classification of Elements": [
        {
          question: "What is periodic table?",
          expectedKeywords: ["arrangement", "elements", "properties"],
        },
        {
          question: "What is a period in periodic table?",
          expectedKeywords: ["horizontal", "row", "periodic table"],
        },
        {
          question: "What is a group in periodic table?",
          expectedKeywords: ["vertical", "column", "similar properties"],
        },
      ],
      "Chemical Bonding": [
        {
          question: "What is ionic bond?",
          expectedKeywords: ["transfer", "electrons", "ions"],
        },
        {
          question: "What is covalent bond?",
          expectedKeywords: ["sharing", "electrons", "atoms"],
        },
        {
          question: "What is valency?",
          expectedKeywords: ["combining capacity", "atom"],
        },
      ],
      "States of Matter": [
        {
          question: "What are intermolecular forces?",
          expectedKeywords: ["forces", "molecules", "attraction"],
        },
        {
          question: "What is Boyle's law?",
          expectedKeywords: ["pressure", "volume", "inversely proportional"],
        },
        {
          question: "What is Charles' law?",
          expectedKeywords: ["volume", "temperature", "directly proportional"],
        },
      ],
      Thermodynamics: [
        {
          question: "What is system in thermodynamics?",
          expectedKeywords: ["part", "universe", "study"],
        },
        {
          question: "What is enthalpy?",
          expectedKeywords: ["heat content", "system", "pressure"],
        },
        {
          question: "What is exothermic reaction?",
          expectedKeywords: ["releases", "heat", "energy"],
        },
      ],
    },

    Biology: {
      "The Living World": [
        {
          question: "What is taxonomy?",
          expectedKeywords: ["classification", "organisms", "identification"],
        },
        {
          question: "What is binomial nomenclature?",
          expectedKeywords: ["two names", "genus", "species"],
        },
        {
          question: "What are living organisms?",
          expectedKeywords: ["growth", "reproduction", "metabolism"],
        },
      ],
      "Biological Classification": [
        {
          question: "What is biological classification?",
          expectedKeywords: ["grouping", "organisms", "similarities"],
        },
        {
          question: "What are the five kingdoms?",
          expectedKeywords: ["monera", "protista", "fungi", "plantae", "animalia"],
        },
        {
          question: "What is Monera?",
          expectedKeywords: ["prokaryotic", "unicellular", "bacteria"],
        },
      ],
      "Plant Kingdom": [
        {
          question: "What are bryophytes?",
          expectedKeywords: ["non vascular", "plants", "moist"],
        },
        {
          question: "What are pteridophytes?",
          expectedKeywords: ["vascular", "spores", "plants"],
        },
        {
          question: "What are gymnosperms?",
          expectedKeywords: ["naked seeds", "plants"],
        },
      ],
      "Animal Kingdom": [
        {
          question: "What is classification in animal kingdom based on?",
          expectedKeywords: ["body plan", "symmetry", "coelom"],
        },
        {
          question: "What is symmetry?",
          expectedKeywords: ["body", "arrangement", "parts"],
        },
        {
          question: "What is coelom?",
          expectedKeywords: ["body cavity", "mesoderm"],
        },
      ],
      "Cell: The Unit of Life": [
        {
          question: "Why is cell called the basic unit of life?",
          expectedKeywords: ["structural", "functional", "unit"],
        },
        {
          question: "What is nucleus?",
          expectedKeywords: ["control center", "DNA", "cell"],
        },
        {
          question: "What is mitochondria?",
          expectedKeywords: ["powerhouse", "energy", "ATP"],
        },
      ],
      Biomolecules: [
        {
          question: "What are biomolecules?",
          expectedKeywords: ["molecules", "living organisms", "carbon"],
        },
        {
          question: "What are proteins?",
          expectedKeywords: ["amino acids", "body", "growth"],
        },
        {
          question: "What are enzymes?",
          expectedKeywords: ["biological catalyst", "reaction"],
        },
      ],
    },

    "Computer Science": {
      "Computer System Overview": [
        {
          question: "What is a computer system?",
          expectedKeywords: ["hardware", "software", "data", "user"],
        },
        {
          question: "What is memory?",
          expectedKeywords: ["store", "data", "instructions"],
        },
        {
          question: "What is input device?",
          expectedKeywords: ["enter", "data", "computer"],
        },
      ],
      "Python Basics": [
        {
          question: "What is Python?",
          expectedKeywords: ["programming language", "high level", "interpreted"],
        },
        {
          question: "What is a variable in Python?",
          expectedKeywords: ["store", "data", "value"],
        },
        {
          question: "What is indentation in Python?",
          expectedKeywords: ["spaces", "block", "code"],
        },
      ],
      "Flow of Control": [
        {
          question: "What is flow of control?",
          expectedKeywords: ["order", "execution", "statements"],
        },
        {
          question: "What is if-else statement?",
          expectedKeywords: ["condition", "decision", "execute"],
        },
        {
          question: "What is loop?",
          expectedKeywords: ["repeat", "statements", "condition"],
        },
      ],
      Functions: [
        {
          question: "What is a function?",
          expectedKeywords: ["block of code", "reusable", "task"],
        },
        {
          question: "What is a parameter?",
          expectedKeywords: ["input", "function", "value"],
        },
        {
          question: "Why do we use functions?",
          expectedKeywords: ["reuse", "modular", "readable"],
        },
      ],
      "Data Structures": [
        {
          question: "What is a list in Python?",
          expectedKeywords: ["ordered", "collection", "mutable"],
        },
        {
          question: "What is a tuple?",
          expectedKeywords: ["ordered", "immutable", "collection"],
        },
        {
          question: "What is a dictionary?",
          expectedKeywords: ["key", "value", "pair"],
        },
      ],
    },
  },

  "12": {
    Physics: {
      "Electric Charges and Fields": [
        {
          question: "What is electric charge?",
          expectedKeywords: ["property", "matter", "positive", "negative"],
        },
        {
          question: "State Coulomb's law.",
          expectedKeywords: ["force", "charges", "directly proportional", "distance"],
        },
        {
          question: "What is electric field?",
          expectedKeywords: ["force", "unit charge", "region", "charge"],
        },
      ],
      "Current Electricity": [
        {
          question: "What is drift velocity?",
          expectedKeywords: ["average velocity", "electrons", "electric field"],
        },
        {
          question: "State Ohm's law.",
          expectedKeywords: [
            "current",
            "potential difference",
            "directly proportional",
            "constant temperature",
          ],
        },
        {
          question: "What is resistivity?",
          expectedKeywords: ["material", "resistance", "length", "area"],
        },
      ],
      "Ray Optics": [
        {
          question: "What is total internal reflection?",
          expectedKeywords: [
            "denser medium",
            "rarer medium",
            "critical angle",
            "reflection",
          ],
        },
        {
          question: "What is focal length?",
          expectedKeywords: ["focus", "optical centre", "distance"],
        },
        {
          question: "What is power of a lens?",
          expectedKeywords: ["reciprocal", "focal length", "dioptre"],
        },
      ],
      "Wave Optics": [
        {
          question: "What is interference of light?",
          expectedKeywords: ["superposition", "waves", "constructive", "destructive"],
        },
        {
          question: "What is diffraction?",
          expectedKeywords: ["bending", "light", "obstacle", "aperture"],
        },
        {
          question: "What is coherent source?",
          expectedKeywords: ["same frequency", "constant phase difference"],
        },
      ],
      Semiconductors: [
        {
          question: "What is a semiconductor?",
          expectedKeywords: ["conductivity", "between", "conductor", "insulator"],
        },
        {
          question: "What is p-type semiconductor?",
          expectedKeywords: ["holes", "trivalent", "impurity"],
        },
        {
          question: "What is a diode?",
          expectedKeywords: ["p-n junction", "current", "one direction"],
        },
      ],
    },

    Chemistry: {
      Solutions: [
        {
          question: "What is a solution?",
          expectedKeywords: ["homogeneous mixture", "solute", "solvent"],
        },
        {
          question: "What is molarity?",
          expectedKeywords: ["moles", "solute", "volume", "solution"],
        },
        {
          question: "What is solubility?",
          expectedKeywords: ["maximum amount", "solute", "solvent", "temperature"],
        },
      ],
      Electrochemistry: [
        {
          question: "What is electrolysis?",
          expectedKeywords: ["electric current", "chemical change", "electrolyte"],
        },
        {
          question: "What is an electrode?",
          expectedKeywords: ["conductor", "current", "electrolyte"],
        },
        {
          question: "What is oxidation at an electrode?",
          expectedKeywords: ["loss of electrons", "anode"],
        },
      ],
      "Chemical Kinetics": [
        {
          question: "What is rate of reaction?",
          expectedKeywords: ["change", "concentration", "time"],
        },
        {
          question: "What is activation energy?",
          expectedKeywords: ["minimum energy", "reaction", "molecules"],
        },
        {
          question: "How does temperature affect reaction rate?",
          expectedKeywords: ["increases", "kinetic energy", "collisions"],
        },
      ],
      "Coordination Compounds": [
        {
          question: "What is a ligand?",
          expectedKeywords: ["donates", "electron pair", "central metal"],
        },
        {
          question: "What is coordination number?",
          expectedKeywords: ["number", "ligands", "metal ion"],
        },
        {
          question: "What is a complex ion?",
          expectedKeywords: ["metal ion", "ligands", "charged"],
        },
      ],
      "Organic Chemistry Basics": [
        {
          question: "What is a functional group?",
          expectedKeywords: ["atom", "group", "properties", "organic compound"],
        },
        {
          question: "What is homologous series?",
          expectedKeywords: ["same functional group", "similar properties", "CH2"],
        },
        {
          question: "What is isomerism?",
          expectedKeywords: ["same molecular formula", "different structure"],
        },
      ],
    },

    Biology: {
      Reproduction: [
        {
          question: "What is reproduction?",
          expectedKeywords: ["process", "new individuals", "same species"],
        },
        {
          question: "What is fertilization?",
          expectedKeywords: ["fusion", "male gamete", "female gamete", "zygote"],
        },
        {
          question: "What is pollination?",
          expectedKeywords: ["transfer", "pollen", "stigma"],
        },
      ],
      Genetics: [
        {
          question: "What is a gene?",
          expectedKeywords: ["DNA", "heredity", "trait"],
        },
        {
          question: "What is heredity?",
          expectedKeywords: ["transfer", "traits", "parents", "offspring"],
        },
        {
          question: "What is variation?",
          expectedKeywords: ["differences", "individuals", "same species"],
        },
      ],
      "Human Health and Disease": [
        {
          question: "What is immunity?",
          expectedKeywords: ["ability", "body", "fight", "disease"],
        },
        {
          question: "What is vaccination?",
          expectedKeywords: ["vaccine", "immunity", "disease"],
        },
        {
          question: "What is pathogen?",
          expectedKeywords: ["disease causing", "microorganism"],
        },
      ],
      Biotechnology: [
        {
          question: "What is biotechnology?",
          expectedKeywords: ["organisms", "technology", "useful products"],
        },
        {
          question: "What is genetic engineering?",
          expectedKeywords: ["modify", "DNA", "organism"],
        },
        {
          question: "What is recombinant DNA?",
          expectedKeywords: ["DNA", "different sources", "combined"],
        },
      ],
      Ecology: [
        {
          question: "What is ecosystem?",
          expectedKeywords: ["living", "non living", "interaction"],
        },
        {
          question: "What is food chain?",
          expectedKeywords: ["transfer", "energy", "organisms"],
        },
        {
          question: "What is biodiversity?",
          expectedKeywords: ["variety", "living organisms", "ecosystem"],
        },
      ],
    },

    "Computer Science": {
      "Python Revision": [
        {
          question: "What is Python?",
          expectedKeywords: ["programming language", "high level", "interpreted"],
        },
        {
          question: "What is the difference between list and tuple?",
          expectedKeywords: ["list", "tuple", "mutable", "immutable"],
        },
        {
          question: "What is indentation in Python?",
          expectedKeywords: ["spaces", "block", "code"],
        },
      ],
      Functions: [
        {
          question: "What is a function in Python?",
          expectedKeywords: ["block of code", "reusable", "task"],
        },
        {
          question: "What is the difference between parameter and argument?",
          expectedKeywords: ["parameter", "argument", "function", "value"],
        },
        {
          question: "Why do we use functions?",
          expectedKeywords: ["reuse", "modular", "readable"],
        },
      ],
      "File Handling": [
        {
          question: "What is file handling?",
          expectedKeywords: ["read", "write", "file", "data"],
        },
        {
          question: "What is the use of open() function?",
          expectedKeywords: ["open", "file", "read", "write"],
        },
        {
          question: "Why should we close a file?",
          expectedKeywords: ["save", "resources", "avoid data loss"],
        },
      ],
      SQL: [
        {
          question: "What is SQL?",
          expectedKeywords: ["structured query language", "database", "manage"],
        },
        {
          question: "What is primary key?",
          expectedKeywords: ["unique", "identify", "record"],
        },
        {
          question: "What is the difference between WHERE and HAVING?",
          expectedKeywords: ["where", "rows", "having", "groups"],
        },
      ],
      "Computer Networks": [
        {
          question: "What is a computer network?",
          expectedKeywords: ["connected", "computers", "share", "resources"],
        },
        {
          question: "What is IP address?",
          expectedKeywords: ["unique", "address", "device", "network"],
        },
        {
          question: "What is DNS?",
          expectedKeywords: ["domain name", "IP address", "translate"],
        },
      ],
    },
  },
};

const fallbackQuestions: Question[] = [
  {
    question: "Explain this chapter's main concept in simple words.",
    expectedKeywords: ["concept", "explain", "example"],
  },
  {
    question: "Why is this topic important?",
    expectedKeywords: ["important", "use", "application"],
  },
  {
    question: "Give one real-life example related to this topic.",
    expectedKeywords: ["example", "real life", "application"],
  },
];

export async function POST(request: Request) {
  const body = await request.json();

  const { classLevel, subject, chapter, difficulty, count } = body;

  const classQuestions = questionBank[classLevel];
  const subjectQuestions = classQuestions?.[subject];
  const chapterQuestions = subjectQuestions?.[chapter];

  const questions = chapterQuestions || fallbackQuestions;
  const selectedQuestions = questions.slice(0, Number(count) || 3);

  return NextResponse.json({
    classLevel,
    subject,
    chapter,
    difficulty,
    questions: selectedQuestions,
  });
}