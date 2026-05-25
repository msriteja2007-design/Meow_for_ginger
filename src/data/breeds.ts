export interface BreedData {
  id: string;
  name: string;
  subtitle: string;
  emoji: string;
  imageColor: string; // for background styling
  personality: string;
  grooming: string;
  foodNeeds: string;
  healthIssues: string;
  careTips: string;
}

export const BREEDS_CATALOG: BreedData[] = [
  {
    id: "persian",
    name: "Persian",
    subtitle: "The fluffy, gentle royalty of cats",
    emoji: "🦁",
    imageColor: "from-pink-100 to-rose-200 text-rose-700",
    personality: "Sweet, quiet, and peaceful. Persians love lounging in sunny spots and prefer a tranquil environment. They are affectionate but selective with their attention.",
    grooming: "High maintenance. Requires daily brushing (15-20 min) to prevent matting and regular facial cleaning due to their flat profile and tear discharge.",
    foodNeeds: "Needs high-quality protein to support a thick coat. Kibble designed for flat faces (brachycephalic jaw shapes) makes it easier for them to pick up food.",
    healthIssues: "Polycystic Kidney Disease (PKD), progressive retinal atrophy, breathing difficulties due to flat face (brachycephaly), and tearing issues.",
    careTips: "Keep strictly indoors. Clean tear stains daily with a damp cloth. Run a pet-safe fountain as they can struggle to drink from shallow bowls."
  },
  {
    id: "orange-tabby",
    name: "Orange Tabby (Marmalade)",
    subtitle: "The chaotic, lovable class-clown",
    emoji: "🐈",
    imageColor: "from-amber-100 to-orange-200 text-orange-700",
    personality: "Incredibly social, affectionate, and famously vocal. Many owners report they have 'one shared braincell' due to their adventurous, comical, and highly trusting nature.",
    grooming: "Low to moderate. A simple weekly brush keeps their coat clean. They are generally self-sufficient groomers.",
    foodNeeds: "Prone to overeating and kitty obesity! They love treats. Controlled portions and active puzzle feeders are highly recommended to balance their appetite.",
    healthIssues: "Diabetes mellitus (often related to obesity), urinary crystals, and gingivitis. Orange cats may also get freckles on their nose/lips as they age!",
    careTips: "Engage in active play sessions regularly. Keep them mentally stimulated so they don't break into food cabinets. Monitor daily calorie logs."
  },
  {
    id: "siamese",
    name: "Siamese",
    subtitle: "The vocal, elegant intellectual",
    emoji: "🎭",
    imageColor: "from-blue-50 to-indigo-150 text-indigo-700",
    personality: "Highly intelligent, talkative, and intensely loyal. They will chat with you all day and follow you room to room. Siamese cats easily get bored, lonely, and depressed if ignored.",
    grooming: "Very low. Short, fine hair that only needs light grooming once a week. They stay exceptionally clean on their own.",
    foodNeeds: "Active cats that need high-protein diets to maintain their athletic, lean build. L-carnitine supplements can help support sleek muscle mass.",
    healthIssues: "Amyloidosis (liver/kidney disease), bronchial asthma, squinty eyes (strabismus) in some lines, and dental health risks.",
    careTips: "Provide vertical cat trees, interactive puzzle toys, and companion pets if you spend long hours away from home. Teach them tricks—they love clicker training!"
  },
  {
    id: "maine-coon",
    name: "Maine Coon",
    subtitle: "The gentle giant and expert climber",
    emoji: "🦣",
    imageColor: "from-stone-100 to-amber-200 text-stone-700",
    personality: "Large, friendly, and dog-like. They get along splendidly with children, dogs, and other cats. They love water, chirping, and being part of family activities.",
    grooming: "Moderate to high. Thick double-coat that needs thorough combing 3 times a week to prevent knots under their armpits and belly. Tail grooming is also essential.",
    foodNeeds: "They take 3-5 years to reach full size! They need nutrient-dense kitten food longer than average cats, followed by joint-supporting adult kibble.",
    healthIssues: "Hypertrophic Cardiomyopathy (HCM) (heart disease), hip dysplasia, spinal muscular atrophy, and dental tartar.",
    careTips: "Provide extra-large litter boxes and heavy, sturdy scratchers. Maine Coons are heavy jumpers, so build solid, wall-mounted ledges to keep them occupied."
  },
  {
    id: "bengal",
    name: "Bengal",
    subtitle: "The wild-looking leopard in a miniature suit",
    emoji: "🐆",
    imageColor: "from-yellow-100 to-amber-200 text-amber-800",
    personality: "Hyperactive, confident, curious, and athletic. Bengals are extremely trainable, love water, and possess wild predator-like curiosity. If bored, they may turn on faucets or open cupboards.",
    grooming: "Very low. Sleek, glittery short coat that sheds minimally and needs brief brushing once a week.",
    foodNeeds: "Requires a high proportion of real meat or moist canned food. High protein formulas are essential to support their endless energy burns.",
    healthIssues: "Progressive Retinal Atrophy (PRA), heart disease (HCM), erythrocyte pyruvate kinase deficiency, and sensitive stomachs.",
    careTips: "Buy a cat running wheel! They require significant space to stretch and leap. Offer water-play opportunities (cups, shallow tubs) and plenty of high perches."
  },
  {
    id: "ragdoll",
    name: "Ragdoll",
    subtitle: "The floppy, affectionate lap-cloud",
    emoji: "🧸",
    imageColor: "from-sky-100 to-blue-200 text-sky-800",
    personality: "Unbelievably laid-back, affectionate, and sweet. They literally go limp like a ragdoll when you hold them. They prefer playing low to the ground and love snuggling on your lap.",
    grooming: "Moderate. Silky coat that doesn't mat easily, but a soft-pinned brush 2 times a week keeps them fluffy and prevents any hairball buildup.",
    foodNeeds: "Slow-growing breed that needs a balanced diet to prevent visceral belly fat. High moisture diet is optimal for urinary health.",
    healthIssues: "Hypertrophic Cardiomyopathy (HCM), bladder stones, and feline infectious peritonitis predisposition.",
    careTips: "Do not let them roam outdoors unsupervised—they are too trusting and lack defense instincts. Keep play toys low as they prefer ground-level hunting."
  },
  {
    id: "indian-indie",
    name: "Indian / Indie Cat (Billi)",
    subtitle: "The super-resilient, street-smart survivalist",
    emoji: "🎯",
    imageColor: "from-emerald-50 to-teal-150 text-teal-800",
    personality: "Independently loving, hyper-alert, and incredibly resilient. They have highly refined instincts and are incredibly adaptable, capable of being cuddly indoor companions or active guardians.",
    grooming: "Minimal. Very short coat adapted to warmer climates. Self-grooms efficiently, needs a bath only if they get exceptionally dusty.",
    foodNeeds: "Extremely hardy and versatile eaters. High-quality animal protein with plenty of fresh liquids. Often love fish or cooked unsalted chicken broth.",
    healthIssues: "Rarely have genetic issues due to natural genetic diversity. Watch for local parasite exposure, dehydration in hot summers, or ear mites.",
    careTips: "Provide fresh, cool water in multiple spots. They are agile sprinters and love exploring shadows, so cardboard boxes and laser toys keep them delighted."
  }
];
