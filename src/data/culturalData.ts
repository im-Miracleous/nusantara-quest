import type {
  BadgeDefinition,
  CategoryId,
  CategoryMeta,
  CulturalArtifact,
  LevelInfo,
  QuizQuestion,
} from '../types/game';

const assetUrl = (relativePath: string): string => {
  const base =
    typeof import.meta !== 'undefined' && import.meta.env?.BASE_URL
      ? import.meta.env.BASE_URL
      : '/';
  const normalizedBase = base.endsWith('/') ? base : `${base}/`;
  return `${normalizedBase}${relativePath.replace(/^\//, '')}`;
};

export const HERO_BANNER_IMAGE = assetUrl(
  'src/assets/images/hero_nusantara_archipelago_1796441475522.jpg',
);

export const CATEGORIES: CategoryMeta[] = [
  {
    id: 'food',
    name: 'Food',
    indonesianName: 'Kuliner Nusantara',
    tagline: 'Tasty spices, rice cones & sweet island treats',
    image: assetUrl('src/assets/images/category_indonesian_food_1796441477438.jpg'),
    accentHex: '#F2B830',
    gradientClass: 'from-[#8C1D2C] via-[#4D1729] to-[#1B244A]',
  },
  {
    id: 'clothing',
    name: 'Clothing',
    indonesianName: 'Busana Tradisional',
    tagline: 'Hand-drawn Batik, Kebaya & shimmering weaves',
    image: assetUrl('src/assets/images/category_indonesian_clothing_1796441478620.jpg'),
    accentHex: '#14B8A6',
    gradientClass: 'from-[#164E63] via-[#1B2D52] to-[#1B244A]',
  },
  {
    id: 'instruments',
    name: 'Instruments',
    indonesianName: 'Alat Musik',
    tagline: 'Bamboo shakers, bronze gongs & island drums',
    image: assetUrl('src/assets/images/category_indonesian_instruments_1796441478008.jpg'),
    accentHex: '#F59E0B',
    gradientClass: 'from-[#7C2D12] via-[#3E1F34] to-[#1B244A]',
  },
  {
    id: 'dance',
    name: 'Dance',
    indonesianName: 'Tari Tradisional',
    tagline: 'Golden crowns, rhythmic claps & storytelling moves',
    image: assetUrl('src/assets/images/category_indonesian_dance_1796441478029.jpg'),
    accentHex: '#E0344D',
    gradientClass: 'from-[#991B3A] via-[#3A1B47] to-[#1B244A]',
  },
];

export const CATEGORY_MAP: Record<CategoryId, CategoryMeta> = {
  food: CATEGORIES[0],
  clothing: CATEGORIES[1],
  instruments: CATEGORIES[2],
  dance: CATEGORIES[3],
};

export const ARTIFACTS: CulturalArtifact[] = [
  // FOOD (6)
  {
    id: 'art-nasi-tumpeng',
    category: 'food',
    name: 'Nasi Tumpeng',
    pronunciation: 'NAH-see TOOM-peng',
    region: 'Java & Bali',
    island: 'Java',
    summary: 'A festive cone of golden yellow rice shaped like a sacred mountain.',
    story:
      'Families serve Nasi Tumpeng at birthdays, graduations, and village celebrations. The yellow color comes from turmeric, and the tall cone reminds everyone to be thankful and aim high.',
    funDetail: 'The pointy tip is traditionally cut first and given to the most honored guest!',
    starterUnlocked: true,
  },
  {
    id: 'art-rendang',
    category: 'food',
    name: 'Rendang',
    pronunciation: 'REN-dahng',
    region: 'West Sumatra',
    island: 'Sumatra',
    summary: 'Slow-cooked spiced beef simmered in rich coconut milk.',
    story:
      'Created by the Minangkabau people, Rendang cooks slowly for hours until the coconut milk and fragrant spices like lemongrass and ginger coat every tender piece.',
    funDetail: 'Slow cooking made Rendang stay fresh for weeks when travelers went on long journeys.',
  },
  {
    id: 'art-sate',
    category: 'food',
    name: 'Sate Ayam',
    pronunciation: 'SAH-teh AH-yahm',
    region: 'Madura & Java',
    island: 'Java',
    summary: 'Charcoal-grilled chicken skewers served with sweet peanut sauce.',
    story:
      'Street cooks fan glowing coconut-shell embers to grill Sate until smoky and delicious, then drizzle it with creamy peanut sauce and sweet soy sauce called Kecap Manis.',
    funDetail: 'Almost every island in Indonesia has its own special style of Sate!',
  },
  {
    id: 'art-gado-gado',
    category: 'food',
    name: 'Gado-Gado',
    pronunciation: 'GAH-doh GAH-doh',
    region: 'Jakarta (Betawi)',
    island: 'Java',
    summary: 'A colorful vegetable salad topped with warm peanut dressing and crispy crackers.',
    story:
      'Gado-Gado brings together steamed greens, tofu, tempeh, boiled eggs, and crunchy Krupuk crackers. Its name even means "mix-mix" because so many tasty ingredients come together!',
    funDetail: 'It is often called Indonesia’s national salad and tastes great for lunch.',
  },
  {
    id: 'art-klepon',
    category: 'food',
    name: 'Klepon',
    pronunciation: 'KLEH-pon',
    region: 'Java',
    island: 'Java',
    summary: 'Chewy green rice cakes filled with melted palm sugar and rolled in coconut.',
    story:
      'Klepon gets its bright green color and sweet aroma from pandan leaves. When you take a bite, the warm brown palm sugar inside pops like a tiny sweet surprise!',
    funDetail: 'Kids love popping a whole Klepon in their mouth so the sweet syrup does not drip.',
  },
  {
    id: 'art-papeda',
    category: 'food',
    name: 'Papeda',
    pronunciation: 'pah-PEH-dah',
    region: 'Papua & Maluku',
    island: 'Papua',
    summary: 'A warm, stretchy sago porridge eaten with bright yellow fish soup.',
    story:
      'Made from flour inside the trunk of the sago palm tree, Papeda is a beloved staple in eastern Indonesia. People twirl it up using two wooden sticks like giant chopsticks.',
    funDetail: 'Instead of chewing Papeda, people usually slurp it smoothly with tasty fish broth!',
  },

  // CLOTHING (6)
  {
    id: 'art-batik',
    category: 'clothing',
    name: 'Batik Cloth',
    pronunciation: 'BAH-tik',
    region: 'Central & East Java',
    island: 'Java',
    summary: 'Hand-decorated fabric made using tiny wax dots and colorful dyes.',
    story:
      'Artists use a copper spout tool called a Canting to draw melted wax patterns onto cloth before dyeing it. Each pattern—like Kawung or Parang—carries a special wish for kindness or courage.',
    funDetail: 'UNESCO recognized Indonesian Batik as a Masterpiece of World Cultural Heritage in 2009!',
    starterUnlocked: true,
  },
  {
    id: 'art-kebaya',
    category: 'clothing',
    name: 'Kebaya',
    pronunciation: 'keh-BAH-yah',
    region: 'Java, Bali & Sumatra',
    island: 'Java',
    summary: 'An elegant embroidered blouse worn with a wrapped Batik or Songket skirt.',
    story:
      'The Kebaya is worn on Kartini Day, weddings, and national celebrations. Delicate flower embroidery and pretty brooches make every Kebaya look graceful and bright.',
    funDetail: 'Students across Indonesia often wear Kebaya and Batik to school on National Batik Day.',
  },
  {
    id: 'art-blangkon',
    category: 'clothing',
    name: 'Blangkon',
    pronunciation: 'BLAHNG-kon',
    region: 'Yogyakarta & Solo',
    island: 'Java',
    summary: 'A neatly folded traditional Javanese Batik headpiece for men and boys.',
    story:
      'Long ago, people tied a square Batik cloth around their head every morning. The Blangkon was invented as a pre-folded hat so it is easy to wear and keeps its crisp shape.',
    funDetail: 'Yogyakarta Blangkons have a little round bun at the back called a Mondolan.',
  },
  {
    id: 'art-songket',
    category: 'clothing',
    name: 'Songket',
    pronunciation: 'SONG-ket',
    region: 'Palembang & West Sumatra',
    island: 'Sumatra',
    summary: 'A shimmering ceremonial cloth hand-woven with gold or silver threads.',
    story:
      'Weavers lift silk threads by hand and tuck shiny metallic threads into geometric star and flower designs. Making a single Songket cloth can take weeks of patient skill.',
    funDetail: 'Because of its golden sparkle, Songket is nicknamed the "Queen of Fabrics."',
  },
  {
    id: 'art-ulos',
    category: 'clothing',
    name: 'Ulos',
    pronunciation: 'OO-los',
    region: 'North Sumatra (Batak)',
    island: 'Sumatra',
    summary: 'A woven shawl gifted to share warmth, love, and blessings.',
    story:
      'In the cool highlands near Lake Toba, Batak families drape Ulos over each other’s shoulders at births, weddings, and joyful reunions to symbolize warmth for both body and heart.',
    funDetail: 'The word Ulos means "blanket" in the Batak language.',
  },
  {
    id: 'art-udeng',
    category: 'clothing',
    name: 'Udeng Bali',
    pronunciation: 'OO-deng BAH-lee',
    region: 'Bali',
    island: 'Bali',
    summary: 'A crisp folded headband worn in Bali during ceremonies and festivals.',
    story:
      'The Udeng wraps neatly around the forehead with a pointed knot at the front. Its balanced folds remind the wearer to keep calm, kind, and focused thoughts.',
    funDetail: 'White Udengs are often worn for temple prayers, while patterned Batik Udengs are worn for joyful parades.',
  },

  // INSTRUMENTS (6)
  {
    id: 'art-angklung',
    category: 'instruments',
    name: 'Angklung',
    pronunciation: 'AHNG-kloong',
    region: 'West Java (Sunda)',
    island: 'Java',
    summary: 'A musical bamboo shaker where each instrument plays one cheerful note.',
    story:
      'Carved from resonant bamboo tubes fitted inside a frame, an Angklung sings when you gently shake it. Because one Angklung plays one note, a whole group must work together to play a melody!',
    funDetail: 'An Angklung orchestra teaches teamwork because every player matters.',
    starterUnlocked: true,
  },
  {
    id: 'art-gamelan',
    category: 'instruments',
    name: 'Gamelan',
    pronunciation: 'GAH-meh-lahn',
    region: 'Java & Bali',
    island: 'Java',
    summary: 'A shimmering orchestra of bronze gongs, metallophones, and drums.',
    story:
      'Gamelan music accompanies shadow puppet shows (Wayang Kulit), royal dances, and temple festivals. Musicians tap polished bronze bars and big hanging gongs with padded mallets.',
    funDetail: 'Many Gamelan instruments are tuned together like one big musical family!',
  },
  {
    id: 'art-sasando',
    category: 'instruments',
    name: 'Sasando',
    pronunciation: 'sah-SAHN-doh',
    region: 'Rote Island (East Nusa Tenggara)',
    island: 'Nusa Tenggara',
    summary: 'A harp-like stringed instrument cradled inside a fan of palm leaves.',
    story:
      'Made from a bamboo tube surrounded by dried lontar palm leaves shaped like a half-bowl, the Sasando produces sweet, rippling harp notes when plucked with both hands.',
    funDetail: 'The lontar palm leaf scoop acts like a natural speaker to make the music louder!',
  },
  {
    id: 'art-kolintang',
    category: 'instruments',
    name: 'Kolintang',
    pronunciation: 'koh-LIN-tahng',
    region: 'North Sulawesi (Minahasa)',
    island: 'Sulawesi',
    summary: 'A bright wooden xylophone played with cushioned mallets.',
    story:
      'Crafted from lightweight local wood, the Kolintang plays lively rhythms and cheerful melodies at harvest festivals and community concerts in North Sulawesi.',
    funDetail: 'Its name sounds like the notes it plays: "tong, ting, tang!"',
  },
  {
    id: 'art-tifa',
    category: 'instruments',
    name: 'Tifa',
    pronunciation: 'TEE-fah',
    region: 'Papua & Maluku',
    island: 'Papua',
    summary: 'A carved hourglass wooden drum with an energetic heartbeat sound.',
    story:
      'Carved from a hollowed tree trunk and decorated with traditional patterns, the Tifa is held in one hand and tapped with the other to lead welcoming dances and celebrations.',
    funDetail: 'Each Papua tribe carves unique bird and wave symbols onto their Tifa drums.',
  },
  {
    id: 'art-kendang',
    category: 'instruments',
    name: 'Kendang',
    pronunciation: 'KEN-dahng',
    region: 'Java, Sunda & Bali',
    island: 'Java',
    summary: 'A two-headed hand drum that acts as the conductor of a Gamelan group.',
    story:
      'The Kendang drummer signals when the whole orchestra should speed up, slow down, or stop right on cue with the dancers’ footsteps.',
    funDetail: 'Drummers tap both sides of the Kendang with their bare hands to make high and deep beats.',
  },

  // DANCE (6)
  {
    id: 'art-tari-kecak',
    category: 'dance',
    name: 'Tari Kecak',
    pronunciation: 'TAH-ree KEH-chahk',
    region: 'Bali',
    island: 'Bali',
    summary: 'A dramatic sunset circle dance powered by voices chanting "cak-cak-cak!"',
    story:
      'Instead of using musical instruments, dozens of performers sit in a glowing circle and create rhythms together using only their voices and raised hands to tell the Ramayana epic.',
    funDetail: 'It is often performed outdoors at Uluwatu cliff while the sun sets over the ocean.',
    starterUnlocked: true,
  },
  {
    id: 'art-tari-saman',
    category: 'dance',
    name: 'Tari Saman',
    pronunciation: 'TAH-ree SAH-mahn',
    region: 'Aceh',
    island: 'Sumatra',
    summary: 'The famous "Dance of a Thousand Hands" with lightning-fast synchronized claps.',
    story:
      'Dancers kneel shoulder-to-shoulder in one straight row, clapping their hands, tapping their chests, and swaying in perfect harmony faster and faster without missing a beat!',
    funDetail: 'Tari Saman celebrates friendship, teamwork, and welcoming guests to Aceh.',
  },
  {
    id: 'art-tari-pendet',
    category: 'dance',
    name: 'Tari Pendet',
    pronunciation: 'TAH-ree PEN-det',
    region: 'Bali',
    island: 'Bali',
    summary: 'A joyful welcoming dance where dancers scatter colorful flower petals.',
    story:
      'Carrying small silver bowls overflowing with marigold and frangipani petals, Pendet dancers smile warmly and shower blessings as guests arrive at festivals.',
    funDetail: 'Dancers use expressive eye movements called Seledet to add sparkle to every turn!',
  },
  {
    id: 'art-tari-piring',
    category: 'dance',
    name: 'Tari Piring',
    pronunciation: 'TAH-ree PEE-ring',
    region: 'West Sumatra',
    island: 'Sumatra',
    summary: 'An acrobatic dance where performers spin real plates in their palms!',
    story:
      'Created to celebrate a happy rice harvest, Tari Piring dancers swing ceramic plates overhead, behind their backs, and in rapid figure-eights—without dropping a single plate!',
    funDetail: 'Dancers wear little metal rings on their fingers that clink against the plates to keep the beat.',
  },
  {
    id: 'art-tari-jaipong',
    category: 'dance',
    name: 'Tari Jaipong',
    pronunciation: 'TAH-ree JAI-pong',
    region: 'West Java (Sunda)',
    island: 'Java',
    summary: 'An energetic, cheerful Sundanese dance full of playful steps and scarves.',
    story:
      'Danced to the lively beat of Kendang drums, Tari Jaipong mixes graceful scarf waves with fun, spirited moves inspired by traditional martial arts.',
    funDetail: 'Bright colorful Kebayas and flowing silk sashes make Jaipong dancers shine on stage.',
  },
  {
    id: 'art-reog',
    category: 'dance',
    name: 'Reog Ponorogo',
    pronunciation: 'REH-og poh-noh-ROH-goh',
    region: 'East Java',
    island: 'Java',
    summary: 'A mighty parade dance featuring a towering lion-and-peacock feather mask.',
    story:
      'In Reog Ponorogo, a strong performer dances while wearing a giant colorful Barongan mask crowned with hundreds of shimmering peacock feathers.',
    funDetail: 'The huge feathered mask can weigh as much as a big bicycle—and dancers lift it with pure strength!',
  },
];

export const ARTIFACT_MAP: Record<string, CulturalArtifact> = Object.fromEntries(
  ARTIFACTS.map((artifact) => [artifact.id, artifact]),
);

export const QUESTIONS: QuizQuestion[] = [
  // ================= FOOD (10 Questions) =================
  {
    id: 'q-food-1',
    category: 'food',
    prompt: 'Which festive Indonesian dish is shaped like a tall golden mountain of yellow rice?',
    indonesianTerm: 'Nasi Tumpeng',
    pronunciation: 'NAH-see TOOM-peng',
    options: ['Nasi Tumpeng', 'Klepon', 'Papeda', 'Sate Ayam'],
    correctIndex: 0,
    funFact:
      'Nasi Tumpeng gets its sunny yellow color from turmeric spice and is shared at birthdays and happy celebrations!',
    region: 'Java & Bali',
    linkedArtifactId: 'art-nasi-tumpeng',
  },
  {
    id: 'q-food-2',
    category: 'food',
    prompt: 'What creamy island ingredient makes West Sumatra’s famous Rendang sauce so rich?',
    indonesianTerm: 'Rendang',
    pronunciation: 'REN-dahng',
    options: ['Apple juice', 'Coconut milk', 'Orange peel', 'Cold butter'],
    correctIndex: 1,
    funFact:
      'Rendang simmers slowly in coconut milk with lemongrass, ginger, and spices until every bite is packed with flavor.',
    region: 'West Sumatra',
    linkedArtifactId: 'art-rendang',
  },
  {
    id: 'q-food-3',
    category: 'food',
    prompt: 'How is tasty Indonesian Sate Ayam usually served?',
    indonesianTerm: 'Sate Ayam',
    pronunciation: 'SAH-teh AH-yahm',
    options: [
      'Frozen on an ice cream cone',
      'Baked inside a giant pie',
      'Grilled on bamboo skewers with peanut sauce',
      'Mixed into cold cereal',
    ],
    correctIndex: 2,
    funFact:
      'Sate skewers are grilled over glowing charcoal and drizzled with sweet, nutty peanut sauce and Kecap Manis!',
    region: 'Madura & Java',
    linkedArtifactId: 'art-sate',
  },
  {
    id: 'q-food-4',
    category: 'food',
    prompt: 'Gado-Gado is a famous Indonesian dish whose name means "mix-mix." What kind of dish is it?',
    indonesianTerm: 'Gado-Gado',
    pronunciation: 'GAH-doh GAH-doh',
    options: [
      'A colorful vegetable salad with peanut dressing',
      'A sparkling lemon soda',
      'A crispy chocolate waffle',
      'A hot cinnamon soup',
    ],
    correctIndex: 0,
    funFact:
      'Gado-Gado combines fresh veggies, tofu, tempeh, boiled eggs, and crunchy Krupuk crackers under warm peanut sauce.',
    region: 'Jakarta',
    linkedArtifactId: 'art-gado-gado',
  },
  {
    id: 'q-food-5',
    category: 'food',
    prompt: 'What sweet surprise hides inside a chewy green Klepon rice cake?',
    indonesianTerm: 'Klepon',
    pronunciation: 'KLEH-pon',
    options: ['Sour lemon juice', 'Melted palm sugar', 'Salty cheese', 'Crunchy popcorn'],
    correctIndex: 1,
    funFact:
      'Klepon is colored naturally with fragrant pandan leaves and rolled in snowy grated coconut!',
    region: 'Java',
    linkedArtifactId: 'art-klepon',
  },
  {
    id: 'q-food-6',
    category: 'food',
    prompt: 'In Papua and Maluku, what palm-tree porridge is twirled with wooden sticks and eaten with yellow fish soup?',
    indonesianTerm: 'Papeda',
    pronunciation: 'pah-PEH-dah',
    options: ['Papeda', 'Rendang', 'Klepon', 'Gado-Gado'],
    correctIndex: 0,
    funFact:
      'Papeda is made from sago palm starch and has a smooth, stretchy texture that pairs wonderfully with spiced fish broth.',
    region: 'Papua & Maluku',
    linkedArtifactId: 'art-papeda',
  },
  {
    id: 'q-food-7',
    category: 'food',
    prompt: 'Which bright yellow spice gives Nasi Tumpeng its cheerful golden glow?',
    indonesianTerm: 'Kunyit (Turmeric)',
    pronunciation: 'KOO-nyit',
    options: ['Cinnamon', 'Turmeric', 'Vanilla bean', 'Black pepper'],
    correctIndex: 1,
    funFact:
      'Turmeric (Kunyit) has been grown across the Indonesian islands for centuries for both cooking and traditional wellness drinks!',
    region: 'Java & Bali',
    linkedArtifactId: 'art-nasi-tumpeng',
  },
  {
    id: 'q-food-8',
    category: 'food',
    prompt: 'Where in Indonesia did the world-famous spiced dish Rendang originate?',
    indonesianTerm: 'Minangkabau',
    pronunciation: 'mee-nahng-kah-BOW',
    options: ['West Sumatra', 'Papua', 'Bali', 'North Sulawesi'],
    correctIndex: 0,
    funFact:
      'The Minangkabau people of West Sumatra created Rendang for special ceremonies—and today it is loved all around the world!',
    region: 'West Sumatra',
    linkedArtifactId: 'art-rendang',
  },
  {
    id: 'q-food-9',
    category: 'food',
    prompt: 'What crunchy topping is almost always served alongside Gado-Gado?',
    indonesianTerm: 'Krupuk',
    pronunciation: 'KROO-pook',
    options: ['Marshmallows', 'Krupuk crackers', 'Gummy bears', 'Breadsticks'],
    correctIndex: 1,
    funFact:
      'Krupuk are light, crispy crackers that add a fun crunch to almost every Indonesian meal!',
    region: 'Jakarta',
    linkedArtifactId: 'art-gado-gado',
  },
  {
    id: 'q-food-10',
    category: 'food',
    prompt: 'Which fragrant green leaf gives Klepon cakes their pretty green color and sweet smell?',
    indonesianTerm: 'Daun Pandan',
    pronunciation: 'DAH-oon PAHN-dahn',
    options: ['Pine needles', 'Pandan leaf', 'Maple leaf', 'Cabbage leaf'],
    correctIndex: 1,
    funFact:
      'Pandan is sometimes called the "vanilla of Southeast Asia" because it makes cakes and drinks smell amazing!',
    region: 'Java',
    linkedArtifactId: 'art-klepon',
  },

  // ================= CLOTHING (10 Questions) =================
  {
    id: 'q-cloth-1',
    category: 'clothing',
    prompt: 'What melted material do Batik artists use to draw patterns on cloth before dyeing it?',
    indonesianTerm: 'Batik',
    pronunciation: 'BAH-tik',
    options: ['Melted wax', 'Maple syrup', 'Glue sticks', 'Wet sand'],
    correctIndex: 0,
    funFact:
      'Melted wax blocks the dye wherever the artist draws! When the wax is washed away, crisp Batik patterns appear.',
    region: 'Central & East Java',
    linkedArtifactId: 'art-batik',
  },
  {
    id: 'q-cloth-2',
    category: 'clothing',
    prompt: 'What is the name of the tiny copper spout pen used to draw hot wax dots in Batik art?',
    indonesianTerm: 'Canting',
    pronunciation: 'CHAHN-ting',
    options: ['Gamelan', 'Canting', 'Tifa', 'Papeda'],
    correctIndex: 1,
    funFact:
      'Artists hold a wooden-handled Canting like a fountain pen to draw tiny, delicate Kawung and flower dots by hand!',
    region: 'Java',
    linkedArtifactId: 'art-batik',
  },
  {
    id: 'q-cloth-3',
    category: 'clothing',
    prompt: 'Which graceful traditional Indonesian blouse is often embroidered with flowers and paired with a Batik skirt?',
    indonesianTerm: 'Kebaya',
    pronunciation: 'keh-BAH-yah',
    options: ['Kebaya', 'Blangkon', 'Udeng', 'Angklung'],
    correctIndex: 0,
    funFact:
      'Kebaya is celebrated as a symbol of Indonesian grace and is proudly worn during weddings and Kartini Day!',
    region: 'Java & Bali',
    linkedArtifactId: 'art-kebaya',
  },
  {
    id: 'q-cloth-4',
    category: 'clothing',
    prompt: 'What is a Blangkon in traditional Javanese clothing?',
    indonesianTerm: 'Blangkon',
    pronunciation: 'BLAHNG-kon',
    options: [
      'A pair of wooden sandals',
      'A neatly folded Batik hat',
      'A silver ankle bracelet',
      'A bamboo rain umbrella',
    ],
    correctIndex: 1,
    funFact:
      'You can even tell whether a Blangkon comes from Yogyakarta or Solo by checking the shape of the fold at the back!',
    region: 'Yogyakarta & Solo',
    linkedArtifactId: 'art-blangkon',
  },
  {
    id: 'q-cloth-5',
    category: 'clothing',
    prompt: 'Why is Songket cloth from Sumatra nicknamed the "Queen of Fabrics"?',
    indonesianTerm: 'Songket',
    pronunciation: 'SONG-ket',
    options: [
      'It is woven with shimmering gold or silver threads',
      'It glows in the dark using batteries',
      'It is made from banana leaves',
      'It can bounce like rubber',
    ],
    correctIndex: 0,
    funFact:
      'Skilled weavers tuck shiny metallic threads into silk by hand, making Songket sparkle at royal weddings and dances!',
    region: 'Palembang & Sumatra',
    linkedArtifactId: 'art-songket',
  },
  {
    id: 'q-cloth-6',
    category: 'clothing',
    prompt: 'In North Sumatra, Batak families gift a woven shawl called Ulos to share warmth and blessings. What does "Ulos" mean?',
    indonesianTerm: 'Ulos',
    pronunciation: 'OO-los',
    options: ['Crown', 'Blanket', 'River', 'Drum'],
    correctIndex: 1,
    funFact:
      'Long ago, Ulos kept families cozy in the cool mountains near Lake Toba, and today it symbolizes warm love and care.',
    region: 'North Sumatra',
    linkedArtifactId: 'art-ulos',
  },
  {
    id: 'q-cloth-7',
    category: 'clothing',
    prompt: 'On the island of Bali, what is the traditional folded headband worn at temples and festivals?',
    indonesianTerm: 'Udeng',
    pronunciation: 'OO-deng',
    options: ['Udeng', 'Songket', 'Rendang', 'Sasando'],
    correctIndex: 0,
    funFact:
      'The symmetrical folds of a Balinese Udeng remind the wearer to keep peaceful, balanced, and kind thoughts.',
    region: 'Bali',
    linkedArtifactId: 'art-udeng',
  },
  {
    id: 'q-cloth-8',
    category: 'clothing',
    prompt: 'Which famous Batik pattern looks like four neat ovals arranged like a palm fruit blossom?',
    indonesianTerm: 'Batik Kawung',
    pronunciation: 'BAH-tik KAH-woong',
    options: ['Kawung', 'Polka Stripe', 'Checkered Flag', 'Zigzag Star'],
    correctIndex: 0,
    funFact:
      'Look closely at the background of Nusantara Quest—the gentle four-petal geometric motif is Batik Kawung!',
    region: 'Central Java',
    linkedArtifactId: 'art-batik',
  },
  {
    id: 'q-cloth-9',
    category: 'clothing',
    prompt: 'When is National Batik Day celebrated every year across Indonesia?',
    indonesianTerm: 'Hari Batik Nasional',
    pronunciation: 'HAH-ree BAH-tik',
    options: ['January 1', 'October 2', 'July 4', 'December 25'],
    correctIndex: 1,
    funFact:
      'On October 2 every year, kids, teachers, and workers all across Indonesia proudly wear colorful Batik outfits!',
    region: 'Nationwide',
    linkedArtifactId: 'art-kebaya',
  },
  {
    id: 'q-cloth-10',
    category: 'clothing',
    prompt: 'Which region of Sumatra is especially famous for glittering red-and-gold Songket weaving?',
    indonesianTerm: 'Songket Palembang',
    pronunciation: 'SONG-ket pah-LEM-bahng',
    options: ['Palembang', 'Lombok', 'Papua', 'Bali'],
    correctIndex: 0,
    funFact:
      'Palembang weavers pass Songket patterns down from grandmothers to grandchildren, preserving centuries of artistry.',
    region: 'South Sumatra',
    linkedArtifactId: 'art-songket',
  },

  // ================= INSTRUMENTS (10 Questions) =================
  {
    id: 'q-inst-1',
    category: 'instruments',
    prompt: 'How do you play a traditional Sundanese Angklung?',
    indonesianTerm: 'Angklung',
    pronunciation: 'AHNG-kloong',
    options: [
      'Blow into it like a trumpet',
      'Gently shake its bamboo frame',
      'Pluck it like a guitar',
      'Step on it with pedals',
    ],
    correctIndex: 1,
    funFact:
      'Each Angklung plays a single musical note, so groups of students shake them in turns to create joyful melodies together!',
    region: 'West Java',
    linkedArtifactId: 'art-angklung',
  },
  {
    id: 'q-inst-2',
    category: 'instruments',
    prompt: 'What natural plant is used to craft an Angklung instrument?',
    indonesianTerm: 'Bambu',
    pronunciation: 'BAHM-boo',
    options: ['Bamboo', 'Cactus', 'Pine cones', 'Seaweed'],
    correctIndex: 0,
    funFact:
      'Special black bamboo is dried for months so every tube rings with a clear, warm wooden chime.',
    region: 'West Java',
    linkedArtifactId: 'art-angklung',
  },
  {
    id: 'q-inst-3',
    category: 'instruments',
    prompt: 'Which traditional Indonesian orchestra features shimmering bronze gongs, metallophones, and drums?',
    indonesianTerm: 'Gamelan',
    pronunciation: 'GAH-meh-lahn',
    options: ['Gamelan', 'Accordion', 'Bagpipes', 'Harmonica'],
    correctIndex: 0,
    funFact:
      'Gamelan music is the magical soundtrack behind Javanese and Balinese dances and Wayang shadow puppet stories!',
    region: 'Java & Bali',
    linkedArtifactId: 'art-gamelan',
  },
  {
    id: 'q-inst-4',
    category: 'instruments',
    prompt: 'The Sasando from Rote Island sounds like a gentle harp. What natural material forms its fan-shaped sound bowl?',
    indonesianTerm: 'Sasando',
    pronunciation: 'sah-SAHN-doh',
    options: ['Dried lontar palm leaves', 'Seashells', 'Clay bricks', 'Glass bottles'],
    correctIndex: 0,
    funFact:
      'The curved lontar palm leaf works like a natural speaker, amplifying the Sasando’s sweet plucked strings!',
    region: 'East Nusa Tenggara',
    linkedArtifactId: 'art-sasando',
  },
  {
    id: 'q-inst-5',
    category: 'instruments',
    prompt: 'Which wooden xylophone from North Sulawesi got its name from its cheerful "tong-ting-tang" sound?',
    indonesianTerm: 'Kolintang',
    pronunciation: 'koh-LIN-tahng',
    options: ['Kolintang', 'Tifa', 'Gamelan', 'Kendang'],
    correctIndex: 0,
    funFact:
      'Kolintang players use padded sticks to tap rows of smooth wooden bars, playing lively island songs!',
    region: 'North Sulawesi',
    linkedArtifactId: 'art-kolintang',
  },
  {
    id: 'q-inst-6',
    category: 'instruments',
    prompt: 'From Papua and Maluku comes the carved hourglass drum called Tifa. How is it played?',
    indonesianTerm: 'Tifa',
    pronunciation: 'TEE-fah',
    options: [
      'Held under one arm and tapped with the hand',
      'Bowed with horsehair',
      'Whistled through like a flute',
      'Spun like a top',
    ],
    correctIndex: 0,
    funFact:
      'The Tifa sets the energetic heartbeat for welcoming dances, boat races, and village festivals in Papua and Maluku!',
    region: 'Papua & Maluku',
    linkedArtifactId: 'art-tifa',
  },
  {
    id: 'q-inst-7',
    category: 'instruments',
    prompt: 'In a Gamelan orchestra, which two-headed hand drum acts like the conductor to guide the speed?',
    indonesianTerm: 'Kendang',
    pronunciation: 'KEN-dahng',
    options: ['Kendang', 'Sasando', 'Angklung', 'Triangle'],
    correctIndex: 0,
    funFact:
      'All the Gamelan musicians listen closely to the Kendang drummer to know when to speed up, play softly, or finish together!',
    region: 'Java & Bali',
    linkedArtifactId: 'art-kendang',
  },
  {
    id: 'q-inst-8',
    category: 'instruments',
    prompt: 'What kind of mallet do Gamelan musicians use to strike the big hanging bronze gongs?',
    indonesianTerm: 'Gong Ageng',
    pronunciation: 'gong AH-geng',
    options: [
      'A soft padded wooden mallet',
      'A plastic ruler',
      'A metal hammer',
      'A paintbrush',
    ],
    correctIndex: 0,
    funFact:
      'The soft padded mallet makes the giant Gong Ageng produce a deep, peaceful hum that fills the whole room.',
    region: 'Java & Bali',
    linkedArtifactId: 'art-gamelan',
  },
  {
    id: 'q-inst-9',
    category: 'instruments',
    prompt: 'Which island region is home to the harp-like Sasando instrument?',
    indonesianTerm: 'Pulau Rote',
    pronunciation: 'POO-low ROH-teh',
    options: ['Rote Island (East Nusa Tenggara)', 'Sumatra', 'Kalimantan', 'Jakarta'],
    correctIndex: 0,
    funFact:
      'Rote Island is Indonesia’s southernmost island, and the Sasando is one of its proudest musical treasures!',
    region: 'East Nusa Tenggara',
    linkedArtifactId: 'art-sasando',
  },
  {
    id: 'q-inst-10',
    category: 'instruments',
    prompt: 'What special decorations are often carved onto wooden Tifa drums in Papua?',
    indonesianTerm: 'Ukiran Papua',
    pronunciation: 'oo-KEE-rahn',
    options: [
      'Traditional bird, wave, and nature motifs',
      'Numbers from a calendar',
      'Traffic signs',
      'Snowflakes',
    ],
    correctIndex: 0,
    funFact:
      'Every carved pattern on a Tifa tells a proud story about the forests, rivers, and animals of eastern Indonesia.',
    region: 'Papua',
    linkedArtifactId: 'art-tifa',
  },

  // ================= DANCE (10 Questions) =================
  {
    id: 'q-dance-1',
    category: 'dance',
    prompt: 'In Bali’s famous Tari Kecak, what creates all the thrilling rhythm instead of musical instruments?',
    indonesianTerm: 'Tari Kecak',
    pronunciation: 'TAH-ree KEH-chahk',
    options: [
      'Performers chanting "cak-cak-cak" together in a circle',
      'A giant brass marching band',
      'Electric keyboards',
      'Ringing school bells',
    ],
    correctIndex: 0,
    funFact:
      'Dozens of seated performers weave their voices and waving hands together to tell the exciting story of the Ramayana!',
    region: 'Bali',
    linkedArtifactId: 'art-tari-kecak',
  },
  {
    id: 'q-dance-2',
    category: 'dance',
    prompt: 'Which famous dance from Aceh is nicknamed the "Dance of a Thousand Hands"?',
    indonesianTerm: 'Tari Saman',
    pronunciation: 'TAH-ree SAH-mahn',
    options: ['Tari Saman', 'Tari Piring', 'Tari Pendet', 'Reog Ponorogo'],
    correctIndex: 0,
    funFact:
      'Tari Saman dancers kneel in a neat line and clap in dazzling, super-fast waves without a single drum!',
    region: 'Aceh',
    linkedArtifactId: 'art-tari-saman',
  },
  {
    id: 'q-dance-3',
    category: 'dance',
    prompt: 'What do Balinese Tari Pendet dancers carry in silver bowls to welcome honored guests?',
    indonesianTerm: 'Tari Pendet',
    pronunciation: 'TAH-ree PEN-det',
    options: [
      'Colorful flower petals',
      'Shiny marbles',
      'Paper airplanes',
      'Seashells',
    ],
    correctIndex: 0,
    funFact:
      'Tossing bright marigold and frangipani petals in Tari Pendet is Bali’s joyful way of saying "Welcome!"',
    region: 'Bali',
    linkedArtifactId: 'art-tari-pendet',
  },
  {
    id: 'q-dance-4',
    category: 'dance',
    prompt: 'What surprising everyday object do Tari Piring dancers spin and balance in their hands?',
    indonesianTerm: 'Tari Piring',
    pronunciation: 'TAH-ree PEE-ring',
    options: ['Plates', 'Books', 'Umbrellas', 'Kites'],
    correctIndex: 0,
    funFact:
      'Piring means "plate" in Indonesian! Dancers twirl plates quickly to celebrate a joyful rice harvest in West Sumatra.',
    region: 'West Sumatra',
    linkedArtifactId: 'art-tari-piring',
  },
  {
    id: 'q-dance-5',
    category: 'dance',
    prompt: 'Which lively, joyful dance from West Java features bright Kebayas, flowing scarves, and energetic Kendang beats?',
    indonesianTerm: 'Tari Jaipong',
    pronunciation: 'TAH-ree JAI-pong',
    options: ['Tari Jaipong', 'Tari Kecak', 'Tari Saman', 'Tari Piring'],
    correctIndex: 0,
    funFact:
      'Tari Jaipong was created in West Java in the 1970s and quickly became a favorite celebration dance across Indonesia!',
    region: 'West Java',
    linkedArtifactId: 'art-tari-jaipong',
  },
  {
    id: 'q-dance-6',
    category: 'dance',
    prompt: 'In East Java’s Reog Ponorogo dance, what dazzling feathers decorate the giant lion mask?',
    indonesianTerm: 'Reog Ponorogo',
    pronunciation: 'REH-og poh-noh-ROH-goh',
    options: ['Peacock feathers', 'Penguin feathers', 'Owl feathers', 'Seagull feathers'],
    correctIndex: 0,
    funFact:
      'Hundreds of shimmering green-and-blue peacock feathers fan out above the lion head, making the mask over two meters tall!',
    region: 'East Java',
    linkedArtifactId: 'art-reog',
  },
  {
    id: 'q-dance-7',
    category: 'dance',
    prompt: 'How do Tari Saman dancers position themselves while performing their synchronized claps?',
    indonesianTerm: 'Tari Saman',
    pronunciation: 'TAH-ree SAH-mahn',
    options: [
      'Kneeling close together in one straight row',
      'Standing on stilts',
      'Sitting on bicycles',
      'Hiding behind a curtain',
    ],
    correctIndex: 0,
    funFact:
      'Sitting shoulder-to-shoulder helps Tari Saman dancers feel the rhythm together as one united team!',
    region: 'Aceh',
    linkedArtifactId: 'art-tari-saman',
  },
  {
    id: 'q-dance-8',
    category: 'dance',
    prompt: 'What special facial movement makes Balinese dancers like those in Tari Pendet extra expressive?',
    indonesianTerm: 'Seledet',
    pronunciation: 'seh-LEH-det',
    options: [
      'Quick, sparkling side-to-side eye glances',
      'Puffing out their cheeks',
      'Closing their eyes the whole time',
      'Wiggling their ears',
    ],
    correctIndex: 0,
    funFact:
      'Young Balinese dancers practice Seledet eye movements along with graceful finger poses from an early age!',
    region: 'Bali',
    linkedArtifactId: 'art-tari-pendet',
  },
  {
    id: 'q-dance-9',
    category: 'dance',
    prompt: 'What do Tari Piring dancers wear on their fingers to make a musical clinking rhythm against the plates?',
    indonesianTerm: 'Cincin',
    pronunciation: 'CHIN-chin',
    options: ['Small metal rings', 'Foam gloves', 'Paper clips', 'Wooden spoons'],
    correctIndex: 0,
    funFact:
      'The tiny rings tap softly against the bottom of each plate, adding a lively metallic beat to the music!',
    region: 'West Sumatra',
    linkedArtifactId: 'art-tari-piring',
  },
  {
    id: 'q-dance-10',
    category: 'dance',
    prompt: 'What time of day is Bali’s cliffside Tari Kecak most famously performed?',
    indonesianTerm: 'Senja (Sunset)',
    pronunciation: 'SEN-jah',
    options: ['At golden sunset', 'At 3 in the morning', 'During a snowstorm', 'At noon indoors'],
    correctIndex: 0,
    funFact:
      'As the orange sunset fades into night, glowing oil lamps light up the center of the Kecak circle!',
    region: 'Bali',
    linkedArtifactId: 'art-tari-kecak',
  },
];

export const LEVEL_TABLE: Array<{ level: number; title: string; minXp: number }> = [
  { level: 1, title: 'Island Beginner', minXp: 0 },
  { level: 2, title: 'Wayfarer Scout', minXp: 150 },
  { level: 3, title: 'Batik Apprentice', minXp: 350 },
  { level: 4, title: 'Spice Seeker', minXp: 600 },
  { level: 5, title: 'Archipelago Guide', minXp: 900 },
  { level: 6, title: 'Gamelan Keeper', minXp: 1300 },
  { level: 7, title: 'Heritage Scholar', minXp: 1800 },
  { level: 8, title: 'Nusantara Voyager', minXp: 2400 },
  { level: 9, title: 'Culture Guardian', minXp: 3100 },
  { level: 10, title: 'Nusantara Legend', minXp: 4000 },
];

export function getLevelInfo(xp: number): LevelInfo {
  let currentIndex = 0;
  for (let i = 0; i < LEVEL_TABLE.length; i++) {
    if (xp >= LEVEL_TABLE[i].minXp) {
      currentIndex = i;
    }
  }
  const current = LEVEL_TABLE[currentIndex];
  const next = LEVEL_TABLE[currentIndex + 1];

  if (!next) {
    return {
      level: current.level,
      title: current.title,
      currentLevelXp: xp - current.minXp,
      nextLevelXp: 1,
      progressPercent: 100,
      isMaxLevel: true,
    };
  }

  const span = next.minXp - current.minXp;
  const gained = xp - current.minXp;
  return {
    level: current.level,
    title: current.title,
    currentLevelXp: gained,
    nextLevelXp: span,
    progressPercent: Math.min(100, Math.max(0, Math.round((gained / span) * 100))),
    isMaxLevel: false,
  };
}

export function getComboMultiplier(streak: number): number {
  if (streak >= 7) return 3;
  if (streak >= 5) return 2;
  if (streak >= 3) return 1.5;
  return 1;
}

export const BADGES: BadgeDefinition[] = [
  {
    id: 'badge-first-quest',
    title: 'First Voyage',
    description: 'Completed your very first Nusantara Quest session.',
    hint: 'Finish any 10-question quiz session.',
    icon: 'compass',
    checkUnlocked: (p) => p.totalQuizzesCompleted >= 1,
  },
  {
    id: 'badge-streak-3',
    title: 'Rising Spark',
    description: 'Answered 3 questions in a row without a miss!',
    hint: 'Reach a 3x answer streak in any quiz.',
    icon: 'spark',
    checkUnlocked: (p) => p.bestStreak >= 3,
  },
  {
    id: 'badge-streak-5',
    title: 'Golden Streak',
    description: 'Built an awesome 5-answer combo streak!',
    hint: 'Reach a 5-answer streak in any quiz.',
    icon: 'flame',
    checkUnlocked: (p) => p.bestStreak >= 5,
  },
  {
    id: 'badge-food-explorer',
    title: 'Spice Taster',
    description: 'Scored at least 7/10 on the Indonesian Food Quest.',
    hint: 'Score 7 or higher in the Food category.',
    icon: 'food',
    checkUnlocked: (p) => p.categoryStats.food.bestScore >= 7,
  },
  {
    id: 'badge-clothing-explorer',
    title: 'Batik Weaver',
    description: 'Scored at least 7/10 on the Traditional Clothing Quest.',
    hint: 'Score 7 or higher in the Clothing category.',
    icon: 'clothing',
    checkUnlocked: (p) => p.categoryStats.clothing.bestScore >= 7,
  },
  {
    id: 'badge-instruments-explorer',
    title: 'Gamelan Virtuoso',
    description: 'Scored at least 7/10 on the Instruments Quest.',
    hint: 'Score 7 or higher in the Instruments category.',
    icon: 'instruments',
    checkUnlocked: (p) => p.categoryStats.instruments.bestScore >= 7,
  },
  {
    id: 'badge-dance-explorer',
    title: 'Stage Star',
    description: 'Scored at least 7/10 on the Traditional Dance Quest.',
    hint: 'Score 7 or higher in the Dance category.',
    icon: 'dance',
    checkUnlocked: (p) => p.categoryStats.dance.bestScore >= 7,
  },
  {
    id: 'badge-perfect-10',
    title: 'Perfect 10',
    description: 'Answered all 10 questions right in a single quest!',
    hint: 'Get a 10/10 score in any quest.',
    icon: 'trophy',
    checkUnlocked: (p) => p.perfectQuizzes >= 1,
  },
  {
    id: 'badge-artifacts-10',
    title: 'Junior Curator',
    description: 'Discovered 10 cultural artifacts in the Nusantara Gallery.',
    hint: 'Unlock 10 artifacts by playing quizzes.',
    icon: 'scroll',
    checkUnlocked: (p) => p.unlockedArtifactIds.length >= 10,
  },
  {
    id: 'badge-artifacts-18',
    title: 'Treasure Seeker',
    description: 'Discovered 18 cultural artifacts across the islands.',
    hint: 'Unlock 18 artifacts in the Gallery.',
    icon: 'treasure',
    checkUnlocked: (p) => p.unlockedArtifactIds.length >= 18,
  },
  {
    id: 'badge-artifacts-all',
    title: 'Master Collector',
    description: 'Collected all 24 Nusantara cultural artifacts!',
    hint: 'Discover all 24 artifacts in the Gallery.',
    icon: 'crown',
    checkUnlocked: (p) => p.unlockedArtifactIds.length >= ARTIFACTS.length,
  },
  {
    id: 'badge-level-5',
    title: 'Archipelago Guide',
    description: 'Reached Explorer Level 5 through dedication and curiosity.',
    hint: 'Earn enough XP to reach Level 5.',
    icon: 'star',
    checkUnlocked: (_p, level) => level >= 5,
  },
];

export const STARTER_ARTIFACT_IDS = ARTIFACTS.filter((a) => a.starterUnlocked).map(
  (a) => a.id,
);

export function buildQuizDeck(selection: CategoryId | 'mixed'): QuizQuestion[] {
  const shuffle = <T,>(items: T[]): T[] => {
    const copy = [...items];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  };

  if (selection === 'mixed') {
    const byCat: CategoryId[] = ['food', 'clothing', 'instruments', 'dance'];
    const picked: QuizQuestion[] = [];
    // Pick 2 from each category + 2 random extras for balanced 10-question mixed play
    byCat.forEach((cat) => {
      const pool = shuffle(QUESTIONS.filter((q) => q.category === cat));
      picked.push(...pool.slice(0, 2));
    });
    const pickedIds = new Set(picked.map((q) => q.id));
    const remaining = shuffle(QUESTIONS.filter((q) => !pickedIds.has(q.id)));
    return shuffle([...picked, ...remaining.slice(0, 2)]).slice(0, 10);
  }

  const categoryPool = QUESTIONS.filter((q) => q.category === selection);
  return shuffle(categoryPool).slice(0, 10);
}
