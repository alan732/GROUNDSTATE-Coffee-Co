export interface BrewGuideStep {
  stepNumber: string;
  title: string;
  detail: string;
}

export interface BrewGuide {
  number: string;
  slug: string;
  title: string;
  shortTitle: string;
  category: string;
  readTime: string;
  excerpt: string;
  coverImage: string;
  coverAlt: string;
  parameters: { label: string; value: string }[];
  intro: string;
  steps: BrewGuideStep[];
  proTip: string;
  relatedProductSlugs: string[];
  relatedGuideSlugs: string[];
}

export const BREW_GUIDES: BrewGuide[] = [
  {
    number: "01",
    slug: "better-espresso-at-home",
    title: "Better Espresso at Home",
    shortTitle: "How to Make Better Espresso at Home.",
    category: "ESPRESSO",
    readTime: "4 min read",
    excerpt:
      "Dial in dose, yield, and extraction time without overcomplicating your morning routine.",
    coverImage: "/images/brew-espresso.jpg",
    coverAlt: "Close-up of a rich espresso extraction from a naked portafilter",
    parameters: [
      { label: "Dose", value: "18g – 20g" },
      { label: "Yield", value: "36g – 40g" },
      { label: "Time", value: "27 – 31 sec" },
      { label: "Temp", value: "92°C – 93°C" },
    ],
    intro:
      "Making café-quality espresso at home comes down to controlling three simple variables: how much coffee goes in, how much liquid comes out, and how long it takes. With a digital scale and a consistent grinder, you can troubleshoot almost any shot in minutes.",
    steps: [
      {
        stepNumber: "01",
        title: "Weigh your dry dose",
        detail:
          "Start with 18.5g of freshly ground Espresso Blend or House Blend in a clean, dry portafilter basket. Consistency in dose prevents random swings in shot speed.",
      },
      {
        stepNumber: "02",
        title: "Distribute and tamp level",
        detail:
          "Give the portafilter a gentle horizontal tap to settle the grounds evenly, then tamp firmly until the bed feels compact and level.",
      },
      {
        stepNumber: "03",
        title: "Pull by weight, not by clock alone",
        detail:
          "Place your cup on a scale beneath the group head. Start the timer and pump together, aiming for roughly 38g of espresso in 28 to 30 seconds.",
      },
      {
        stepNumber: "04",
        title: "Taste and adjust one variable",
        detail:
          "If the shot tastes sharp or runs too fast (under 23 seconds), grind slightly finer. If it tastes dry, hollow, or chokes past 36 seconds, grind coarser.",
      },
    ],
    proTip:
      "Warm your ceramic cup with a quick splash of hot water before pulling your shot so the crema and aromatics stay vibrant.",
    relatedProductSlugs: ["house-blend", "espresso-blend"],
    relatedGuideSlugs: ["choosing-your-grind-size", "coffee-storage-basics"],
  },
  {
    number: "02",
    slug: "pour-over-starter-guide",
    title: "The Pour-Over Starter Guide",
    shortTitle: "The Pour-Over Starter Guide.",
    category: "FILTER",
    readTime: "5 min read",
    excerpt:
      "A calm, repeatable V60 recipe designed to bring out clarity, sweetness, and delicate fruit notes.",
    coverImage: "/images/brew-filter.jpg",
    coverAlt: "Pour-over coffee brewing into a glass server with hot water",
    parameters: [
      { label: "Dose", value: "15g" },
      { label: "Water", value: "250g" },
      { label: "Time", value: "2:45 – 3:00" },
      { label: "Temp", value: "94°C" },
    ],
    intro:
      "Pour-over coffee rewards unhurried attention. By pouring hot water in controlled stages over medium-fine grounds, you extract crisp citrus, stone fruit, and honey sweetness without heaviness.",
    steps: [
      {
        stepNumber: "01",
        title: "Rinse the paper filter",
        detail:
          "Place a paper filter in your cone dripper and rinse thoroughly with hot water. This removes any papery taste and preheats your glass server.",
      },
      {
        stepNumber: "02",
        title: "Bloom the grounds",
        detail:
          "Add 15g of Single Origin Filter ground to a medium-fine texture. Pour 45g of 94°C water in gentle spirals, swirl lightly, and wait 40 seconds for trapped CO2 to escape.",
      },
      {
        stepNumber: "03",
        title: "Pour in two steady pulses",
        detail:
          "Pour up to 150g by 1:15, keeping the stream calm and centered. Once the water level drops slightly, pour the remaining water up to 250g by 1:50.",
      },
      {
        stepNumber: "04",
        title: "Swirl and let it draw down",
        detail:
          "Give the brewer one gentle swirl to level the coffee bed. Your drawdown should finish cleanly around 2:45 to 3:00.",
      },
    ],
    proTip:
      "Let your pour-over cool for two minutes before sipping. Fruit and honey notes open up dramatically as the temperature drops.",
    relatedProductSlugs: ["single-origin-filter", "decaf"],
    relatedGuideSlugs: ["choosing-your-grind-size", "better-espresso-at-home"],
  },
  {
    number: "03",
    slug: "choosing-your-grind-size",
    title: "Choosing Your Grind Size",
    shortTitle: "Find Your Coffee Grind Size.",
    category: "FUNDAMENTALS",
    readTime: "3 min read",
    excerpt:
      "Why particle size shapes extraction, and how to match your grind to espresso, filter, or plunger.",
    coverImage: "/images/guide-grind-size.jpg",
    coverAlt: "Freshly ground specialty coffee showing texture and particle size",
    parameters: [
      { label: "Espresso", value: "Fine (table salt)" },
      { label: "Filter", value: "Medium-Fine" },
      { label: "Cold Brew", value: "Coarse" },
      { label: "Plunger", value: "Coarse (sea salt)" },
    ],
    intro:
      "Grind size controls how quickly water flows through coffee and how much surface area it touches. Even the best roasted beans will taste flat or bitter if the grind doesn’t match the brew method.",
    steps: [
      {
        stepNumber: "01",
        title: "Fine for high-pressure espresso",
        detail:
          "Espresso forces water through coffee in under 30 seconds, so you need a fine, powdery texture (just finer than table salt) to create enough resistance.",
      },
      {
        stepNumber: "02",
        title: "Medium-fine for pour-over drippers",
        detail:
          "Conical and flat-bottom drippers rely on gravity. A texture similar to caster sugar allows water to pass through evenly in around 3 minutes.",
      },
      {
        stepNumber: "03",
        title: "Coarse for plunger and cold brew",
        detail:
          "Immersion methods steep coffee grounds for minutes or hours. A coarse, flaky sea-salt grind keeps the cup clean and prevents over-extraction.",
      },
    ],
    proTip:
      "If you brew multiple methods at home, Whole Bean with a reliable burr grinder gives you the widest flavour range.",
    relatedProductSlugs: ["house-blend", "single-origin-filter"],
    relatedGuideSlugs: ["pour-over-starter-guide", "better-espresso-at-home"],
  },
  {
    number: "04",
    slug: "coffee-storage-basics",
    title: "Coffee Storage Basics",
    shortTitle: "Coffee Storage Basics.",
    category: "CARE",
    readTime: "3 min read",
    excerpt:
      "Keep roasted coffee vibrant by protecting it from oxygen, light, heat, and moisture.",
    coverImage: "/images/guide-storage.jpg",
    coverAlt: "Specialty coffee roastery beans and storage care",
    parameters: [
      { label: "Ideal Temp", value: "18°C – 22°C" },
      { label: "Light", value: "Dark cupboard" },
      { label: "Seal", value: "Airtight valve" },
      { label: "Peak Window", value: "Weeks 1 – 5" },
    ],
    intro:
      "Freshly roasted coffee is full of volatile aromatics that fade quickly when exposed to air, sunlight, or kitchen humidity. A few thoughtful storage habits keep every bag tasting lively from the first scoop to the last.",
    steps: [
      {
        stepNumber: "01",
        title: "Keep it away from heat and sunlight",
        detail:
          "Store your bag or canister in a cool, dark pantry rather than next to the oven, kettle, or sunny kitchen window.",
      },
      {
        stepNumber: "02",
        title: "Reseal tightly after every scoop",
        detail:
          "Press excess air out of the pouch before sealing the zip, or transfer beans into an opaque airtight canister.",
      },
      {
        stepNumber: "03",
        title: "Skip the fridge for daily bags",
        detail:
          "Everyday refrigeration introduces condensation and kitchen odours. Room-temperature pantry storage is cleaner and more consistent.",
      },
    ],
    proTip:
      "Only grind what you need for the cup in front of you — whole beans hold their aroma significantly longer than pre-ground coffee.",
    relatedProductSlugs: ["house-blend", "decaf"],
    relatedGuideSlugs: ["choosing-your-grind-size", "better-espresso-at-home"],
  },
];

export function getBrewGuideBySlug(slug: string): BrewGuide | undefined {
  return BREW_GUIDES.find((g) => g.slug === slug);
}
