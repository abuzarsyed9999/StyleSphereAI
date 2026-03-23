// src/pages/ai-stylist/data/measurementGuides.js
// How to measure guides with illustrations

export const MEASUREMENT_GUIDES = {
  chest: {
    id: "chest",
    name: "Chest",
    icon: "📏",
    description: "Measure around the fullest part of your chest",
    steps: [
      "Stand straight with arms relaxed at sides",
      "Wrap tape around the fullest part of your chest",
      "Keep tape parallel to floor",
      "Ensure tape is snug but not tight",
      "Breathe normally and take measurement",
    ],
    tips: [
      "Measure over bare skin or thin clothing",
      "Ask someone to help for accuracy",
      "Take measurement multiple times",
      "For men, measure at nipple level",
      "For women, measure at fullest part of bust",
    ],
    commonMistakes: [
      "Measuring too tight",
      "Tape not parallel to floor",
      "Holding breath",
    ],
    video: "chest-measurement.mp4",
    illustration: "chest-guide.svg",
  },
  waist: {
    id: "waist",
    name: "Waist",
    icon: "📏",
    description: "Measure around your natural waistline",
    steps: [
      "Find your natural waist (above belly button)",
      "Wrap tape around the narrowest part",
      "Keep tape parallel to floor",
      "Stand straight, don't suck in stomach",
      "Measure after breathing out",
    ],
    tips: [
      "Bend sideways to find natural crease",
      "Keep tape snug but not tight",
      "Measure at the end of a normal breath",
      "For pants, measure where you normally wear them",
    ],
    commonMistakes: [
      "Sucking in stomach",
      "Measuring too low or high",
      "Tape too tight",
    ],
    video: "waist-measurement.mp4",
    illustration: "waist-guide.svg",
  },
  hips: {
    id: "hips",
    name: "Hips",
    icon: "📏",
    description: "Measure around the fullest part of your hips",
    steps: [
      "Stand with feet together",
      "Wrap tape around the fullest part of hips",
      "Usually 7-9 inches below waist",
      "Keep tape parallel to floor",
      "Include the fullest part of buttocks",
    ],
    tips: [
      "Look in mirror to ensure tape is level",
      "Measure over thin clothing",
      "Stand relaxed, not tensed",
      "Include widest part of hips/buttocks",
    ],
    commonMistakes: [
      "Measuring too high or low",
      "Tape not level",
      "Feet apart changing measurement",
    ],
    video: "hips-measurement.mp4",
    illustration: "hips-guide.svg",
  },
  inseam: {
    id: "inseam",
    name: "Inseam",
    icon: "📏",
    description: "Measure from crotch to ankle",
    steps: [
      "Stand straight with feet slightly apart",
      "Measure from crotch seam to ankle bone",
      "Keep tape straight along leg",
      "Best measured with help",
      "Use well-fitting pants as reference",
    ],
    tips: [
      "Measure barefoot",
      "Wear pants you like the length of",
      "Measure both legs, use longer measurement",
      "Consider shoe height for desired length",
    ],
    commonMistakes: [
      "Measuring to floor instead of ankle",
      "Not standing straight",
      "Measuring with shoes on",
    ],
    video: "inseam-measurement.mp4",
    illustration: "inseam-guide.svg",
  },
  sleeve: {
    id: "sleeve",
    name: "Sleeve Length",
    icon: "📏",
    description: "Measure from shoulder to wrist",
    steps: [
      "Bend arm slightly at 90 degrees",
      "Start at center back of neck",
      "Go over shoulder and down arm",
      "End at wrist bone",
      "Keep tape following arm curve",
    ],
    tips: [
      "Wear a well-fitting shirt",
      "Measure with arm relaxed",
      "Include slight bend for movement",
      "For shirts, measure from shoulder seam",
    ],
    commonMistakes: [
      "Arm straight instead of bent",
      "Not following arm curve",
      "Ending at wrong point",
    ],
    video: "sleeve-measurement.mp4",
    illustration: "sleeve-guide.svg",
  },
  shoulder: {
    id: "shoulder",
    name: "Shoulder Width",
    icon: "📏",
    description: "Measure from shoulder bone to shoulder bone",
    steps: [
      "Stand straight with arms relaxed",
      "Find shoulder bone (acromion)",
      "Measure straight across back",
      "From one shoulder bone to the other",
      "Keep tape level",
    ],
    tips: [
      "Have someone help measure",
      "Stand naturally, don't puff chest",
      "Measure across widest part",
    ],
    commonMistakes: [
      "Measuring too far forward",
      "Including arm muscles",
      "Tape not level",
    ],
    video: "shoulder-measurement.mp4",
    illustration: "shoulder-guide.svg",
  },
  neck: {
    id: "neck",
    name: "Neck",
    icon: "📏",
    description: "Measure around the base of your neck",
    steps: [
      "Look straight ahead",
      "Place tape around neck base",
      "Tape should be just below Adam's apple",
      "Keep one finger between tape and neck",
      "Measure at level where collar would sit",
    ],
    tips: [
      "Tilt head back to find base",
      "Add half inch for comfort",
      "Measure over shirt collar",
      "For dress shirts, add 0.5-1 inch",
    ],
    commonMistakes: [
      "Measuring too high",
      "Tape too tight",
      "Not allowing for comfort",
    ],
    video: "neck-measurement.mp4",
    illustration: "neck-guide.svg",
  },
  thigh: {
    id: "thigh",
    name: "Thigh",
    icon: "📏",
    description: "Measure around the fullest part of your thigh",
    steps: [
      "Stand with feet shoulder-width apart",
      "Find fullest part of thigh",
      "Wrap tape around horizontally",
      "Keep tape snug but not tight",
      "Measure both thighs",
    ],
    tips: [
      "Measure at widest point",
      "Usually just below crotch",
      "Important for fitted pants",
    ],
    commonMistakes: [
      "Measuring too low",
      "Tape too tight",
      "Not standing straight",
    ],
    video: "thigh-measurement.mp4",
    illustration: "thigh-guide.svg",
  },
  calf: {
    id: "calf",
    name: "Calf",
    icon: "📏",
    description: "Measure around the fullest part of your calf",
    steps: [
      "Stand with weight evenly distributed",
      "Find fullest part of calf",
      "Wrap tape around horizontally",
      "Keep tape snug",
      "Important for boots and fitted pants",
    ],
    tips: [
      "Measure at widest point",
      "Usually mid-calf",
      "Consider socks thickness",
    ],
    commonMistakes: ["Measuring too high or low", "Tape not level"],
    video: "calf-measurement.mp4",
    illustration: "calf-guide.svg",
  },
  foot: {
    id: "foot",
    name: "Foot Length",
    icon: "📏",
    description: "Measure from heel to longest toe",
    steps: [
      "Place foot on paper",
      "Mark heel and longest toe",
      "Measure distance between marks",
      "Measure both feet",
      "Use larger measurement",
    ],
    tips: [
      "Measure at end of day (feet swell)",
      "Wear socks you'll wear with shoes",
      "Add 0.5-1 cm for comfort",
      "Stand while measuring",
    ],
    commonMistakes: [
      "Measuring sitting down",
      "Not marking accurately",
      "Using smaller foot",
    ],
    video: "foot-measurement.mp4",
    illustration: "foot-guide.svg",
  },
  head: {
    id: "head",
    name: "Head",
    icon: "📏",
    description: "Measure around your head for hats",
    steps: [
      "Place tape around head",
      "About 1 cm above ears",
      "Across mid-forehead",
      "Keep tape level",
      "Snug but not tight",
    ],
    tips: [
      "Measure where hat would sit",
      "Consider hair volume",
      "Add 0.5 cm for comfort",
    ],
    commonMistakes: ["Too high or low", "Tape not level"],
    video: "head-measurement.mp4",
    illustration: "head-guide.svg",
  },
  fullBody: {
    id: "fullBody",
    name: "Full Body Measurements",
    icon: "📋",
    description: "Complete set of measurements for accurate sizing",
    steps: [
      "Take all measurements in the order listed",
      "Record each measurement immediately",
      "Use a flexible measuring tape",
      "Keep tape snug but not tight",
      "Have someone help for accuracy",
    ],
    tips: [
      "Wear fitted clothing or underwear",
      "Stand straight but relaxed",
      "Take measurements at the same time of day",
      "Update every 6 months",
      "Record in both inches and centimeters",
    ],
    commonMistakes: [
      "Inconsistent measuring positions",
      "Tape too loose or too tight",
      "Not measuring both sides",
    ],
    video: "fullbody-measurement.mp4",
    illustration: "fullbody-guide.svg",
  },
};

export const MEASUREMENT_TIPS = [
  "Always measure over bare skin or thin clothing for accuracy",
  "Use a flexible measuring tape, not a metal one",
  "Keep the tape snug but not tight - you should be able to slip one finger underneath",
  "Stand straight and relaxed, don't puff out chest or suck in stomach",
  "Have someone help you measure for the most accurate results",
  "Take measurements twice and use the average",
  "Measure at the same time of day for consistency",
  "Record measurements in both inches and centimeters for international brands",
  "Update your measurements every 6 months or after significant weight change",
  "Different brands may size differently, always check their specific size chart",
  "For fitted clothing, use your actual measurements",
  "For relaxed clothing, add 1-2 inches for comfort",
  "When between sizes, consider the fabric and desired fit",
  "Measure both sides of your body and use the larger measurement",
  "Keep a record of measurements that work well for different brands",
];

export const BODY_PARTS = [
  { id: "chest", name: "Chest", guide: MEASUREMENT_GUIDES.chest },
  { id: "waist", name: "Waist", guide: MEASUREMENT_GUIDES.waist },
  { id: "hips", name: "Hips", guide: MEASUREMENT_GUIDES.hips },
  { id: "inseam", name: "Inseam", guide: MEASUREMENT_GUIDES.inseam },
  { id: "sleeve", name: "Sleeve", guide: MEASUREMENT_GUIDES.sleeve },
  { id: "shoulder", name: "Shoulder", guide: MEASUREMENT_GUIDES.shoulder },
  { id: "neck", name: "Neck", guide: MEASUREMENT_GUIDES.neck },
  { id: "thigh", name: "Thigh", guide: MEASUREMENT_GUIDES.thigh },
  { id: "calf", name: "Calf", guide: MEASUREMENT_GUIDES.calf },
  { id: "foot", name: "Foot", guide: MEASUREMENT_GUIDES.foot },
  { id: "head", name: "Head", guide: MEASUREMENT_GUIDES.head },
];

// Helper functions
export const getMeasurementGuide = (id) => MEASUREMENT_GUIDES[id];

export const getAllMeasurementGuides = () => Object.values(MEASUREMENT_GUIDES);

export const getBodyPartsByCategory = (category) => {
  if (category === "upper") {
    return BODY_PARTS.filter((part) =>
      ["chest", "shoulder", "sleeve", "neck"].includes(part.id),
    );
  } else if (category === "lower") {
    return BODY_PARTS.filter((part) =>
      ["waist", "hips", "inseam", "thigh", "calf"].includes(part.id),
    );
  } else if (category === "footwear") {
    return BODY_PARTS.filter((part) => ["foot"].includes(part.id));
  } else if (category === "accessories") {
    return BODY_PARTS.filter((part) => ["head", "neck"].includes(part.id));
  }
  return BODY_PARTS;
};

export default MEASUREMENT_GUIDES;
