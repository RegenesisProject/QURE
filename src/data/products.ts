import { Product, Review } from '../types/store';

export const STORE_INFO = {
  brandName: 'QURE Wellness',
  officialTagline: 'Smooth pH 10 Alkaline Hydration & Targeted Functional Nutrition',
  storeId: '74DF070D-CF2C-4C2B-9A66-AEE99711F3F1',
  visitId: '8aa8274e-fa28-4721-975b-6ffe651a0ec4',
  logoUrl: '/assets/aistudio/640_x_640_logo_2_babf44bc.png',
  topPurpleBanner: '/assets/store/top_purple_banner.jpg',
  heroAthleteImg: '/assets/aistudio/hero_page_old_design_d404ba88.jpg',
  cellularHealthCollageImg: '/assets/store/cellular_health_collage.png',
  nutritionPowdersStackImg: '/assets/store/nutrition_powders_stack.png',
  wellnessPromiseBannerImg: '/assets/store/wellness_promise_banner.jpg',
  whoWeAreHexagonsImg: '/assets/store/who_we_are_hexagons.png',
  testimonialVideoImg: '/assets/store/testimonial_video.jpg',
  qurationInfographicImg: '/assets/store/quration_infographic.png',
  shopByHydrationImg: '/assets/store/shop_by_hydration.png',
  shopByNutritionImg: '/assets/store/shop_by_nutrition.png',
  followerCount: 14820,
  averageRating: 4.5,
  totalReviews: 1026,
  establishedYear: '2010',
};

export const SCREENSHOT_PRODUCTS: Product[] = [
  {
    id: 'qure-skin-glow',
    asin: 'B0CS9L1K90',
    title: 'Qure Skin Glow: Alkaline Hydration Mix...',
    subtitle: 'Alkaline Hydration Drink Mix with Marine Collagen, Hyaluronic Acid, Vitamin C & Biotin',
    category: 'nutrition',
    subcategory: 'skin_glow',
    tagline: 'Achieve a radiant complexion from the inside out with balanced bio-active blend.',
    price: 34.99,
    originalPrice: 39.99,
    subscribePrice: 29.74,
    discountPercentage: 15,
    rating: 3.4,
    reviewCount: 29,
    badge: 'Popular',
    badgeType: 'exclusive',
    volumeOrCount: '15 Travel Stick Packs',
    featuredImage: '/assets/store/prod_skin_glow_hd.png',
    galleryImages: [
      '/assets/store/prod_skin_glow_hd.png',
      '/assets/store/nutrition_powders_stack.png'
    ],
    variants: [
      { id: 'sg-15pk', name: '15 Stick Packs (Box)', price: 34.99, subscribePrice: 29.74, savingsPercentage: 15, stockStatus: 'Out of Stock' },
      { id: 'sg-30pk', name: '30 Stick Packs (Best Value)', price: 59.99, subscribePrice: 50.99, savingsPercentage: 15, stockStatus: 'Out of Stock' }
    ],
    description: 'Achieve a radiant complexion from the inside out with our balanced bio-active blend. QURE Skin Glow combines Wild-Caught Marine Collagen Peptides, Hyaluronic Acid, and organic Acerola Vitamin C in an alkaline hydration carrier.',
    highlights: [
      'Youthful Glowing Skin: Marine Collagen Peptides & Hyaluronic Acid',
      'Infused with Biotin, Bamboo Silica & Organic Acerola Vitamin C',
      'Alkaline electrolyte base for enhanced cellular absorption',
      'Delicious natural strawberry hibiscus flavor, zero sugar'
    ],
    benefits: [
      { icon: 'Sparkles', title: 'Youthful Glowing Skin', desc: 'Achieve a radiant complexion from the inside out with balanced bio-active blend.' },
      { icon: 'Droplets', title: 'Deep Dermal Hydration', desc: 'Hyaluronic acid holds up to 1000x its weight in water.' },
      { icon: 'Shield', title: 'Antioxidant Defense', desc: 'Protects cells against oxidative stress from UV and city pollution.' }
    ],
    nutritionFacts: [
      { nutrient: 'Serving Size', amount: '1 Stick Pack (6.5g)' },
      { nutrient: 'Calories', amount: '15 kcal', dailyValue: '< 1%' },
      { nutrient: 'Marine Collagen', amount: '3,000mg', dailyValue: '†' },
      { nutrient: 'Hyaluronic Acid', amount: '120mg', dailyValue: '†' },
      { nutrient: 'Vitamin C', amount: '90mg', dailyValue: '100%' },
      { nutrient: 'Biotin', amount: '2,500mcg', dailyValue: '8333%' }
    ],
    keyIngredients: ['Hydrolyzed Marine Collagen Peptides', 'Hyaluronic Acid', 'Organic Acerola Cherry', 'Bamboo Silica', 'Biotin', 'Ionic Trace Minerals'],
    directions: 'Pour 1 stick into 16 oz of chilled water or QURE Alkaline Water bottle. Shake well and enjoy once daily.'
  },
  {
    id: 'qure-deep-sleep',
    asin: 'B0CS9M4T72',
    title: 'QURE Deep Sleep Aid Drink Mix w/ 5mg...',
    subtitle: 'Deep Sleep Aid Drink Mix with 5mg Melatonin, Magnesium Glycinate & Tart Cherry',
    category: 'nutrition',
    subcategory: 'deep_sleep',
    tagline: 'Optimize your body to perform and recover more efficiently with adaptogenic herb formulation.',
    price: 34.99,
    originalPrice: 39.99,
    subscribePrice: 29.74,
    discountPercentage: 15,
    rating: 3.4,
    reviewCount: 12,
    badge: 'Nighttime Formula',
    badgeType: 'choice',
    volumeOrCount: '15 Travel Stick Packs',
    featuredImage: '/assets/store/prod_deep_sleep_hd.png',
    galleryImages: [
      '/assets/store/prod_deep_sleep_hd.png',
      '/assets/store/nutrition_powders_stack.png'
    ],
    variants: [
      { id: 'ds-15pk', name: '15 Stick Packs (Box)', price: 34.99, subscribePrice: 29.74, savingsPercentage: 15, stockStatus: 'Out of Stock' },
      { id: 'ds-30pk', name: '30 Stick Packs (Month Supply)', price: 59.99, subscribePrice: 50.99, savingsPercentage: 15, stockStatus: 'Out of Stock' }
    ],
    description: 'Deeper Restoration Sleep: Optimize your body to perform and recover more efficiently with adaptogenic herb formulation. Blends absorbable Magnesium Glycinate with Montmorency Tart Cherry and calming chamomile.',
    highlights: [
      'Deeper Restoration Sleep with adaptogenic relaxation herbs',
      '300mg Gentle Magnesium Glycinate relaxes muscles and nerves',
      'Montmorency Tart Cherry supports natural circadian rhythm',
      'Wake up feeling refreshed with zero grogginess or fog'
    ],
    benefits: [
      { icon: 'Moon', title: 'Deeper Restoration Sleep', desc: 'Optimize your body to perform and recover more efficiently with adaptogenic herb formulation.' },
      { icon: 'Activity', title: 'Muscle Relaxation', desc: 'Soothes tension accumulated during daily workouts and stress.' },
      { icon: 'Smile', title: 'Refreshed Mornings', desc: 'Drug-free, non-habit forming gentle sleep support.' }
    ],
    nutritionFacts: [
      { nutrient: 'Serving Size', amount: '1 Stick Pack (5.5g)' },
      { nutrient: 'Calories', amount: '10 kcal', dailyValue: '< 1%' },
      { nutrient: 'Magnesium (as Glycinate)', amount: '300mg', dailyValue: '71%' },
      { nutrient: 'Organic Tart Cherry', amount: '400mg', dailyValue: '†' },
      { nutrient: 'GABA', amount: '100mg', dailyValue: '†' },
      { nutrient: 'Chamomile Extract', amount: '150mg', dailyValue: '†' }
    ],
    keyIngredients: ['Magnesium Bisglycinate', 'Organic Tart Cherry', 'GABA', 'Chamomile', 'L-Theanine', 'Passionflower Extract'],
    directions: 'Stir 1 stick pack into 8–12 oz of warm or chilled water 30 minutes before bedtime.'
  },
  {
    id: 'qure-water-1l',
    asin: 'B07V2Q89L1',
    title: 'QURE Water, Premium 10 pH Ionized...',
    subtitle: 'Premium 10 pH Ionized Alkaline Water with Ionic Minerals & Smooth Taste',
    category: 'hydration',
    subcategory: '1L',
    tagline: 'Staying hydrated with water that has a higher pH level for overall health.',
    price: 36.99,
    originalPrice: 42.00,
    subscribePrice: 31.44,
    discountPercentage: 12,
    rating: 4.5,
    reviewCount: 1026,
    badge: '#1 Best Seller',
    badgeType: 'bestseller',
    volumeOrCount: '12 Bottles (33.8 Fl Oz / 1 Liter each)',
    phLevel: '10.0 pH Stable',
    featuredImage: '/assets/store/prod_water_1l_hd.png',
    galleryImages: [
      '/assets/store/prod_water_1l_hd.png',
      '/assets/store/cellular_health_collage.png',
      '/assets/aistudio/water_ebf34b80.png'
    ],
    variants: [
      { id: '1l-12pk', name: '12-Pack (Case)', price: 36.99, subscribePrice: 31.44, savingsPercentage: 15, stockStatus: 'Out of Stock' },
      { id: '1l-24pk', name: '24-Pack (2 Cases)', price: 68.99, subscribePrice: 58.64, savingsPercentage: 18, stockStatus: 'Out of Stock' }
    ],
    description: 'QURE Water features a strong and stable 10 pH with a distinguished smooth silky taste. Through our 10-stage Quration alkalizing process, purified water is infused with traces of natural ionic alkaline minerals to counterbalance dietary acidity.',
    highlights: [
      'Stable 10.0 pH Alkaline Water for balanced cellular equilibrium',
      '10-Stage Quration purification and ionic alkalization',
      'Silky smooth distinguished taste, 0 calories, 0 sugar',
      'BPA-Free, 100% Recyclable Eco-Friendly packaging'
    ],
    benefits: [
      { icon: 'Droplets', title: 'Cellular Hydration Foundation', desc: 'Micro-clustered ionic electrolytes facilitate rapid fluid absorption.' },
      { icon: 'ShieldCheck', title: 'Acid-Neutralizing Buffer', desc: 'Stable 10.0 pH counters acidity from coffee, stress, and intense exercise.' },
      { icon: 'Sparkles', title: 'Silky Smooth Palate', desc: 'Crisp, velvety texture praised by athletes and wellness pros.' }
    ],
    nutritionFacts: [
      { nutrient: 'Serving Size', amount: '1 Bottle (1000 mL)' },
      { nutrient: 'Calories', amount: '0 kcal', dailyValue: '0%' },
      { nutrient: 'Sodium', amount: '0mg', dailyValue: '0%' },
      { nutrient: 'Potassium', amount: '25mg', dailyValue: '< 1%' },
      { nutrient: 'Calcium', amount: '15mg', dailyValue: '1%' },
      { nutrient: 'Magnesium', amount: '10mg', dailyValue: '2%' },
      { nutrient: 'pH Level', amount: '10.0 pH', dailyValue: 'Alkaline' }
    ],
    keyIngredients: ['Purified Water (Reverse Osmosis & UV)', 'Potassium Bicarbonate', 'Magnesium Sulfate', 'Calcium Chloride'],
    directions: 'Best served chilled. Perfect for workouts, daily hydration, and alkaline lifestyle balance.'
  },
  {
    id: 'qure-water-1-5l',
    asin: 'B08F9X110B',
    title: 'QURE Water, 1.5 Liter (50.7 fl oz), Pack of...',
    subtitle: 'High-Volume Mega Alkaline 10 pH Hydration for Active & Balanced Lifestyles',
    category: 'hydration',
    subcategory: '1_5L',
    tagline: 'High volume hydration with a strong and stable 10 pH for endurance.',
    price: 43.99,
    originalPrice: 48.99,
    subscribePrice: 37.39,
    discountPercentage: 10,
    rating: 4.5,
    reviewCount: 1026,
    badge: "Amazon's Choice",
    badgeType: 'choice',
    volumeOrCount: '12 Bottles (50.7 Fl Oz / 1.5 Liter each)',
    phLevel: '10.0 pH Stable',
    featuredImage: '/assets/store/prod_water_1_5l_hd.png',
    galleryImages: [
      '/assets/store/prod_water_1_5l_hd.png',
      '/assets/store/cellular_health_collage.png'
    ],
    variants: [
      { id: '15l-12pk', name: '12-Pack (Mega Case)', price: 43.99, subscribePrice: 37.39, savingsPercentage: 15, stockStatus: 'Out of Stock' }
    ],
    description: 'The 1.5-liter QURE bottle provides 50.7 fluid ounces of stable 10.0 pH alkaline water. Designed for athletes, gym sessions, and outdoor endurance adventures.',
    highlights: [
      'Generous 1.5L (50.7 oz) volume for all-day hydration',
      'Stable 10.0 pH level maintained for over 2 years',
      'BPA-free recyclable bottle with ergonomic hand grip',
      'Zero calories, zero sodium, pure ionic electrolytes'
    ],
    benefits: [
      { icon: 'Flame', title: 'Athletic Stamina', desc: 'Maintains optimal blood volume and electrolyte balance during long sessions.' },
      { icon: 'Droplets', title: 'Fewer Refills Needed', desc: '50.7 fl oz capacity lasts through entire workouts and commutes.' },
      { icon: 'Check', title: 'Pure & Clean', desc: 'No artificial chemicals, fluoride-free, chlorine-free.' }
    ],
    nutritionFacts: [
      { nutrient: 'Serving Size', amount: '1 Bottle (1500 mL)' },
      { nutrient: 'Calories', amount: '0 kcal', dailyValue: '0%' },
      { nutrient: 'Potassium', amount: '38mg', dailyValue: '1%' },
      { nutrient: 'Calcium', amount: '23mg', dailyValue: '2%' },
      { nutrient: 'Magnesium', amount: '15mg', dailyValue: '4%' },
      { nutrient: 'pH Level', amount: '10.0 pH', dailyValue: 'Alkaline' }
    ],
    keyIngredients: ['Purified Water', 'Potassium Bicarbonate', 'Magnesium Sulfate', 'Calcium Chloride'],
    directions: 'Drink throughout long sports workouts, road trips, and active outdoor days.'
  },
  {
    id: 'qure-endurance',
    asin: 'B0CS9N5R33',
    title: 'QURE Alkaline Endurance Drink Mix for...',
    subtitle: 'Alkaline Endurance Drink Mix with Peak ATP, Cordyceps & Aquamin Minerals',
    category: 'nutrition',
    subcategory: 'endurance',
    tagline: 'Boosting Energy: Optimize your body to perform and recover more efficiently.',
    price: 34.99,
    originalPrice: 39.99,
    subscribePrice: 29.74,
    discountPercentage: 15,
    rating: 3.1,
    reviewCount: 27,
    badge: 'Performance',
    badgeType: 'choice',
    volumeOrCount: '15 Travel Stick Packs',
    featuredImage: '/assets/store/prod_endurance_hd.png',
    galleryImages: [
      '/assets/store/prod_endurance_hd.png',
      '/assets/store/nutrition_powders_stack.png'
    ],
    variants: [
      { id: 'end-15pk', name: '15 Stick Packs (Box)', price: 34.99, subscribePrice: 29.74, savingsPercentage: 15, stockStatus: 'Out of Stock' },
      { id: 'end-30pk', name: '30 Stick Packs (Pro Pack)', price: 59.99, subscribePrice: 50.99, savingsPercentage: 15, stockStatus: 'Out of Stock' }
    ],
    description: 'Boosting Energy: Optimize your body to perform and recover more efficiently with ingredients like B vitamins and adaptogens. Formulated with Peak ATP® and organic Cordyceps mushrooms.',
    highlights: [
      'Boosting Energy: Delivers cellular ATP fuel and stamina',
      'Infused with Aquamin Bioactive Marine Minerals & Himalayan Pink Salt',
      'Alkaline buffering system helps counter metabolic lactic acid',
      'Refreshing natural citrus burst flavor, gluten-free, vegan'
    ],
    benefits: [
      { icon: 'Zap', title: 'Boosting Energy', desc: 'Optimize your body to perform and recover more efficiently with ingredients like B vitamins and adaptogens.' },
      { icon: 'Activity', title: 'Rapid Rehydration', desc: 'Replaces essential electrolytes lost through strenuous sweating.' },
      { icon: 'Shield', title: 'Lactic Acid Buffer', desc: 'High pH mineral base assists muscular endurance.' }
    ],
    nutritionFacts: [
      { nutrient: 'Serving Size', amount: '1 Stick Pack (6g)' },
      { nutrient: 'Calories', amount: '15 kcal', dailyValue: '< 1%' },
      { nutrient: 'Peak ATP®', amount: '400mg', dailyValue: '†' },
      { nutrient: 'Organic Cordyceps', amount: '500mg', dailyValue: '†' },
      { nutrient: 'Aquamin Sea Minerals', amount: '250mg', dailyValue: '†' },
      { nutrient: 'Potassium', amount: '220mg', dailyValue: '5%' }
    ],
    keyIngredients: ['Disodium ATP (Peak ATP®)', 'Organic Cordyceps Militaris', 'Aquamin® Sea Minerals', 'Pink Himalayan Salt', 'Natural Flavors'],
    directions: 'Mix 1 stick pack into 16–20 oz of chilled water before or during intense workouts.'
  },
  {
    id: 'qure-mental-boost',
    asin: 'B0CS9K7Y81',
    title: 'QURE Power Mental Boost for Focus and...',
    subtitle: 'Alkaline Power Mental Boost for Focus, Memory & Cognitive Clarity with Lion’s Mane',
    category: 'nutrition',
    subcategory: 'mental_boost',
    tagline: 'Improving Cognitive Function: Formulated with Lion’s Mane mushroom and brain nutrients.',
    price: 34.99,
    originalPrice: 39.99,
    subscribePrice: 29.74,
    discountPercentage: 15,
    rating: 3.1,
    reviewCount: 29,
    badge: 'Cognitive Boost',
    badgeType: 'choice',
    volumeOrCount: '15 Travel Stick Packs',
    featuredImage: '/assets/store/prod_mental_boost_hd.png',
    galleryImages: [
      '/assets/store/prod_mental_boost_hd.png',
      '/assets/store/nutrition_powders_stack.png'
    ],
    variants: [
      { id: 'mb-15pk', name: '15 Stick Packs (Box)', price: 34.99, subscribePrice: 29.74, savingsPercentage: 15, stockStatus: 'Out of Stock' },
      { id: 'mb-30pk', name: '30 Stick Packs (Month Supply)', price: 59.99, subscribePrice: 50.99, savingsPercentage: 15, stockStatus: 'Out of Stock' }
    ],
    description: 'Improving Cognitive Function: Formulated with Lion’s Mane mushroom and other brain-supporting nutrients to boost your focus, memory, and cognitive function without jitters.',
    highlights: [
      'Improving Cognitive Function: Supports mental flow state and focus',
      '500mg Organic Full-Spectrum Lion’s Mane mushroom extract',
      '200mg Pure L-Theanine for calm, clear-headed productivity',
      'Zero caffeine, zero crash, zero artificial sweeteners'
    ],
    benefits: [
      { icon: 'Brain', title: 'Improving Cognitive Function', desc: 'Formulated with Lion’s Mane mushroom and other brain-supporting nutrients to boost your focus, memory, and cognitive function.' },
      { icon: 'Smile', title: 'Zero Jitters or Crash', desc: '100% caffeine-free sustained mental alertness.' },
      { icon: 'Sparkles', title: 'Alkaline Bioavailability', desc: 'Ionic mineral carrier facilitates swift cerebral delivery.' }
    ],
    nutritionFacts: [
      { nutrient: 'Serving Size', amount: '1 Stick Pack (5g)' },
      { nutrient: 'Calories', amount: '10 kcal', dailyValue: '< 1%' },
      { nutrient: 'Organic Lion’s Mane', amount: '500mg', dailyValue: '†' },
      { nutrient: 'L-Theanine', amount: '200mg', dailyValue: '†' },
      { nutrient: 'Vitamin B6', amount: '5mg', dailyValue: '294%' },
      { nutrient: 'Vitamin B12', amount: '50mcg', dailyValue: '2083%' }
    ],
    keyIngredients: ['Organic Lion’s Mane Extract', 'L-Theanine', 'CognatiQ Coffeeberry', 'Magnesium Glycinate', 'Potassium Bicarbonate', 'Lemon Yuzu Flavor'],
    directions: 'Tear open 1 stick pack, pour into 16 oz of chilled water, shake or stir for 15 seconds. Drink during morning work sprints.'
  }
];

export const PRODUCTS = SCREENSHOT_PRODUCTS;

export const REVIEWS_DATA: Review[] = [
  {
    id: 'rev-1',
    author: 'Marcus K., Verified Prime Buyer',
    verified: true,
    rating: 5,
    date: 'October 24, 2024',
    title: 'The cleanest, silkiest water I have ever tasted – noticeably helps my acid reflux',
    content: 'I switched to QURE after my doctor suggested trying higher pH alkaline water to counter chronic nighttime acid reflux from coffee. Within 4 days of drinking the 1-Liter bottles, the constant throat irritation subsided completely. The taste is remarkably smooth with zero metallic or artificial mineral tang. It genuinely feels lighter to swallow.',
    productTitle: 'QURE Water, Premium 10 pH Ionized...',
    helpfulCount: 142,
    variantPurchased: 'Size: 12-Pack (Case)',
    avatarSeed: 'Marcus'
  },
  {
    id: 'rev-2',
    author: 'Elena R., Certified Yoga & Pilates Instructor',
    verified: true,
    rating: 5,
    date: 'November 2, 2024',
    title: 'Skin Glow + QURE 1L is my non-negotiable morning ritual',
    content: 'I mix the Skin Glow powder directly into my 1L QURE bottle every single morning before teaching 3 back-to-back reformer classes. My skin looks noticeably more luminous and plump, and my usual post-workout afternoon fatigue has completely vanished.',
    productTitle: 'Qure Skin Glow: Alkaline Hydration Mix...',
    helpfulCount: 98,
    variantPurchased: '15 Stick Packs',
    avatarSeed: 'Elena'
  },
  {
    id: 'rev-3',
    author: 'Dr. David Chen, Sports Nutritionist',
    verified: true,
    rating: 5,
    date: 'September 18, 2024',
    title: 'Legitimate 10.0 pH stability verified with laboratory meter',
    content: 'As a physiologist, I test commercial bottled waters in our lab. Most brands claiming 9.5+ drop to 7.0 within minutes of bottle opening due to dissolved CO2. QURE held steady at 9.94 pH even after sitting open for hours thanks to their ionic buffering balance.',
    productTitle: 'QURE Water, 1.5 Liter (50.7 fl oz)',
    helpfulCount: 284,
    variantPurchased: 'Pack of 12',
    avatarSeed: 'David'
  }
];

export const PH_COMPARISON_DATA = [
  { name: 'Soda & Energy Drinks', ph: 2.5, category: 'Highly Acidic', color: '#ef4444', desc: 'Promotes tooth enamel erosion and cellular oxidative stress.' },
  { name: 'Black Coffee & Tea', ph: 5.0, category: 'Acidic', color: '#f97316', desc: 'Common contributor to heartburn, acid reflux, and stomach discomfort.' },
  { name: 'Municipal Tap Water', ph: 6.8, category: 'Neutral / Acidic', color: '#eab308', desc: 'Subject to chlorine treatment, pipe corrosion, and fluctuating pH levels.' },
  { name: 'Standard Purified Water', ph: 7.0, category: 'Neutral', color: '#84cc16', desc: 'Stripped of minerals with no buffering capacity against dietary acidity.' },
  { name: 'Typical Mineral Waters', ph: 7.5, category: 'Mild Alkaline', color: '#06b6d4', desc: 'Contains slight mineral content but insufficient for therapeutic acid buffering.' },
  { name: 'QURE Alkaline Hydration', ph: 10.0, category: 'Optimal Alkaline pH 10', color: '#481c6e', desc: 'Infused with natural ionic potassium, magnesium & calcium. Maximum cellular absorption and acid neutralization.' }
];

export const BRAND_VALUES = [
  {
    title: 'Stable pH 10.0 by Nature',
    subtitle: 'No Artificial Electrolysis',
    description: 'Unlike ordinary alkaline waters created by chemically zapping water across electrical plates, QURE uses natural ionic mineral infusion that remains stable for over 2 years in the bottle.',
    icon: 'ShieldCheck'
  },
  {
    title: '10-Stage Quration Process',
    subtitle: '99.9% Pure Bioavailable Hydration',
    description: 'Each drop undergoes micro-sediment filtration, active carbon absorption, reverse osmosis, UV sanitization, and sub-micron polishing before receiving its ionic electrolyte balance.',
    icon: 'Filter'
  }
];

export const QUIZ_QUESTIONS = [
  {
    id: 'primary-goal',
    question: 'What is your primary wellness & health goal today?',
    options: [
      { id: 'hydration', label: 'All-Day Clean Hydration & Acid Reflux Relief', icon: 'Droplets', targetProduct: 'qure-water-1l' },
      { id: 'focus', label: 'Cognitive Flow, Memory & Mental Energy', icon: 'Brain', targetProduct: 'qure-mental-boost' },
      { id: 'beauty', label: 'Radiant Skin Elasticity & Cellular Glow', icon: 'Sparkles', targetProduct: 'qure-skin-glow' },
      { id: 'sleep', label: 'Deep Sleep & Evening Nervous System Calm', icon: 'Moon', targetProduct: 'qure-deep-sleep' },
      { id: 'fitness', label: 'Athletic Stamina & Fast Muscle Recovery', icon: 'Zap', targetProduct: 'qure-endurance' }
    ]
  },
  {
    id: 'activity-level',
    question: 'How would you describe your typical daily routine?',
    options: [
      { id: 'athlete', label: 'High Intensity Training / Endurance Sports (5+ days/week)', icon: 'Flame' },
      { id: 'desk', label: 'Focused Desk Work / Screen Heavy / Fast-Paced Office', icon: 'Laptop' },
      { id: 'active', label: 'On-The-Go / Frequent Commuting / Outdoor Movement', icon: 'Compass' }
    ]
  }
];

