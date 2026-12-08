import { DualZoneRecipe, ProteinSource, VeggieSide } from './types';

export const dualZoneRecipes: DualZoneRecipe[] = [
  {
    cookingFunction: 'Sear/Sauté, then Braise',
    cuisine: 'Indian',
    id: 'tikka-masala',
    method: [
      'Sauté the onion, garlic, ginger and spices in both pots for 4 min, then add the tomatoes.',
      'Add the chicken to Pot A and Braise for 25 min. Add the tofu and paneer to Pot B for the last 12 min.',
      'Turn off the heat, stir 1/4 cup yogurt into each pot and serve over rice.',
    ],
    name: 'Tikka Masala',
    nutrition: {
      potA: {
        calories: 475,
        carbs: 46,
        fat: 13,
        protein: 41,
      },
      potB: {
        calories: 505,
        carbs: 39,
        fat: 25,
        protein: 31,
      },
    },
    potA: {
      ingredients: [
        '12 oz boneless chicken thighs, cubed',
        '3/4 cup cooked basmati per serving',
      ],
      protein: 'Chicken',
    },
    potB: {
      ingredients: [
        '4 oz paneer + 6 oz super-firm tofu, cubed',
        '1/2 cup cooked basmati per serving',
      ],
      protein: 'Paneer + tofu',
    },
    shared: [
      '1 tbsp oil, 1 onion (diced), 4 garlic cloves, 1 tbsp grated ginger',
      '2 tsp garam masala, 1 tsp cumin, 1 tsp smoked paprika',
      '1 can (14 oz) crushed tomatoes',
      '1/2 cup plain nonfat Greek yogurt, stirred in at the end',
    ],
    side: 'Garlicky spinach',
    time: '40 min',
  },
  {
    cookingFunction: 'Sear/Sauté, then Slow Cook (High 3 hr or Low 6 hr)',
    cuisine: 'Tex-Mex',
    id: 'smoky-chili',
    method: [
      'Brown the turkey in Pot A. Sauté the onion and pepper in both pots.',
      "Add the rest of each pot's ingredients and Slow Cook.",
      'Top each bowl with Greek yogurt in place of sour cream, plus scallions and cilantro.',
    ],
    name: 'Smoky Chili',
    nutrition: {
      potA: {
        calories: 555,
        carbs: 34,
        fat: 22,
        protein: 50,
      },
      potB: {
        calories: 365,
        carbs: 51,
        fat: 3,
        protein: 32,
      },
    },
    potA: {
      ingredients: [
        '10 oz 93% lean ground turkey',
        '1 cup kidney beans',
        '1 oz cheddar per bowl',
      ],
      protein: 'Turkey',
    },
    potB: {
      ingredients: [
        '1/2 cup dry TVP + an extra 1/2 cup broth',
        '1 cup kidney beans + 1/2 cup black beans',
      ],
      protein: 'TVP + three bean',
    },
    shared: [
      '1 onion, 1 bell pepper, 3 garlic cloves',
      '1 can (14 oz) fire-roasted tomatoes, 1 cup broth',
      '2 tbsp chili powder, 2 tsp cumin, 1 tsp smoked paprika, 1 chipotle in adobo (minced)',
      '1/4 cup Greek yogurt per bowl, scallions, cilantro',
    ],
    side: 'Already packed with vegetables. Add a quick slaw for crunch.',
    time: '15 min hands-on',
  },
  {
    cookingFunction: 'Stir Fry',
    cuisine: 'Mexican',
    id: 'fajita-bowls',
    method: [
      'Toss each protein with half the seasoning.',
      'Stir Fry the chicken for 6–8 min until it reaches 165°F. Stir Fry the seitan for 4–5 min until crisp at the edges.',
      'Add the peppers and onions for the last 4 min, squeeze lime over, and build the bowls.',
    ],
    name: 'Fajita Bowls',
    nutrition: {
      potA: {
        calories: 645,
        carbs: 70,
        fat: 14,
        protein: 59,
      },
      potB: {
        calories: 525,
        carbs: 64,
        fat: 12,
        protein: 39,
      },
    },
    potA: {
      ingredients: [
        '12 oz chicken breast, thinly sliced',
        '3/4 cup cooked rice per bowl',
      ],
      protein: 'Chicken',
    },
    potB: {
      ingredients: [
        '8 oz seitan, sliced into strips',
        '1/2 cup cooked rice per bowl',
      ],
      protein: 'Seitan',
    },
    shared: [
      '2 bell peppers + 1 onion, sliced',
      '2 tbsp fajita seasoning, juice of 1 lime, 2 tsp oil',
      'Per bowl: 1/2 cup black beans, salsa, 1/4 cup Greek yogurt, 1/4 avocado',
    ],
    side: 'Already in the bowl',
    time: '20 min',
  },
  {
    cookingFunction: 'Sear/Sauté, then Braise',
    cuisine: 'Thai',
    id: 'thai-red-curry',
    method: [
      'Fry the curry paste in both pots for 1 min, then add the coconut milk, broth and vegetables.',
      'Add the tofu and edamame to Pot B and simmer for 10 min.',
      'Add the shrimp to Pot A for only the last 4 min. Finish with lime and basil.',
    ],
    name: 'Thai Red Curry',
    nutrition: {
      potA: {
        calories: 420,
        carbs: 47,
        fat: 8,
        protein: 39,
      },
      potB: {
        calories: 480,
        carbs: 46,
        fat: 19,
        protein: 31,
      },
    },
    potA: {
      ingredients: [
        '12 oz peeled shrimp + 1 tsp fish sauce',
        '3/4 cup jasmine rice per serving',
      ],
      protein: 'Shrimp',
    },
    potB: {
      ingredients: [
        '8 oz super-firm tofu, cubed, + 1 cup shelled edamame + 1 tsp soy sauce',
        '1/2 cup jasmine rice per serving',
      ],
      protein: 'Tofu + edamame',
    },
    shared: [
      '3 tbsp red curry paste (Thai Kitchen is vegetarian, while many brands contain shrimp)',
      '1 can (13.5 oz) light coconut milk + 1/2 cup broth',
      '1 red bell pepper, 1 zucchini, 1 tsp brown sugar, lime, Thai basil',
    ],
    side: 'Garlic-ginger bok choy',
    time: '25 min',
  },
  {
    cookingFunction: 'Mixed Rice',
    cuisine: 'Greek',
    id: 'greek-lemon-rice',
    method: [
      'Sauté the onion and garlic. Sear the chicken in Pot A for 3 min per side.',
      "Add the rice, broth, oregano, lemon and each pot's protein, then run Mixed Rice.",
      'Stir in the spinach and tomatoes to wilt. Top with feta and tzatziki.',
    ],
    name: 'Greek Lemon Rice',
    nutrition: {
      potA: {
        calories: 535,
        carbs: 42,
        fat: 19,
        protein: 48,
      },
      potB: {
        calories: 500,
        carbs: 57,
        fat: 14,
        protein: 36,
      },
    },
    potA: {
      ingredients: [
        '12 oz chicken thighs',
        '1/2 cup dry rice',
      ],
      protein: 'Chicken',
    },
    potB: {
      ingredients: [
        '6 oz seitan + 1 cup chickpeas',
        '1/3 cup dry rice',
      ],
      protein: 'Seitan + chickpeas',
    },
    shared: [
      '1 tbsp olive oil, 1 small onion, 3 garlic cloves, 2 tsp oregano',
      'Zest and juice of 1 lemon, broth to the Mixed Rice line',
      '2 handfuls spinach, 1 cup cherry tomatoes',
      'Tzatziki: 1/2 cup Greek yogurt, grated cucumber, garlic, dill, lemon. Plus 2 oz feta, split.',
    ],
    side: 'Kachumber salad',
    time: '35 min',
  },
  {
    cookingFunction: 'Sear/Sauté, then Braise (30 min) or Slow Cook Low (4 hr)',
    cuisine: 'Italian',
    id: 'bolognese',
    method: [
      'Brown the beef and Beyond Beef in their pots, breaking each into crumbles.',
      'Add the soffritto, tomato paste, tomatoes and seasoning, then Braise.',
      'Toss with the pasta and Parmesan.',
    ],
    name: 'Bolognese',
    nutrition: {
      potA: {
        calories: 670,
        carbs: 77,
        fat: 19,
        protein: 43,
      },
      potB: {
        calories: 540,
        carbs: 53,
        fat: 22,
        protein: 36,
      },
    },
    potA: {
      ingredients: [
        '10 oz 90% lean ground beef',
        '3 oz dry spaghetti per serving',
      ],
      protein: 'Lean beef',
    },
    potB: {
      ingredients: [
        '8 oz Beyond Beef',
        '2 oz dry chickpea pasta (Banza) per serving',
      ],
      protein: 'Beyond Beef',
    },
    shared: [
      '1 tbsp olive oil, 1 onion, 1 carrot, 1 celery stalk (finely diced), 4 garlic cloves',
      '2 tbsp tomato paste, 1 can (28 oz) crushed tomatoes',
      '1 tsp Italian seasoning, a splash of red wine or balsamic',
      '1 tbsp Parmesan per serving. Boil the pasta on the stove.',
    ],
    side: 'Lemony asparagus',
    time: '45 min',
  },
  {
    cookingFunction: 'Stir Fry',
    cuisine: 'Japanese',
    id: 'teriyaki-stir-fry',
    method: [
      'Stir Fry each protein in 1 tsp oil until browned.',
      'Add the vegetables to both pots and cook for 3–4 min.',
      'Pour in the sauce and cook for 1–2 min until glossy.',
    ],
    name: 'Teriyaki Stir Fry',
    nutrition: {
      potA: {
        calories: 505,
        carbs: 57,
        fat: 10,
        protein: 48,
      },
      potB: {
        calories: 530,
        carbs: 59,
        fat: 20,
        protein: 33,
      },
    },
    potA: {
      ingredients: [
        '12 oz chicken breast, sliced',
        '3/4 cup brown rice per serving',
      ],
      protein: 'Chicken',
    },
    potB: {
      ingredients: [
        '8 oz tempeh, cubed and steamed for 10 min first, + 1/2 cup edamame',
        '1/2 cup brown rice per serving',
      ],
      protein: 'Tempeh + edamame',
    },
    shared: [
      'Sauce: 1/4 cup low-sodium soy sauce, 2 tbsp mirin, 1 tbsp honey or maple, 1 tbsp rice vinegar, 2 garlic cloves, 1 tbsp ginger, 1 tsp cornstarch',
      '2 cups broccoli florets, 1 cup snap peas, 1 sliced carrot',
    ],
    side: 'Already in the stir fry',
    time: '25 min',
  },
  {
    cookingFunction: 'Hotpot',
    cuisine: 'Korean',
    id: 'korean-hot-pot',
    method: [
      'Bring both broths to a simmer on Hotpot.',
      'Add the vegetables and tofu first. Swish the beef for 30–60 sec and cook the shrimp for 2–3 min.',
      'Crack the eggs in at the end to poach.',
    ],
    name: 'Korean Hot Pot',
    nutrition: {
      potA: {
        calories: 560,
        carbs: 43,
        fat: 19,
        protein: 54,
      },
      potB: {
        calories: 465,
        carbs: 27,
        fat: 23,
        protein: 38,
      },
    },
    potA: {
      ingredients: [
        '8 oz thinly sliced sirloin + 6 oz shrimp + 2 eggs',
        '2 oz glass noodles',
      ],
      protein: 'Sirloin + shrimp',
    },
    potB: {
      ingredients: [
        '8 oz super-firm tofu + 1 cup edamame + 2 eggs',
      ],
      protein: 'Tofu + egg',
    },
    shared: [
      'Broth: 6 cups vegetable broth, 2 tbsp gochujang, 1 tbsp soy sauce, 3 garlic cloves, 1 piece kombu (optional)',
      'Napa cabbage, shiitake and enoki mushrooms, baby bok choy, scallions',
      'Dipping sauce: soy sauce, rice vinegar, sesame oil, chili flakes',
    ],
    side: 'Already in the broth',
    time: '25 min, at the table',
  },
  {
    cookingFunction: 'Bake (350°F, about 25 min)',
    cuisine: 'Mexican',
    id: 'enchilada-bake',
    method: [
      'Brown the plant-based ground in Pot B, set it aside and wipe the pot.',
      'Layer each pot like lasagna: sauce, 2 tortillas, filling, cheese, then repeat.',
      'Bake, then top with Greek yogurt and cilantro.',
    ],
    name: 'Enchilada Bake',
    nutrition: {
      potA: {
        calories: 470,
        carbs: 41,
        fat: 11,
        protein: 54,
      },
      potB: {
        calories: 550,
        carbs: 58,
        fat: 18,
        protein: 39,
      },
    },
    potA: {
      ingredients: [
        '10 oz cooked shredded chicken breast + 1/2 cup black beans',
      ],
      protein: 'Chicken',
    },
    potB: {
      ingredients: [
        '6 oz Impossible or Beyond ground, browned with 1 tsp taco seasoning',
        '1 cup black beans',
      ],
      protein: 'Plant-based ground + black beans',
    },
    shared: [
      '1 can (10 oz) red enchilada sauce',
      '8 corn tortillas (4 per pot)',
      '4 oz part-skim mozzarella (2 oz per pot)',
      '1/4 cup Greek yogurt per serving, cilantro',
    ],
    side: 'Street corn–style zucchini',
    time: '40 min',
  },
  {
    cookingFunction: 'Sear/Sauté, then Braise or Steam with the lid on',
    cuisine: 'North African',
    id: 'shakshuka',
    method: [
      'Sauté the vegetables and spices in both pots, add the tomatoes, then the sausage (A) or chickpeas (B).',
      'Simmer for 10 min, make wells and crack in the eggs. Pour the egg whites around them in Pot B.',
      'Lid on for 6–8 min until the whites set. Top with feta and herbs.',
    ],
    name: 'Shakshuka',
    nutrition: {
      potA: {
        calories: 570,
        carbs: 36,
        fat: 31,
        protein: 37,
      },
      potB: {
        calories: 565,
        carbs: 57,
        fat: 22,
        protein: 35,
      },
    },
    potA: {
      ingredients: [
        '2 links chicken sausage, sliced',
        '4 eggs',
      ],
      protein: 'Chicken sausage',
    },
    potB: {
      ingredients: [
        '1 cup chickpeas',
        '4 eggs + 1/2 cup liquid egg whites',
      ],
      protein: 'Extra eggs + chickpeas',
    },
    shared: [
      '1 tbsp olive oil, 1 onion, 1 red bell pepper, 3 garlic cloves',
      '1 tbsp harissa, 1 tsp cumin, 1 tsp paprika, 1 can (28 oz) crushed tomatoes',
      '1 oz feta + 1/2 whole-wheat pita per serving, parsley',
    ],
    side: 'Garlicky spinach',
    time: '30 min',
  },
  {
    cookingFunction: 'Sear/Sauté, then Pasta',
    cuisine: 'Italian',
    id: 'pesto-pasta',
    method: [
      'Sear the chicken in Pot A until it reaches 165°F, then set it aside and slice.',
      'Run Pasta in both pots. Edamame pasta is ready in 5–7 min, so check it early. Drain, keeping a splash of water.',
      'Toss with the pesto, tomatoes, spinach and Parmesan, then add the beans or chicken.',
    ],
    name: 'Pesto Pasta',
    nutrition: {
      potA: {
        calories: 615,
        carbs: 63,
        fat: 20,
        protein: 54,
      },
      potB: {
        calories: 415,
        carbs: 36,
        fat: 18,
        protein: 34,
      },
    },
    potA: {
      ingredients: [
        '10 oz chicken breast',
        '6 oz protein pasta (e.g., Barilla Protein+)',
      ],
      protein: 'Chicken',
    },
    potB: {
      ingredients: [
        '4 oz edamame pasta',
        '1/2 cup cannellini beans',
      ],
      protein: 'Edamame pasta + white beans',
    },
    shared: [
      '6 tbsp basil pesto (3 per pot)',
      '1 cup cherry tomatoes (halved), 2 big handfuls spinach',
      '4 tbsp Parmesan (2 per pot), lemon zest',
    ],
    side: 'Lemony asparagus',
    time: '25 min',
  },
  {
    cookingFunction: 'Sear/Sauté, then Braise',
    cuisine: 'Moroccan',
    id: 'moroccan-tagine',
    method: [
      'Brown the chicken in Pot A. Sauté the onion, garlic and spice in both pots.',
      'Add the carrots, tomatoes, broth, apricots and each protein. Braise for 30 min, with Pot B going in 10 min later.',
      'Stir in the olives and lemon, then top with cilantro.',
    ],
    name: 'Moroccan Tagine',
    nutrition: {
      potA: {
        calories: 530,
        carbs: 51,
        fat: 16,
        protein: 42,
      },
      potB: {
        calories: 470,
        carbs: 63,
        fat: 9,
        protein: 33,
      },
    },
    potA: {
      ingredients: [
        '12 oz chicken thighs',
        '3/4 cup cooked whole-wheat couscous + 1 tbsp toasted almonds per serving',
      ],
      protein: 'Chicken',
    },
    potB: {
      ingredients: [
        '6 oz seitan (chunked) + 1 cup chickpeas',
        '1/3 cup cooked whole-wheat couscous per serving',
      ],
      protein: 'Seitan + chickpeas',
    },
    shared: [
      '2 tsp olive oil, 1 onion, 3 garlic cloves, 1 tbsp ras el hanout',
      '2 carrots (chunked), 1/2 cup diced tomatoes, 1 cup broth',
      '6 dried apricots (quartered), 8 green olives, lemon juice, cilantro',
      '1/4 cup Greek yogurt per serving',
    ],
    side: 'Charred green beans',
    time: '45 min',
  },
  {
    cookingFunction: 'Steam',
    cuisine: 'Japanese',
    id: 'miso-ginger-bowls',
    method: [
      'Brush the glaze over the salmon and tofu.',
      'Add about 1 cup water to each pot, set a heatproof rack or steamer basket inside, then add the protein and bok choy.',
      'Steam the salmon for 8–10 min until it flakes. Steam the tofu and edamame for 8 min.',
    ],
    name: 'Miso-Ginger Bowls',
    nutrition: {
      potA: {
        calories: 540,
        carbs: 47,
        fat: 22,
        protein: 38,
      },
      potB: {
        calories: 450,
        carbs: 45,
        fat: 17,
        protein: 34,
      },
    },
    potA: {
      ingredients: [
        '2 salmon fillets (5 oz each)',
        '3/4 cup brown rice per serving',
      ],
      protein: 'Salmon',
    },
    potB: {
      ingredients: [
        '8 oz super-firm tofu, cut into slabs, + 1 cup edamame',
        '1/2 cup brown rice per serving',
      ],
      protein: 'Tofu + edamame',
    },
    shared: [
      'Glaze: 2 tbsp white miso, 1 tbsp maple syrup, 1 tbsp rice vinegar, 1 tsp grated ginger, 1 tsp sesame oil',
      '4 baby bok choy, halved',
      'Scallions and sesame seeds',
    ],
    side: 'Sesame cucumber salad',
    time: '20 min',
  },
  {
    cookingFunction: 'Pasta, then Keep Warm',
    cuisine: 'American',
    id: 'buffalo-mac',
    method: [
      'Run Pasta in both pots and drain, keeping about 1/4 cup water.',
      'Switch to Keep Warm. Stir in the sauce and cheddar until melted, then fold in the chicken or seitan.',
      'Top with panko, extra hot sauce and scallions.',
    ],
    name: 'Buffalo Mac',
    nutrition: {
      potA: {
        calories: 810,
        carbs: 77,
        fat: 26,
        protein: 70,
      },
      potB: {
        calories: 545,
        carbs: 50,
        fat: 17,
        protein: 50,
      },
    },
    potA: {
      ingredients: [
        '6 oz elbow pasta',
        '10 oz cooked shredded chicken',
        '3 oz sharp cheddar + 2 tsp butter',
      ],
      protein: 'Chicken',
    },
    potB: {
      ingredients: [
        '4 oz chickpea elbows (Banza)',
        '6 oz seitan, chopped',
        '2 oz sharp cheddar',
      ],
      protein: 'Seitan',
    },
    shared: [
      "Sauce per pot: blend 1 cup low-fat cottage cheese, 1/2 cup Fairlife milk and 3 tbsp Frank's RedHot",
      '2 tbsp panko per serving, toasted in a dry skillet',
    ],
    side: 'Celery and carrot sticks, or a quick slaw',
    time: '25 min',
    treat: true,
  },
  {
    cookingFunction: 'Sear/Sauté, then Mixed Rice',
    cuisine: 'Cajun',
    id: 'jambalaya',
    method: [
      'Brown the meats in Pot A, and the tempeh and sausage in Pot B.',
      'Add the vegetables, tomatoes, seasoning, rice and broth to each pot, then run Mixed Rice.',
      'Stir the shrimp into Pot A for the last 5 min. Finish with scallions and hot sauce.',
    ],
    name: 'Jambalaya',
    nutrition: {
      potA: {
        calories: 480,
        carbs: 45,
        fat: 10,
        protein: 50,
      },
      potB: {
        calories: 455,
        carbs: 45,
        fat: 18,
        protein: 32,
      },
    },
    potA: {
      ingredients: [
        '8 oz chicken breast (cubed) + 1 chicken andouille link (sliced) + 4 oz shrimp',
        '1/2 cup dry rice',
      ],
      protein: 'Chicken, andouille + shrimp',
    },
    potB: {
      ingredients: [
        '6 oz tempeh (crumbled) + 1 plant sausage link (e.g., Field Roast)',
        '1/3 cup dry rice',
      ],
      protein: 'Tempeh + plant sausage',
    },
    shared: [
      '2 tsp oil, 1 onion, 1 green bell pepper, 2 celery stalks, 3 garlic cloves',
      '1 can (14 oz) diced tomatoes, 1 tbsp Cajun seasoning',
      'Broth to the Mixed Rice line',
    ],
    side: 'Charred green beans',
    time: '40 min',
  },
];

export const proteinToolkit: ProteinSource[] = [
  {
    bestFor: 'Fajitas, tagine, buffalo mac',
    name: "Seitan (e.g., Upton's, or homemade)",
    protein: '~21g',
    serving: '4 oz',
  },
  {
    bestFor: 'Curries, hot pot, steaming. No pressing needed',
    name: 'Super-firm tofu (e.g., Nasoya Super Firm)',
    protein: '~18g',
    serving: '4 oz',
  },
  {
    bestFor: 'Stir fry, jambalaya. Steam for 10 min first',
    name: 'Tempeh',
    protein: '~22g',
    serving: '4 oz',
  },
  {
    bestFor: 'Pesto pasta',
    name: 'Edamame pasta (e.g., Explore Cuisine)',
    protein: '~24g',
    serving: '2 oz dry',
  },
  {
    bestFor: 'Bolognese, mac',
    name: 'Chickpea pasta (e.g., Banza)',
    protein: '~11g',
    serving: '2 oz dry',
  },
  {
    bestFor: 'Bolognese, enchiladas',
    name: 'Plant-based ground (Beyond, Impossible)',
    protein: '~19–20g',
    serving: '4 oz',
  },
  {
    bestFor: 'Chili',
    name: 'TVP',
    protein: '~12g',
    serving: '1/4 cup dry',
  },
  {
    bestFor: 'Jambalaya',
    name: 'Plant sausage (e.g., Field Roast)',
    protein: '~23g',
    serving: '1 link',
  },
  {
    bestFor: 'Tikka masala',
    name: 'Paneer',
    protein: '~11g',
    serving: '2 oz',
  },
  {
    bestFor: 'A boost in Asian-style meals',
    name: 'Edamame, shelled',
    protein: '~9g',
    serving: '1/2 cup',
  },
  {
    bestFor: 'A fiber-rich boost',
    name: 'Chickpeas, black or kidney beans',
    protein: '~7–8g',
    serving: '1/2 cup',
  },
  {
    bestFor: 'Shakshuka, hot pot',
    name: 'Eggs / liquid egg whites',
    protein: '6g / 6g',
    serving: '1 egg / 1/4 cup',
  },
  {
    bestFor: 'A swap for sour cream, and tzatziki',
    name: 'Plain nonfat Greek yogurt',
    protein: '~5.5g',
    serving: '1/4 cup',
  },
  {
    bestFor: 'Blended into cheese sauce',
    name: 'Low-fat cottage cheese',
    protein: '~12g',
    serving: '1/2 cup',
  },
];

export const veggieSides: VeggieSide[] = [
  {
    calories: '~50',
    how: '1 tsp olive oil and 3 sliced garlic cloves for 1 min, then a 10 oz bag of spinach until wilted. Salt, chili flakes, lemon.',
    name: 'Garlicky spinach',
  },
  {
    calories: '~45',
    how: '1 tsp sesame oil, garlic and ginger. Add 4 halved baby bok choy and 2 tbsp water, cover for 3 min, then a splash of soy sauce.',
    name: 'Garlic-ginger bok choy',
  },
  {
    calories: '~50',
    how: '1 bunch asparagus in 1 tsp olive oil over high heat for 5–6 min, then lemon zest and juice.',
    name: 'Lemony asparagus',
  },
  {
    calories: '~60',
    how: '12 oz green beans in a hot dry pan for 4 min, then 1 tsp oil, garlic, salt and lemon for 2 min more.',
    name: 'Charred green beans',
  },
  {
    calories: '~70',
    how: '2 diced zucchini in 1 tsp oil until browned, then lime, chili powder, cilantro and 1 tbsp cotija.',
    name: 'Street corn–style zucchini',
  },
  {
    calories: '~35',
    how: 'Diced cucumber, tomato and red onion with lemon, salt, cumin and cilantro.',
    name: 'Kachumber salad (no cooking)',
  },
  {
    calories: '~40',
    how: 'Smashed cucumbers with rice vinegar, soy sauce, 1/2 tsp sesame oil, chili flakes and sesame seeds.',
    name: 'Sesame cucumber salad (no cooking)',
  },
  {
    calories: '~40',
    how: 'Bagged slaw mix with Greek yogurt, lime and salt. Add hot sauce for the buffalo mac.',
    name: 'Quick slaw (no cooking)',
  },
];
