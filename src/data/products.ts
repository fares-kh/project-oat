export interface NutritionInfo {
  energy_kcal: number;
  energy_kj: number;
  fat_g: number;
  saturates_g: number;
  carbs_g: number;
  sugars_g: number;
  fibre_g: number;
  protein_g: number;
  salt_g: number;
}

export interface Product {
  id: string;
  name: string;
  price: number;
  description: string;
  image: string;
  monthlySpecial?: boolean;
  exclusiveDelivery?: boolean;
  availableFrom?: string;
  availableUntil?: string;
  isSignature?: boolean; // If true, pre-made bowl with optional extras only
  ingredients: string;
  nutrition?: NutritionInfo;
  nutritionVariants?: { label: string; nutrition: NutritionInfo }[];
}

export interface OatSoaking {
  id: string;
  name: string;
  isGlutenFree?: boolean;
}

export interface Topping {
  id: string;
  name: string;
  category: 'fresh-fruit' | 'spreads' | 'crunch-factor' | 'fibre-boost' | 'sweet-touch' | 'extras';
  price?: number; // Optional price, for extras
}

export const oatSoakingOptions: OatSoaking[] = [
  { id: 'dairy-yoghurt', name: 'Dairy Greek yoghurt' },
  { id: 'coconut-yoghurt', name: 'Plant-based coconut yoghurt', isGlutenFree: true }
];

export const toppingOptions: Topping[] = [
  { id: 'banana', name: 'Banana', category: 'fresh-fruit' },
  { id: 'strawberry', name: 'Strawberry', category: 'fresh-fruit' },
  { id: 'apple', name: 'Apple', category: 'fresh-fruit' },
  { id: 'raspberry', name: 'Raspberry', category: 'fresh-fruit' },
  
  { id: 'peanut-butter', name: 'Peanut butter', category: 'spreads' },
  { id: 'almond-butter', name: 'Almond butter', category: 'spreads' },
  { id: 'nutella', name: 'Nutella', category: 'spreads' },
  
  { id: 'cacao-nibs', name: 'Cacao nibs', category: 'crunch-factor' },
  { id: 'granola', name: 'Homemade granola', category: 'crunch-factor' },
  
  { id: 'chia-seeds', name: 'Chia seeds', category: 'fibre-boost' },
  { id: 'goji-berries', name: 'Goji berries', category: 'fibre-boost' },
  { id: 'mixed-seeds', name: 'Mixed seeds', category: 'fibre-boost' },
  
  { id: 'honey', name: 'Honey', category: 'sweet-touch' },
  { id: 'cinnamon', name: 'Cinnamon', category: 'sweet-touch' },
  { id: 'dark-choc-chips', name: 'Dark Choc Chips', category: 'sweet-touch' },
  
  { id: 'protein-vanilla', name: 'Protein powder (vanilla)', category: 'extras', price: 1.00 },
  { id: 'protein-chocolate', name: 'Protein powder (chocolate)', category: 'extras', price: 1.00 },
  { id: 'matcha-powder', name: 'Matcha powder', category: 'extras', price: 1.00 }
];

export const toppingCategories = [
  { id: 'fresh-fruit', name: 'Fresh Fruit' },
  { id: 'spreads', name: 'Spreads' },
  { id: 'crunch-factor', name: 'Crunch Factor' },
  { id: 'fibre-boost', name: 'Fibre Boost' },
  { id: 'sweet-touch', name: 'Sweet Touch' },
  { id: 'extras', name: 'Extras - £1' }
];

export const products: Product[] = [
  {
    id: 'blueberry-cheesecake',
    name: 'Blueberry Cheesecake',
    price: 5.95,
    description: "Blueberry soaked oats. Topped with a cheesecake drizzle, blueberry compote & biscuit crumble",
    image: '/blueberry.png',
    isSignature: true,
    ingredients: 'Reduced fat soft cheese (26%) (MILK, Salt, Stabilisers: Guar Gum, Carrageenan; Citrus Fibre.), Frozen blueberries (22%), Greek yoghurt (18%) (MILK), OAT milk (13%) (Water, wholegrain OAT flakes, Sunflower Oil, Calcium Carbonate, Sea Salt, Ribofavin (Vitamin B2), Vitamin B12, Vitamin D), OATS (12%), digestive biscuit (4%) (WHEAT Flour, Calcium Carbonate, Iron, Niacin, Thiamin, Palm Oil, Wholemeal WHEAT Four, Sugar, Raising Agents: Sodium Carbonates, Ammonium Carbonates, Partially Inverted Sugar Syrup, Salt), honey (3%), vanilla extract (invert sugar syrup, vanilla extract, water, partially inverted sugar syrup). Made in a kitchen that also handles: gluten, eggs, fish, lupin, milk, peanuts, sesame, soya, sulphur dioxide/sulphites, and tree nuts.',
    nutrition: { energy_kcal: 508, energy_kj: 2126, fat_g: 18, saturates_g: 9, carbs_g: 60, sugars_g: 27, fibre_g: 6, protein_g: 24, salt_g: 1.1 },
  },
  {
    id: 'sticky-toffee',
    name: 'Sticky Toffee',
    price: 5.95,
    description: "Date soaked oats, made with oat milk & Greek yoghurt. Topped with banana, cacao nibs, greek yoghurt & chopped dates.",
    image: '/sticky-toffee.png',
    isSignature: true,
    ingredients: 'OAT milk (37%) (Water, wholegrain OAT flakes, Sunflower Oil, Calcium Carbonate, Sea Salt, Ribofavin (Vitamin B2), Vitamin B12, Vitamin D), Greek yoghurt (19%) (MILK), OATS (16%), Pitted dogleg nour dates (12%), Banana (11%), chia [salvia hispanica] seeds, cocoa nibs [theobroma cacao], lemon juice (lemon Juice from Concentrate [Water, Concentrated Lemon Juice], Lemon Oil, Preservative (Potassium METABISULPHITE)). May contain: Almonds, Brazil nuts, cashews, hazelnuts, macadamia nuts, pecan nuts, pistachio nuts, walnuts, peanuts & sesame. Made in a kitchen that also handles: gluten, eggs, fish, lupin, milk, peanuts, sesame, soya, sulphur dioxide/sulphites, and tree nuts.',
    nutrition: { energy_kcal: 464, energy_kj: 1941, fat_g: 7, saturates_g: 2, carbs_g: 76, sugars_g: 35, fibre_g: 11, protein_g: 17, salt_g: 0.31 },
  },
  {
    id: 'apple-of-my-eye',
    name: 'Apple of My Eye',
    price: 5.95,
    description: "Apple & cinnamon soaked oats made with oat milk & Greek yoghurt. Topped with sliced apple, peanut butter, homemade granola & mixed seeds.",
    image: '/apple-of-my-eye.png',
    isSignature: true,
    availableUntil: '2026-12-31',
    ingredients: 'Greek yoghurt (24%) (MILK), Apple (22%), Apple juice (18%), OAT milk (14%) (Water, wholegrain OAT flakes, Sunflower Oil, Calcium Carbonate, Sea Salt, Ribofavin (Vitamin B2), Vitamin B12, Vitamin D), OATS (9%), Granola (4%) (OAT Flakes, ALMONDS, CASHEWS, HAZELNUTS, WALNUTS, pumpkin seeds, sunflower seeds, golden linseeds, hemp seeds, pumpkin seeds, partially inverted sugar syrup, pink rock salt crystals & ground cinnamon (cassia)), PEANUT butter (5%) (roasted PEANUTS), honey, cinnamon (cassia), salt, chia [salvia hispanica] seeds, lemon juice (lemon Juice from Concentrate [Water, Concentrated Lemon Juice], Lemon Oil, Preservative (Potassium METABISULPHITE)). May contain: Brazil nuts, macadamia nuts, pecan nuts, pistachio nuts & sesame. Made in a kitchen that also handles: gluten, eggs, fish, lupin, milk, peanuts, sesame, soya, sulphur dioxide/sulphites, and tree nuts.',
    nutrition: { energy_kcal: 550, energy_kj: 2301, fat_g: 20, saturates_g: 2, carbs_g: 67, sugars_g: 33, fibre_g: 10, protein_g: 23, salt_g: 0.42 },
  },
  {
    id: 'jam-dodger',
    name: 'Jam Dodger',
    price: 5.95,
    description: "Raspberry-soaked oats. Topped with raspberry jam, shortbread crumble and a min jam dodger biscuit",
    image: '/jam-dodger.png',
    availableFrom: '2026-05-08',
    isSignature: true,
    ingredients: 'Soft cheese (19.2%) (Reduced Fat Soft Cheese (MILK), Salt, Stabilisers: Guar Gum, Carrageenan; Citrus Fibre), OAT milk (17.4%) (Water, fermented wholegrain OAT flakes, sunflower oil, calcium citrates, sea salt, riboflavin, vitamin D, vitamin B12, calcium carbonate, vitamin B2, rapeseed oil, acidity regulators: potassium phosphates, diphosphates, triphosphates), Greek yoghurt (17.4%) (Natural yoghurt (MILK), yoghurt cultures (l. bulgarians, s. thermophiles)), OATS (15.7%), Raspberry jam (17.4%) (Ammonium Carbonates, Sodium Carbonates; Salt, Flavouring), Frozen raspberries (7%), shortbread (WHEAT Flour, Calcium Carbonate, Iron, Niacin, Thiamin, butter (MILK), Sugar, Confour, Salt), jam biscuit (WHEAT Flour, Calcium Carbonate, Iron. Niacin, Thiamin, Glucose-Fructose Syrup, Apple Extract (contains SULPHITES), Sugar, Concentrated Apple Puree, Humectant: Glycerol; gelling Agent: Pectins; Acidity Regulator: Sodium Citrates; Flavouring, Colour: Anthocyanins; Acid: Citric Acid, Sugar, Palm Oil, Rapseed Oil, Partially Inverted Sugar Syrup, Raising Agents: Ammonium Carbonates, Sodium Carbonates; Salt, Flavouring), vanilla extract (invert sugar syrup, vanilla extract, water, partially inverted sugar syrup). ',
    nutrition: { energy_kcal: 548, energy_kj: 2293, fat_g: 15, saturates_g: 7, carbs_g: 81, sugars_g: 37, fibre_g: 7, protein_g: 17, salt_g: 0.69 },
  },
  {
    id: 'lemon-and-white-chocolate',
    name: 'Lemon & White Chocolate Oat Bowl',
    price: 5.95,
    description: "Lemon & white chocolate soaked oats mixed with chia seeds. Topped with protein yoghurt, white chocolate drops, crumbled biscuit & lemon drizzle.",
    image: '/monthly-special-june.png',
    isSignature: true,
    ingredients: 'Greek yogurt (28.4%) (0% Fat natural Greek yogurt (MILK)), Soft cheese (25.2%) (Reduced Fat Soft Cheese (MILK), Salt, Stabilisers: Guar Gum, Carrageenan; Citrus Fibre), OAT milk (22.1%) (water, OATS, rapeseed oil, calcium carbonate, acidity regulator (dipotassium phosphate), salt, vitamins (B2, D, B12), potassium iodide), OATS (14.2%), Lemon sauce (2.5%) (Sugar, Reconstituted Skimmed MILK, Water, Humectant (Glycerol), Glucose Syrup, Reconstituted EGG Yolk, Modified Starch, Sicilian Lemon Juice from Concentrate (1.5%), Acidity Regulator (Citric Acid), Stabilisers (Guar Gum, Xanthan Gum), Salt, Sicilian Lemon Oil, Preservative (Sorbic Acid), Colour (Lutein)), White chocolate chips (2.2%) (Sugar, Cocoa Butter, Dried Whole MILK, Whey Powder (MILK), Emulsifier (SOYA Lecithins), Digestive biscuit (2.2%) (WHEAT Flour (WHEAT Flour, Calcium Carbonate, Folic Acid, Iron, Niacin, Thiamin), Palm Oil, Sugar, Wholemeal WHEAT Flour, Partially Inverted Sugar Syrup, Salt, Raising Agents: Sodium Carbonates, Ammonium Carbonates; Cane Molasses), Chia seeds (1.6%) [salvia hispanica], protein powder (1.6%) (WHEY protein concentrate (MILK), flavouring, thickener (xanthan gum), emulsifier (sunflower lecithin), sweetener (sucralose)), White chocolate flavouring (Water, Sweetener (Sucralose), Flavouring, Colour (Plain Caramel)), Lemon natural extract (Vegetable Oil (Rapeseed), Lemon Extract). May contain: peanuts, nuts & sesame Made in a kitchen that also handles: gluten, eggs, fish, lupin, milk, peanuts, sesame, soya, sulphur dioxide/sulphites, and tree nuts.',
    nutrition: { energy_kcal: 524, energy_kj: 2192, fat_g: 19, saturates_g: 9, carbs_g: 57, sugars_g: 20, fibre_g: 7, protein_g: 27, salt_g: 0.98 },
  },
  {
    id: 'monthly-special-september',
    name: 'The Nutty One',
    price: 5.95,
    description: "Peanut flavoured oats soaked in oat milk, Greek yoghurt & chia seeds. Topped with a yoghurt layer, crushed peanuts and a dark chocolate roof.",
    image: '/monthly-special-september.png',
    isSignature: true,
    availableFrom: '2026-09-01',
    availableUntil: '2026-09-30',
    ingredients: 'Greek yoghurt (33%) (0% Fat natural Greek yogurt (MILK)), Soft cheese (22%) (Reduced Fat Soft Cheese (MILK), Salt, Stabilisers: Guar Gum, Carrageenan; Citrus Fibre), OAT milk (16%) (OAT base (water, OATS), rapeseed oil, calcium carbonate, acidity regulator (dipotassium phosphate), salt, vitamins (B2, D, B12), potassium iodide), OATS (11%), Dark chocolate (6%) (Cocoa Mass, Sugar, Cocoa Butter, Anhydrous MILK Fat, Emulsifiers (Lecithins), Flavouring), PEANUT butter (3%) (PEANUTS), PEANUTS (3%), Honey, Chia [salvia hispanica] seeds, Coconut oil & Vanilla extract (invert sugar syrup, vanilla extract, water, partially inverted sugar syrup). May contain: sesame seeds & tree nuts. Made in a kitchen that also handles, eggs, fish, lupin, sesame, soya, sulphur dioxide/sulphites and tree nuts.',
    nutrition: { energy_kcal: 487, energy_kj: 2037, fat_g: 17, saturates_g: 6, carbs_g: 46, sugars_g: 17, fibre_g: 8, protein_g: 27, salt_g: 0.78 },
  },
  {
    id: 'monthly-special-october',
    name: 'Eton Mess',
    price: 5.95,
    description: "Oats soaked in low-fat Greek yoghurt, strawberries, white chocolate flavouring & low-fat soft cheese. Topped with a meringue crumble.",
    image: '/monthly-special-october.png',
    isSignature: true,
    availableFrom: '2026-10-01',
    availableUntil: '2026-10-31',
    ingredients: 'Reduced fat soft cheese (26%) (MILK, Salt, Stabilisers: Guar Gum, Carrageenan; Citrus Fibre.), strawberries (22%), Greek yoghurt (18%) (MILK), OAT milk (13%) (water, OATS, rapeseed oil, calcium carbonate, acidity regulator (dipotassium phosphate), salt, vitamins (B2, D, B12), potassium iodide), OATS (12%), meringue (4%) (Sugar, Pasteurised Free Range EGG White), honey (3%), vanilla extract (invert sugar syrup, vanilla extract, water, partially inverted sugar syrup), flavouring (Water, Sweetener (Sucralose), Flavouring, Colour (Plain Caramel)). Made in a kitchen that also handles: gluten, eggs, fish, lupin, milk, peanuts, sesame, soya, sulphur dioxide/sulphites, and tree nuts.',
    nutrition: { energy_kcal: 450, energy_kj: 1883, fat_g: 15, saturates_g: 8, carbs_g: 54, sugars_g: 26, fibre_g: 6, protein_g: 23, salt_g: 0.94 },
  },
  {
    id: 'monthly-special-november',
    name: 'Hazelnut Chocolate Oat Bowl',
    price: 5.95,
    description: "Oats soaked in low-fat Greek yoghurt, oat milk & chia seeds. Topped with a layer of protein yoghurt, hazelnut spread & kinder pieces.",
    image: '/monthly-special-november.png',
    isSignature: true,
    monthlySpecial: true,
    availableFrom: '2026-11-01',
    availableUntil: '2026-12-31',
    ingredients: 'Greek yoghurt (32.3%) (0% Fat natural Greek yogurt (MILK)), OAT milk (23.5%) (water, OATS, rapeseed oil, calcium carbonate, acidity regulator (dipotassium phosphate), salt, vitamins (B2, D, B12), potassium iodide), Soft cheese (23.5%) (Reduced Fat Soft Cheese (MILK), Salt, Stabilisers: Guar Gum, Carrageenan; Citrus Fibre), OATS (14.7%), kinder chocolate (Sugar, MILK Powder, Cocoa Butter, Cocoa Mass, Emulsifier: Lecithins (SOYA), Vanillin), Sugar, Skimmed MILK Powder, Palm Oil, Concentrated BUTTER, Emulsifier: Lecithins (SOYA), Vanillin), hazelnut spread (2.9%) (Sugar, Rapeseed Oil, Dried Skimmed MILK, HAZELNUT, Dried Whole MILK, Whey Powder (MILK), Cocoa Butter, Sunflower Oil, Emulsifier (Lecithins), Flavouring), protein powder (WHEY protein concentrate (MILK), flavouring, thickener (xanthan gum), emulsifier (sunflower lecithin), sweetener (sucralose)), Chia [salvia hispanica] seeds, honey, white chocolate flavouring (Water, Sweetener (Sucralose), Flavouring, Colour (Plain Caramel)), HAZELNUT flavouring (Flavouring, Acidity Regulator (Citric Acid), Sweetener (Sucralose), Colour (Sulphite Ammonia Caramel)). May also contain: other trees nuts, peanuts, mustard, sesame, sulphur dioxide and sulphites. Made in a kitchen that also handles egg.',
    nutrition: { energy_kcal: 584, energy_kj: 2443, fat_g: 23, saturates_g: 9, carbs_g: 61, sugars_g: 25, fibre_g: 7, protein_g: 31, salt_g: 1.01 },
  },
  {
    id: 'sticky-mango',
    name: 'Sticky Mango',
    price: 5.95,
    description: "Mango & coconut soaked oats mixed with chia seeds. Topped with coconut yoghurt, mango pieces & sesame seeds.",
    image: '/sticky-mango.png',
    availableFrom: '2026-07-01',
    availableUntil: '2026-12-31',
    isSignature: true,
    ingredients: 'Greek yogurt (26.1%) (0% Fat natural Greek yogurt (MILK)), Mango (19.2%), Soft cheese (19.2%) (Reduced Fat Soft Cheese (MILK), Salt, Stabilisers: Guar Gum, Carrageenan; Citrus Fibre), OAT milk (13.7%) (water, OATS, rapeseed oil, calcium carbonate, acidity regulator (dipotassium phosphate), salt, vitamins (B2, D, B12), potassium iodide), OATS(12.4%), Condensed milk (3.3%) (whole MILK, Sugar, Skimmed MILK), Chia [salvia hispanica] seeds, SESAME seeds, Coconut flavouring (Flavouring, Sweetener (Sucralose), Acidity Regulator (Citric Acid)), Mango flavouring (Flavouring, Natural Flavouring, Sweetener (Sucralose), Acidity Regulator (Citric Acid), Concentrates (Lemon, Safflower, Radish, Carrot, Blackcurrant)). May also contain: nuts & peanuts. Allergy advice: For allergens, see ingredients in BOLD CAPITALS. Made in a kitchen that also handles, eggs, fish, lupin, peanuts, sesame, soya, sulphur dioxide/sulphites and tree nuts.',
    nutrition: { energy_kcal: 476, energy_kj: 1992, fat_g: 15, saturates_g: 7, carbs_g: 58, sugars_g: 26, fibre_g: 8, protein_g: 24, salt_g: 0.79 },
  },
  {
    id: 'mini-egg',
    name: 'Speckled Egg Bowl',
    price: 5.95,
    description: "White chocolate flavoured oats soaked in Greek yoghurt, oat milk & crushed speckled eggs. Topped with a white chocolate protein layer and a sprinkle of speckled eggs.",
    image: '/exclusive-june.png',
    isSignature: true,
    availableFrom: '2026-06-17',
    ingredients: 'OATS (13.2%), OAT milk (17.6%) (water, OATS, rapeseed oil, calcium carbonate, acidity regulator (dipotassium phosphate), salt, vitamins (B2, D, B12), potassium iodide), 0% fat natural Greek yogurt (26.5%) (MILK), Reduced Fat Soft Cheese (23.5%) (MILK, Salt, Stabilisers: Guar Gum, Carrageenan; Citrus Fibre), chocolate eggs (17.7%) (Sugar, Cocoa Butter, Skimmed MILK Powder, Cocoa Mass, Whey Powder (MILK), Lactose (MILK), Butter Oil (MILK), Emulsifier (SOYA Lecithin), Flavouring), Sugar, Glazing Agent (Gum Arabic), Rice Starch, Malt BARLEY Extract, Colours (Ahthocyanins, Carotenes, Curcumin), Spirulina Concentrate), Vanilla Flavouring, Colours (Titanium Dioxide, Curcumin), Caramelised Sugar), protein powder (WHEY protein concentrate (MILK), flavouring, thickener (xanthan gum), emulsifier (sunflower lecithin), sweetener (sucralose)), flavouring (Water, Sweetener (Sucralose), Flavouring, Colour (Plain Caramel)). May also contain: cereals containing gluten, mustard, sesame seeds, sulphur dioxide, sulphites, peanuts & tree nuts. Made in a kitchen that also handles: gluten, eggs, fish, lupin, milk, peanuts, sesame, soya, sulphur dioxide/sulphites, and tree nuts.',
    nutrition: { energy_kcal: 563, energy_kj: 2356, fat_g: 20, saturates_g: 10, carbs_g: 67, sugars_g: 35, fibre_g: 6, protein_g: 27, salt_g: 0.94 },
  },
  {
    id: 'raspberry-white-chocolate',
    name: 'Raspberry & White Chocolate Cheesecake',
    price: 5.95,
    description: "Fuelling your day with 24g of protein - oats soaked in Greek yoghurt, raspberries, white chocolate flavouring & low-fat soft cheese. Topped with a biscuit crumble.",
    image: '/exclusive-april.png',
    isSignature: true,
    availableFrom: '2026-05-01',
    ingredients: 'Reduced fat soft cheese (26%) (MILK, Salt, Stabilisers: Guar Gum, Carrageenan; Citrus Fibre.), frozen raspberries (22%), Greek yoghurt (18%) (MILK), OAT milk (13%) (water, organic OATS, organic rapeseed oil, potassium carbonate, salt), OATS (12%), digestive biscuit (4%) (WHEAT Flour, Calcium Carbonate, Iron, Niacin, Thiamin, Palm Oil, Wholemeal WHEAT Four, Sugar, Raising Agents: Sodium Carbonates, Ammonium Carbonates, Partially Inverted Sugar Syrup, Salt), honey (3%), vanilla extract (invert sugar syrup, vanilla extract, water, partially inverted sugar syrup), flavouring (Water, Sweetener (Sucralose), Flavouring, Colour (Plain Caramel)). Allergy advice: For allergens, see ingredients in BOLD CAPITALS. Made in a kitchen that also handles, eggs, fish, lupin, peanuts, sesame, soya, sulphur dioxide/sulphites and tree nuts.',
    nutrition: { energy_kcal: 501, energy_kj: 2096, fat_g: 18, saturates_g: 9, carbs_g: 57, sugars_g: 25, fibre_g: 7, protein_g: 24, salt_g: 1.1 },
  },
  {
    id: 'build-your-own',
    name: 'Build Your Own',
    price: 5.95,
    description: "Create your perfect bowl! Choose your base and pick 4 toppings. Extra toppings available for £1 each.",
    image: '/byob.png',
    isSignature: false,
    ingredients: 'Dairy (base only): OAT milk (42%) (Water, wholegrain OAT flakes, Sunflower Oil, Calcium Carbonate, Sea Salt, Ribofavin (Vitamin B2), Vitamin B12, Vitamin D), Greek yoghurt (38%) (MILK), OATS (19%), vanilla extract (invert sugar syrup, vanilla extract, water, partially inverted sugar syrup). Plant-based coconut (base only): OAT milk (40%) (Water, wholegrain OAT flakes, Sunflower Oil, Calcium Carbonate, Sea Salt, Ribofavin (Vitamin B2), Vitamin B12, Vitamin D), coconut yoghurt (40%) (Water, Hulled SOYA beans, Coconut milk (Water, Coconut cream) Sugar Calcium (Tri-calcium citrate) Stabiliser (Pectins) Acidity regulators (Sodium citrates, Citric acid) Natural flavourings Sea salt Antioxidants (Tocopherol-rich extract, Fatty acid esters of ascorbic acid) Vitamins B6 B12 D2 Live cultures (S. thermophilus, L. bulgaricus), OATS (20%). May contain traces of nuts. Made in a kitchen that also handles: gluten, eggs, fish, lupin, milk, peanuts, sesame, soya, sulphur dioxide/sulphites, and tree nuts.',
    nutritionVariants: [
      { label: 'Greek Yoghurt base', nutrition: { energy_kcal: 309, energy_kj: 1293, fat_g: 6, saturates_g: 1, carbs_g: 44, sugars_g: 8, fibre_g: 5, protein_g: 17, salt_g: 0.31 } },
      { label: 'Plant-based base', nutrition: { energy_kcal: 292, energy_kj: 1222, fat_g: 8, saturates_g: 1, carbs_g: 41, sugars_g: 6, fibre_g: 6, protein_g: 11, salt_g: 0.32 } },
    ],
  }
];

export const oatBites = {
  id: 'oat-bites',
  name: 'Oat Bites',
  price: 3.50,
  description: 'Oats mixed with peanut butter, chia seeds, dates and honey. Topped with dark chocolate.',
  image: '/oat-bites.png',
  ingredients: 'PEANUT butter (18%) (Roasted PEANUTS), protein powder (15%) (Protein Bend [SOY Protein Isolate, Pea Protein Isolate, Pumpkin Seed Protein, Sunflower Protein, Brown Rice Protein], Flavouring. Sweetener (Sucalose), DigeZyme (Amylase, Protease, Cellulase, Beta-D-Galaciosidase, Lipase), honey (15%), OATS (15%), dark chocolate (15%) (Cocoa Mass, Sugar, Cocoa Butter, Fat Reduced Cocoa Powder, Emulsifier (SOYA Lecithins), water (11%), dates (4%), chia [salvia hispanica] seeds (3%), vanilla extract (invert sugar syrup, vanilla extract, water, partially inverted sugar syrup), salt, cinnamon (cassia). May also contain: milk, almonds, brazil nuts, cashews, hazelnuts, macadamia nuts, pecan nuts, pistachio nuts, sesame & walnuts. Allergy advice: For allergens, see ingredients in BOLD CAPITALS. Made in a kitchen that also handles, eggs, fish, lupin, peanuts, sesame, soya, sulphur dioxide/sulphites and tree nuts.',
  nutrition: { energy_kcal: 223, energy_kj: 933, fat_g: 8, saturates_g: 2, carbs_g: 19, sugars_g: 12, fibre_g: 3, protein_g: 16, salt_g: 0.83 },
};
