export type PageId = 'home' | 'about' | 'services' | 'gallery' | 'social' | 'contact';

export interface ProgramInfo {
  id: 'playgroup' | 'nursery' | 'lkg' | 'ukg';
  name: string;
  ageRange: string;
  timing: string;
  stageLabel: string;
  image: string;
  imageAlt: string;
  accentHex: string;
  surfaceTint: string;
  summary: string;
  focusAreas: string[];
  dailyRhythm: string;
  outcome: string;
}

export interface PedagogyPillar {
  id: 'philosophy' | 'montessori' | 'kreedo' | 'teachers';
  index: string;
  title: string;
  subtitle: string;
  accentColor: string;
  lead: string;
  points: string[];
  closing: string;
  image?: string;
  imageAlt?: string;
}

export interface AchievementItem {
  year: string;
  title: string;
  organization: string;
  detail: string;
}

export interface OralBookCategory {
  id: string;
  title: string;
  description: string;
  highlights: string[];
}

export interface AdmissionStep {
  step: string;
  title: string;
  description: string;
}

export interface GalleryItem {
  id: string;
  category: 'certificates' | 'classroom' | 'activities' | 'outdoor';
  title: string;
  subtitle: string;
  year?: string;
  image: string;
  alt: string;
}

export const SCHOOL_IDENTITY = {
  name: 'Early Wings Preschool',
  shortName: 'Early Wings',
  tagline: 'Rise ~ Rooted Wings Within',
  foundedDate: '9th June 2016',
  location: 'Kanuru, Vijayawada, Andhra Pradesh',
  fullAddress: [
    'Early Wings Preschool',
    'Chalasani Nagar 3rd line,',
    'N G Wilson road,',
    'Kanuru,',
    'Vijayawada 520007.',
  ],
  timings: {
    days: 'Monday to Friday',
    playgroupNursery: '9:00 AM to 12:30 PM — Playgroup & Nursery',
    lkgUkg: '9:00 AM to 3:00 PM — LKG & UKG',
    holidays: 'Saturday & Sunday: Holiday',
  },
  belief: 'Quality Education is a Necessity, Not a Luxury.',
  visionQuote:
    'Train up a child in the way he should go: and when he is old, he will not depart from it.',
  visionSource: 'Proverbs 22:6',
  promise:
    "At Early Wings Preschool, we don't simply prepare children for the next class. We prepare them for life.",
  closingLine: 'Strong Foundation Today, Confident Learners Tomorrow.',
  heroLead: 'Laying the Foundation for Life and Unlocking Human Potential in the Early Years.',
  contact: {
    phone: '9100818264',
    phoneHref: 'tel:+919100818264',
    whatsappNumber: '919100818264',
    whatsappUrl:
      'https://wa.me/919100818264?text=Hello%20Early%20Wings%20Preschool%2C%20I%20would%20like%20to%20enquire%20about%20admissions.',
    email: 'earlywingspreschoolvijayawada@gmail.com',
    facebookUrl: 'https://www.facebook.com/share/1A1M9rq4vp/',
    instagramUrl: 'https://www.instagram.com/earlywingspreschool?utm_source=qr&mdxt=cXdqc2pzMnlnZXN5',
    youtubeUrl: 'https://youtube.com/@karunamainandhamuri1688?si=RGFpaVCMBf7viJ0w',
    youtubeChannelUrl: 'https://youtube.com/@earlywings2039?si=1lSO7joZ0-gFE2lk',
  },
};

export function buildWhatsAppEnquiryUrl(details?: {
  parentName?: string;
  childName?: string;
  program?: string;
  phone?: string;
  email?: string;
  message?: string;
}): string {
  const lines = ['Hello Early Wings Preschool, I would like to enquire about admissions.'];
  if (details?.parentName?.trim()) lines.push(`Parent Name: ${details.parentName.trim()}`);
  if (details?.childName?.trim()) lines.push(`Child Name: ${details.childName.trim()}`);
  if (details?.program?.trim()) lines.push(`Programme: ${details.program.trim()}`);
  if (details?.phone?.trim()) lines.push(`Mobile: ${details.phone.trim()}`);
  if (details?.email?.trim()) lines.push(`Email: ${details.email.trim()}`);
  if (details?.message?.trim()) lines.push(`Message: ${details.message.trim()}`);
  return `https://wa.me/919100818264?text=${encodeURIComponent(lines.join('\n'))}`;
}

export const HERO_MILESTONES = [
  {
    value: 'Top 100',
    label: 'Preschool in India',
    subtext: 'ECDLA National Award (2023)',
  },
  {
    value: 'Top 50',
    label: 'Preschool in India',
    subtext: 'EYES National Ranking (2024)',
  },
  {
    value: 'Woman Acharya',
    label: 'Of the Year (2024)',
    subtext: 'Ek Nari 100 Pe Bhari Award',
  },
  {
    value: '10 Years',
    label: 'Dr. Kiran Bedi Honours',
    subtext: 'Outstanding Contribution to Early Education (10 Oct 2026)',
  },
  {
    value: '2–6 Yrs',
    label: 'Ages Nurtured',
    subtext: 'Playgroup, Nursery, LKG & UKG',
  },
];

export const PROGRAMS: ProgramInfo[] = [
  {
    id: 'playgroup',
    name: 'Playgroup',
    ageRange: '2 – 3 Years',
    timing: 'Mon – Fri · 9:00 AM – 12:30 PM',
    stageLabel: 'First Steps in Discovery',
    image: '/images/classroom/playgroup_montessori_cylinder_blocks.jpg',
    imageAlt: 'Early Wings Playgroup toddlers working with Montessori knobbed cylinder blocks on floor mats',
    accentHex: '#F59E0B',
    surfaceTint: 'bg-amber-50 border-amber-200',
    summary:
      'Gentle transition from home to school focused on early communication, vocabulary building, sensory exploration, motor skills, and warm social interaction.',
    focusAreas: [
      'Early Communication & Vocabulary Building',
      'Tactile & Sensory Exploration',
      'Fine & Gross Motor Coordination',
      'Warm Social Interaction & Routine Comfort',
    ],
    dailyRhythm:
      'Circle time songs, guided Montessori sensorial trays, free play, storytelling, and joyful movement.',
    outcome:
      'Builds emotional security, curiosity, and comfortable independence in a safe classroom community.',
  },
  {
    id: 'nursery',
    name: 'Nursery',
    ageRange: '3 – 4 Years',
    timing: 'Mon – Fri · 9:00 AM – 12:30 PM',
    stageLabel: 'Language & Sensory Foundations',
    image: '/images/classroom/nursery_phonics_teacher_guidance.jpg',
    imageAlt: 'Early Wings Nursery educator guiding a student with phonics sound cards in the Montessori classroom',
    accentHex: '#0284C7',
    surfaceTint: 'bg-sky-50 border-sky-200',
    summary:
      'Structured foundation in language readiness, phonics awareness, early numbers, shapes, colours, rich vocabulary, and everyday environmental awareness.',
    focusAreas: [
      'Language Readiness & Phonics Sounds',
      'Numbers, Shapes & Colour Recognition',
      'Practical Life Independence Skills',
      'Environmental Awareness & Oral Book Rhymes',
    ],
    dailyRhythm:
      'Kreedo hands-on learning lab, phonics sound games, Early Wings Oral Book recitation, and creative craft.',
    outcome:
      'Develops expressive speech, concentration, observation habits, and eagerness to explore new concepts.',
  },
  {
    id: 'lkg',
    name: 'LKG',
    ageRange: '4 – 5 Years',
    timing: 'Mon – Fri · 9:00 AM – 3:00 PM',
    stageLabel: 'Early Literacy & Logical Thinking',
    image: '/images/classroom/lkg_montessori_number_rods.jpg',
    imageAlt: 'Early Wings LKG students arranging colorful Montessori number rods on classroom floor mats',
    accentHex: '#059669',
    surfaceTint: 'bg-emerald-50 border-emerald-200',
    summary:
      'Progressive exploration of early reading and writing, concrete mathematical understanding, sensorial refinement, logical thinking, and theme-based learning.',
    focusAreas: [
      'Early Reading, Phonics Blending & Writing',
      'Concrete Mathematical Understanding',
      'Sensorial Refinement & Logical Thinking',
      'Theme-Based Discovery & Telugu/English Oral Book',
    ],
    dailyRhythm:
      'Montessori numeracy & language stations, thematic projects, puppet storytelling, and collaborative group work.',
    outcome:
      'Strengthens foundational literacy, problem-solving confidence, and respectful classroom habits.',
  },
  {
    id: 'ukg',
    name: 'UKG',
    ageRange: '5 – 6 Years',
    timing: 'Mon – Fri · 9:00 AM – 3:00 PM',
    stageLabel: 'School & Life Readiness',
    image: '/images/classroom/ukg_movable_alphabet_word_building.jpg',
    imageAlt: 'Early Wings UKG student building digraph words with the Montessori movable alphabet box',
    accentHex: '#E11D48',
    surfaceTint: 'bg-rose-50 border-rose-200',
    summary:
      'Comprehensive preparation covering advanced language readiness, fluent reading and writing, mathematical operations, environmental studies, reasoning, and primary school readiness.',
    focusAreas: [
      'Fluent Reading, Comprehension & Writing',
      'Mathematics, Reasoning & Problem Solving',
      'Environmental Studies (EVS) & General Knowledge',
      'Vemana Padyalu, National Songs & Stage Confidence',
    ],
    dailyRhythm:
      'Structured Kreedo & Montessori mastery labs, EVS inquiry, Oral Book mastery, and leadership responsibilities.',
    outcome:
      'Graduates confident, compassionate, independent learners prepared for primary schooling and life beyond.',
  },
];

export const MAJOR_LEARNING_AREAS = [
  'English Language and Phonics',
  'Mathematics and Logical Thinking',
  'Environmental Studies (EVS)',
  'Sensorial Development',
  'Practical Life Skills',
  'Theme-Based Learning',
  'Creative Expression',
  'General Knowledge',
  'Social and Emotional Development',
];

export const PEDAGOGY_PILLARS: PedagogyPillar[] = [
  {
    id: 'philosophy',
    index: '01',
    title: 'Our Educational Philosophy',
    subtitle: 'Nurturing the whole child — physically, intellectually, socially, emotionally, creatively & morally',
    accentColor: '#F59E0B',
    image: '/images/staff/staff_team_and_students_lawn_celebration.jpg',
    imageAlt: 'Early Wings teachers and happy students giving thumbs-up together on the preschool garden lawn',
    lead: 'We believe every child is unique, capable, and naturally curious. Children learn best when given opportunities to explore, experience, question, discover, and create.',
    points: [
      'Explore surroundings and learn independently',
      'Develop curiosity, creativity, and imagination',
      'Build confidence and communication skills',
      'Develop logical thinking and problem-solving abilities',
      'Practise kindness, respect, discipline, and responsibility',
      'Develop social, emotional awareness and enjoy meaningful experiences',
    ],
    closing:
      'Our focus is on nurturing the whole child rather than rushing rote memorisation.',
  },
  {
    id: 'montessori',
    index: '02',
    title: 'Montessori-Based Learning',
    subtitle: 'Hands-on experiences, purposeful activities, and self-discovery',
    accentColor: '#0284C7',
    image: '/images/classroom/classroom_montessori_decimal_math_work_cycle.jpg',
    imageAlt: 'Montessori decimal system and place value math work cycle on classroom floor mats',
    lead: 'Children interact with purposeful Montessori materials that help them understand concepts through observation, manipulation, and exploration.',
    points: [
      'Practical Life Activities',
      'Sensorial Exploration',
      'Language Development',
      'Mathematical Concepts',
      'Environmental Awareness',
      'Fine and Gross Motor Development',
      'Independent Learning and Problem Solving',
    ],
    closing:
      'We encourage independence, concentration, coordination, order, and a natural love for learning.',
  },
  {
    id: 'kreedo',
    index: '03',
    title: 'Powered by Kreedo Early Childhood Solutions',
    subtitle: 'Kreedo Early Childhood Solutions, Bengaluru',
    accentColor: '#059669',
    image: '/images/classroom/classroom_kreedo_math_and_science_murals.jpg',
    imageAlt: 'Children working with Kreedo number materials in front of classroom science murals',
    lead: 'Early Wings Preschool is proudly powered by Kreedo Early Childhood Solutions, Bengaluru — delivering an activity-based curriculum, concrete sensorial materials, and verified child outcomes.',
    points: [
      'Structured learning framework.',
      'Montessori-inspired learning materials.',
      'Activity-based curriculum.',
      'Age-appropriate learning experiences.',
      'Teacher training and pedagogical guidance.',
    ],
    closing:
      'We integrate the structured Kreedo approach with Montessori principles and child-centred teaching practices.',
  },
  {
    id: 'teachers',
    index: '04',
    title: 'Our Teachers — The Heart of Early Wings',
    subtitle: 'Knowledgeable, caring, and responsible facilitators trained in Montessori & Kreedo',
    accentColor: '#E11D48',
    image: '/images/staff/staff_faculty_educators_garden_group.jpg',
    imageAlt: 'Early Wings certified Montessori teachers and educators team in the school garden',
    lead: 'Our teachers are not merely instructors; they are facilitators who guide children towards discovery, confidence, and independence.',
    points: [
      'Understanding early childhood development',
      'Montessori-based & activity-based classroom practices',
      'Child observation and individual attention',
      'Positive communication and encouragement',
      'Creating a joyful, respectful, and stimulating classroom environment',
    ],
    closing:
      'Every daily routine balances structured learning with play, stories, movement, creative expression, and social interaction.',
  },
];

export const TEACHING_METHODOLOGY_LIST = [
  'Montessori Methodology',
  'Kreedo Learning Framework',
  'Play-Based Learning',
  'Experiential Learning',
  'Theme-Based Teaching',
  'Sensorial Activities',
  'Storytelling and Puppet Shows',
  'Circle Time and Group Interaction',
  'Practical Life Experiences',
  'Activity-Based Learning',
];

export const KREEDO_POWERED = {
  badge: 'Powered by...',
  partner: 'Kreedo Early Childhood Solutions. Bengaluru.',
  pillars: [
    'Structured learning framework.',
    'Montessori-inspired learning materials.',
    'Activity-based curriculum.',
    'Age-appropriate learning experiences.',
    'Teacher training and pedagogical guidance.',
  ],
  summary:
    'Early Wings Preschool is proudly powered by Kreedo Early Childhood Solutions, Bengaluru — providing structured learning frameworks, Montessori-inspired learning materials, and ongoing teacher training.',
};

export const EARLY_WINGS_ORAL_BOOK = {
  title: 'EARLY WINGS ORAL BOOK',
  subtitle: "A Child's Oral Companion – Playgroup to Grade 2",
  image: '/images/early_wings_oral_book_showcase.jpg',
  alt: 'Early Wings Oral Book — A Child’s Oral Companion Playgroup to Grade 2 authored by Karunamai Nandamuri',
  authorship:
    'An exclusive educational resource thoughtfully compiled and authored by Karunamai Nandamuri, Founder & Principal of Early Wings Preschool.',
  quote:
    'Let us fill little hearts with big truths, simple words with deep roots and young wings with the courage to fly.',
  purpose:
    "Designed to enrich children's vocabulary, communication, memory and general knowledge through age-appropriate oral learning.",
  includes: [
    'English and Telugu Poems',
    'National Songs',
    'Vemana Padyalu',
    'General Knowledge Topics',
    'Age-Appropriate Oral Learning Content',
  ],
  benefits: [
    { title: 'Enriches Language Development', desc: 'Bilingual phonics & expressive vocabulary' },
    { title: 'Strengthens Memory and Recall', desc: 'Rhythmic recitation & active listening' },
    { title: 'Builds Cultural Awareness', desc: 'Telugu Vemana padyalu & national songs' },
    { title: 'Expands General Knowledge', desc: 'Real-world science & community awareness' },
    { title: 'Nurtures Confidence and Expression', desc: 'Joyful stage speaking & assembly presence' },
  ],
  outcome:
    'A meaningful learning companion that nurtures confident expression, strong language foundations and joyful learning.',
  tagline: 'Curated with Purpose, Created with Love. Rooted in values for little learners.',
};

export const ORAL_BOOK_CATEGORIES: OralBookCategory[] = [
  {
    id: 'poems',
    title: 'Telugu & English Rhymes and Poems',
    description:
      'Rhythmic bilingual verses curated for Playgroup to Grade 2 to build pronunciation, expressive vocabulary, and confident everyday recitation.',
    highlights: ['Bilingual phonetic rhythm', 'Memory & listening fluency', 'Daily joyful recitation'],
  },
  {
    id: 'national',
    title: 'National Songs',
    description:
      'Patriotic anthems and civic verses that cultivate gratitude, unity, respect for our nation, and poised assembly stage participation.',
    highlights: ['Civic & cultural pride', 'Group singing harmony', 'Assembly stage readiness'],
  },
  {
    id: 'vemana',
    title: 'Vemana Padyalu',
    description:
      'Timeless Telugu moral verses introduced with child-friendly explanations to nurture ethical thinking, humility, and deep cultural roots.',
    highlights: ['Mother-tongue heritage', 'Moral character lessons', 'Age-appropriate meaning'],
  },
  {
    id: 'gk',
    title: 'General Knowledge',
    description:
      'Structured age-appropriate oral facts covering nature, science, community helpers, seasons, healthy habits, and the world around us.',
    highlights: ['Curiosity-driven inquiry', 'Conversational awareness', 'Real-world connections'],
  },
  {
    id: 'topics',
    title: 'Age-Appropriate Learning Topics',
    description:
      'Developmentally progressive thematic modules spanning Playgroup, Nursery, LKG, UKG, and Grade 1 & 2 for strong conceptual foundations.',
    highlights: ['Playgroup to Grade 2', 'Structured progression', 'Lifelong learning companion'],
  },
];

export const ORAL_BOOK_AUTHORSHIP =
  'An exclusive educational resource thoughtfully compiled and authored by Karunamai Nandamuri, Founder & Principal of Early Wings Preschool.';

export const EXPERIENTIAL_ACTIVITIES = [
  'Yoga and physical activities',
  'Art and Craft',
  'Dance, Music and Songs',
  'Storytelling and Puppet Shows',
  'Gardening and Cooking',
  'Life Skills and Practical Activities',
  'Cultural and Festival Celebrations',
  'Sports and Special Days',
  'Educational Field Trips',
  'Annual Day Celebrations',
];

export const LEARNING_THEMES = [
  'All About Me',
  'Transportation',
  'Earth and Nature',
  'Animal Kingdom',
  'Plant Kingdom',
  'Food and Nutrition',
  'Culture and Society',
  'Professions and Industries',
];

export const ADMISSION_STEPS: AdmissionStep[] = [
  {
    step: '01',
    title: 'Fill the Admission Enquiry Form',
    description:
      'Share your child’s name, age group, and contact details online in under a minute.',
  },
  {
    step: '02',
    title: 'Receive an Invitation Call',
    description:
      'Our Kanuru campus coordinator connects with you to schedule a convenient morning visit.',
  },
  {
    step: '03',
    title: 'Guided Campus Tour',
    description:
      'Explore our Montessori & Kreedo classrooms, meet our facilitators, and review the Oral Book.',
  },
  {
    step: '04',
    title: 'Join the Early Wings Family',
    description:
      'Complete simple registration formalities and begin your child’s joyful learning journey.',
  },
];

export const JOURNEY_ACHIEVEMENTS: AchievementItem[] = [
  {
    year: '2016',
    title: 'Foundation of Early Wings Preschool',
    organization: 'Kanuru, Vijayawada',
    detail:
      'Established on 9th June 2016 with a mission to make quality, value-based early childhood education accessible and joyful.',
  },
  {
    year: '2023',
    title: 'Top 100 Preschools in India — ECDLA Awards',
    organization: 'Early Childhood Development & Learning Association (ECDLA) · Chennai (27 April 2023)',
    detail:
      'Early Wings Preschool nationally recognised among the Top 100 Preschools in India for authentic child-centric early education.',
  },
  {
    year: '2024',
    title: 'Woman Acharya of the Year — Ek Nari 100 Pe Bhari',
    organization: 'Global Empire Events & Bizturban.TV · Radisson Blu, Paschim Vihar, New Delhi (31 May 2024)',
    detail:
      'Ms. Karunamai Nandamuri was honoured with the Ek Nari 100 Pe Bhari "Woman Acharya of the Year" award & Certificate of Recognition under Women Leading in Education & Entrepreneurship.',
  },
  {
    year: '2024',
    title: 'Top 50 Preschools in India (#EYES2024)',
    organization: 'ECDLA & GEC · Radisson Hi-Tech City, Hyderabad (27 July 2024)',
    detail:
      'Honoured as one of the Top 50 Preschools in India and Top Distinguished Leader in Education awarded to Principal Karunamai Nandamuri.',
  },
  {
    year: '2026',
    title: 'Outstanding Contribution to Early Education — Honoured by Dr. Kiran Bedi',
    organization: 'Early Years Educators Summit 2026 (11th Edition) · The LaLiT, Mumbai (10 October 2026)',
    detail:
      'Chief Guest Dr. Kiran Bedi presented the prestigious #EYES2026HONOURS award to Ms. Karunamai Nandamuri for Outstanding Contribution to Early Education over 10 glorious years.',
  },
];

export const FOUNDER_PROFILE = {
  name: 'Karunamai Nandamuri',
  image: '/assets/aistudio/9cbc7595-f057-4020-93f2-e8f5c451b21e_4dd1e6d7.jpg',
  credentialsShort: 'MA, B.Ed.',
  titles: [
    'Early Educator',
    'Child Counsellor and Child Psychologist',
    'Founder and Principal of Early Wings Preschool',
  ],
  role: 'Founder and Principal of Early Wings Preschool',
  qualifications: [
    'MA in English Literature',
    'Bachelor of Education (B.Ed.)',
    'Early Childhood Educator Training (0–6 years) — Kreedo Early Childhood Solutions, Bengaluru',
    'Montessori Training — APPTI',
    'Diploma in Child Psychology and Child Counselling',
  ],
  bio: 'An educator deeply committed to childhood development, meaningful education, and value-based learning. Her vision is to create an educational environment where children are respected, understood, encouraged, and empowered to discover their abilities.',
  storytelling: {
    title: "Karunamai's Tales",
    platform: 'YouTube Storytelling Initiative',
    description:
      'Through narrated Telugu stories, Karunamai’s Tales preserves our mother tongue, strengthens listening and language skills, sparks imagination, and plants moral values in young minds.',
    quote: 'A good story can plant a beautiful thought in a young mind.',
    highlights: [
      'Preserve and celebrate our mother tongue',
      'Develop listening and language skills',
      'Encourage imagination and creativity',
      'Introduce moral values and positive life lessons',
      'Strengthen children’s connection with culture and storytelling',
    ],
  },
};

export const MISSION_COMMITMENTS = [
  'Nurturing every child’s unique potential.',
  'Providing a safe, joyful, and stimulating learning environment.',
  'Encouraging curiosity, creativity, and independent thinking.',
  'Developing strong academic and life-skill foundations.',
  'Instilling values, respect, and responsibility.',
  'Partnering with parents in children’s developmental journey.',
];

export const FUTURE_VISION_PILLARS = [
  'Quality Montessori-based early childhood education',
  'Early educator and teacher training',
  'Practical and experiential learning',
  'Value-based educational opportunities',
  'A broader learning environment that nurtures children and educators',
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'award-eyes2026-stage',
    category: 'certificates',
    title: 'Outstanding Contribution to Early Education — Honoured by Dr. Kiran Bedi',
    subtitle: 'Chief Guest Dr. Kiran Bedi presenting #EYES2026HONOURS at The LaLiT, Mumbai',
    year: '10 October 2026',
    image: '/assets/aistudio/83c150fc-e205-47a3-8a0e-f11a486b5218_42a00dae.jpg',
    alt: 'Principal Karunamai Nandamuri receiving the 10 Years Contribution Honour from Dr. Kiran Bedi at EYES 2026 Summit in Mumbai',
  },
  {
    id: 'award-eyes2026-portrait',
    category: 'certificates',
    title: 'EYES 2026 11th Edition Trophy & Honour',
    subtitle: 'Karunamai Nandamuri holding the EYES 2026 Trophy & Certificate of Honour presented by Dr. Kiran Bedi',
    year: '10 October 2026',
    image: '/assets/aistudio/ca59a61d-85da-4d9d-b8af-6fe72f625ba3_2c9a29f6.jpg',
    alt: 'Karunamai Nandamuri with the EYES 2026 11th Edition Trophy and Certificate of Honour on stage',
  },
  {
    id: 'award-eyes2026-certificate-trophy',
    category: 'certificates',
    title: 'Outstanding Contribution to Early Years Education Trophy',
    subtitle: 'Honour Certificate & Handcrafted Trophy presented at The LaLiT, Mumbai',
    year: '10 October 2026',
    image: '/assets/aistudio/fadda97b-df9c-4a10-a2fb-27fe3b65256d_e69aa409.jpg',
    alt: 'EYES 2026 Certificate of Honour and engraved trophy celebrating 10 Years of Contribution to Early Years Education',
  },
  {
    id: 'award-eyes2026-trophy-detail',
    category: 'certificates',
    title: '10-Year Contribution Trophy Citation',
    subtitle: 'Official citation recognizing leadership, commitment, and meaningful impact through education',
    year: '10 October 2026',
    image: '/assets/aistudio/06c5fcc9-3e40-432e-b257-46dfbd885a45_c31a2dee.jpg',
    alt: 'Close-up of the EYES 2026 trophy presented to Ms. Karunamai Nandamuri for Outstanding Contribution to Early Years Education on 10 October 2026',
  },
  {
    id: 'award-eyes2024-stage',
    category: 'certificates',
    title: 'Top 50 Preschools in India (#EYES2024)',
    subtitle: 'Presenting Top 50 Preschools in India & Top Distinguished Leader honours at Radisson Hi-Tech City, Hyderabad',
    year: '27 July 2024',
    image: '/assets/aistudio/646fee87-47cc-4d0b-a406-671f17d93684_abdbf1f3.jpg',
    alt: 'Karunamai Nandamuri receiving Top 50 Preschools in India and Distinguished Leader certificates on stage at EYES 2024',
  },
  {
    id: 'award-eyes2023-chennai',
    category: 'certificates',
    title: 'Top 100 Preschools in India — ECDLA Awards 2023',
    subtitle: 'Early Wings Preschool recognised at Early Years Educators Summit and Awards 2023 in Chennai',
    year: '27 April 2023',
    image: '/assets/aistudio/ea355518-5e9a-4532-91ab-a18f3164c204_2a977fb5.jpg',
    alt: 'Early Wings Preschool receiving the ECDLA Top 100 Preschools in India plaque on 27 April 2023 in Chennai',
  },
  {
    id: 'cert-top-50',
    category: 'certificates',
    title: 'Top 50 Preschools in India Official Certificate',
    subtitle: 'Certificate of Recognition awarded to Early Wings Preschool, Vijayawada by ECDLA & GEC',
    year: '27 July 2024',
    image: '/assets/aistudio/4d1a81fc-8c74-446b-b36f-745c62b3c804_940fc1ea.jpg',
    alt: 'Certificate of Recognition certifying Early Wings Preschool Vijayawada as one of the Top 50 Preschools in India at EYES 2024',
  },
  {
    id: 'cert-ek-nari-woman-acharya-2024',
    category: 'certificates',
    title: 'Woman Acharya of the Year — Ek Nari 100 Pe Bhari',
    subtitle: 'Trophy & Certificate of Recognition awarded to Ms. Karunamai Nandamuri at Radisson Blu, New Delhi',
    year: '31 May 2024',
    image: '/images/awards/ek_nari_woman_acharya_2024.jpg',
    alt: 'Ek Nari 100 Pe Bhari Woman Acharya of the Year 2024 trophy and Certificate of Recognition presented to Ms. Karunamai Nandamuri',
  },
  {
    id: 'cert-distinguished-leader',
    category: 'certificates',
    title: 'Top Distinguished Leader in Education (#EYES2024)',
    subtitle: 'Certificate of Recognition awarded to Ms. Karunamai Nandamuri by ECDLA & GEC',
    year: '27 July 2024',
    image: '/assets/aistudio/cd9dfa60-1760-4133-a1d0-0a0990ee4574_5124056b.jpg',
    alt: 'Certificate of Recognition certifying Ms. Karunamai Nandamuri as a Top Distinguished Leader in Education at EYES 2024',
  },
  {
    id: 'cert-kreedo-2022',
    category: 'certificates',
    title: 'Kreedo Early Childhood Training (Ages 2–6 Years)',
    subtitle: 'Certificate of Completion awarded to Karunamai Nandamuri by Kreedo Early Childhood Solutions',
    year: '28 April 2022',
    image: '/assets/aistudio/740cb683-ef25-4d09-b818-a33cd9632e0a_8445f980.jpg',
    alt: 'Kreedo Early Childhood Solutions Certificate of Completion for Karunamai Nandamuri covering ages 2 to 6 years',
  },
  {
    id: 'cert-kreedo-2016',
    category: 'certificates',
    title: 'Kreedo Teacher Training — Bengaluru (Ages 2–4 Years)',
    subtitle: 'Foundational certification completed prior to launching Early Wings Preschool in June 2016',
    year: '20 May 2016',
    image: '/assets/aistudio/b061acc4-3c06-4435-8463-936a3606c82d_ddbb6c72.jpg',
    alt: 'Kreedo Teacher Training Bengaluru Certificate of Completion awarded to Karunamai Nandamuri on 20 May 2016',
  },
  {
    id: 'oral-book-showcase',
    category: 'classroom',
    title: 'Early Wings Oral Book — Exclusive Educational Resource',
    subtitle: 'Playgroup to Grade 2 · Compiled & Authored by Karunamai Nandamuri',
    image: '/images/early_wings_oral_book_showcase.jpg',
    alt: 'Early Wings Oral Book front & back cover mockup authored by Karunamai Nandamuri',
  },
  // Independence Day Celebrations
  {
    id: 'independence-flag-hoisting-salute',
    category: 'activities',
    title: 'Independence Day Flag Hoisting & Patriotic Salute',
    subtitle: 'Tricolour flag hoisting, tributes to national leaders, and young student in patriotic warrior attire saluting the flag',
    image: '/images/independence_day/independence_day_flag_hoisting_salute.jpg',
    alt: 'Early Wings Preschool students and educators saluting the national flag during Independence Day celebrations',
  },
  {
    id: 'independence-freedom-fighters-fancy-dress',
    category: 'activities',
    title: 'National Freedom Fighters Patriotic Roleplay',
    subtitle: 'Children depicting Mahatma Gandhi, Pandit Nehru, Bhagat Singh, and Rani Lakshmibai under celebratory canopies',
    image: '/images/independence_day/independence_day_freedom_fighters_fancy_dress.jpg',
    alt: 'Preschoolers dressed as Mahatma Gandhi, Pandit Nehru, Bhagat Singh, and Rani Lakshmibai for Independence Day',
  },
  {
    id: 'independence-bharat-mata-principal',
    category: 'activities',
    title: 'Bharat Mata Presentation with Principal Karunamai Nandamuri',
    subtitle: 'Founder & Principal Karunamai Nandamuri celebrating Independence Day with student draped in the Tricolour saree',
    image: '/images/independence_day/independence_day_principal_and_bharat_mata.jpg',
    alt: 'Principal Karunamai Nandamuri with student dressed in Tricolour saree as Bharat Mata at Early Wings Preschool',
  },
  {
    id: 'independence-celebration-group',
    category: 'activities',
    title: 'Independence Day Gathering — Unleash the Dreams of Our Tomorrow',
    subtitle: 'Students and educators gathered in white attire and tricolour ribbons celebrating freedom, unity, and young aspirations',
    image: '/images/independence_day/independence_day_celebration_group_photo.jpg',
    alt: 'Early Wings Preschool community group photo celebrating Independence Day',
  },
  {
    id: 'independence-tricolour-attire',
    category: 'activities',
    title: 'Patriotic Spirit & Little Freedom Warriors',
    subtitle: 'Early Wings students beaming in festive white clothing and tricolour sashes on the preschool garden lawn',
    image: '/images/independence_day/independence_day_tricolour_student_attire.jpg',
    alt: 'Preschool student smiling proudly in white outfit with tricolour sash during Independence Day',
  },
  // Authentic Facebook Community & Campus Life Photos
  {
    id: 'school-annual-day-grand',
    category: 'activities',
    title: 'Annual Day Celebrations & Student Honours',
    subtitle: 'Early Wings Preschool community celebrating milestones, student awards, and parent partnerships',
    image: '/images/facebook/school_annual_day_celebration.jpg',
    alt: 'Early Wings Preschool students, parents, and educators gathered for the grand Annual Day celebration',
  },
  {
    id: 'annual-day-chief-guest',
    category: 'activities',
    title: 'Annual Day — Chief Guest Felicitation & Memento',
    subtitle: 'Principal Karunamai Nandamuri and faculty honouring the Chief Guest on the Annual Day stage',
    image: '/images/annual_day/annual_day_chief_guest_felicitation.jpg',
    alt: 'Principal Karunamai Nandamuri and educators presenting a memento to the Chief Guest on Annual Day stage',
  },
  {
    id: 'annual-day-group-dance',
    category: 'activities',
    title: 'Annual Day — Cultural Group Dance Showcase',
    subtitle: 'Little performers in golden and crimson traditional attire dancing joyfully on stage',
    image: '/images/annual_day/annual_day_group_cultural_dance.jpg',
    alt: 'Early Wings Preschool students performing a colourful cultural dance on the Annual Day stage',
  },
  {
    id: 'annual-day-western-dance',
    category: 'activities',
    title: 'Annual Day — Rhythm & Stage Choreography',
    subtitle: 'Confident young dancers in sequin vests and hats performing an energetic group routine',
    image: '/images/annual_day/annual_day_western_dance_performance.jpg',
    alt: 'Preschoolers in black hats and sequin vests performing a choreographed dance on Annual Day stage',
  },
  {
    id: 'annual-day-stage-speech',
    category: 'activities',
    title: 'Annual Day — Young Voices on Stage',
    subtitle: 'Building fearless public speaking and stage confidence with loving teacher support',
    image: '/images/annual_day/annual_day_student_stage_speech.jpg',
    alt: 'Early Wings teacher holding microphone for a young student speaking on the Annual Day stage',
  },
  {
    id: 'annual-day-principal-address',
    category: 'activities',
    title: 'Annual Day — Parent & Principal Fellowship',
    subtitle: 'Celebrating our motto “Quality Education is a Necessity, Not a Luxury” with parents and students',
    image: '/images/annual_day/annual_day_principal_parent_address.jpg',
    alt: 'Principal Karunamai Nandamuri, teachers, and parent addressing the Annual Day audience',
  },
  {
    id: 'annual-day-garden-gathering',
    category: 'activities',
    title: 'Annual Day — Festive Garden Gathering',
    subtitle: 'Educators and children in traditional attire celebrating together on the Kanuru campus lawn',
    image: '/images/annual_day/annual_day_garden_cultural_gathering.jpg',
    alt: 'Early Wings educators and students in festive attire gathered in the campus garden',
  },
  {
    id: 'festival-janmashtami-krishna',
    category: 'activities',
    title: 'Sri Krishna Janmashtami & Cultural Festivities',
    subtitle: 'Teachers and students celebrating Janmashtami with joyful Kolatam folk dance on the garden lawn',
    image: '/images/janmashtami/janmashtami_kolatam_dance_celebration.jpg',
    alt: 'Early Wings teachers and preschoolers in Krishna and Radha costumes playing Kolatam dance on the garden lawn',
  },
  {
    id: 'festival-janmashtami-radha-krishna',
    category: 'activities',
    title: 'Little Krishnas & Radhas — Janmashtami Celebration',
    subtitle: 'Preschoolers dressed in traditional Krishna and Gopika attire celebrating culture, music, and joy',
    image: '/images/janmashtami/janmashtami_radha_krishna_costumes.jpg',
    alt: 'Early Wings preschool students dressed as Lord Krishna and Radha on colorful garden mats',
  },
  {
    id: 'festival-janmashtami-altar',
    category: 'activities',
    title: 'Janmashtami Festive Altar & Marigold Decor',
    subtitle: 'Handcrafted marigold garlands, peacock feathers, Baby Krishna idol, and festive clay pots in the garden',
    image: '/images/janmashtami/janmashtami_krishna_altar_decorations.jpg',
    alt: 'Outdoor Sri Krishna Janmashtami altar decorated with marigold garlands, peacock feathers, and clay pots',
  },
  {
    id: 'annual-dance-performance',
    category: 'activities',
    title: 'Annual Cultural Dance & Stage Performances',
    subtitle: 'Building stage courage, rhythm, team coordination, and joyful self-expression',
    image: '/images/facebook/annual_day_cultural_dance_celebration.jpg',
    alt: 'Preschool children in bright traditional costumes performing cultural dance on stage',
  },
  {
    id: 'annual-kids-performance',
    category: 'activities',
    title: 'Children’s Day & Annual Day Celebrations',
    subtitle: 'Celebrating every child’s voice, talents, and smiles with certificates and encouragement',
    image: '/images/facebook/annual_day_kids_performance_smile.jpg',
    alt: 'Early Wings children smiling proudly with their performance certificates',
  },
  {
    id: 'childrens-day-sports-1',
    category: 'activities',
    title: 'Children’s Day — Born to Win Sports Day',
    subtitle: 'Students dressed in crisp white sports attire cheering together in front of the Born to Win board',
    image: '/images/childrens_day/childrens_day_sports_group_1.jpg',
    alt: 'Early Wings Preschool students in white sports outfits giving thumbs up on Children’s Day',
  },
  {
    id: 'childrens-day-sports-2',
    category: 'activities',
    title: 'Children’s Day — Team Spirit & Cheer',
    subtitle: 'Celebrating sportsmanship, confidence, and joyful friendship on the preschool campus',
    image: '/images/childrens_day/childrens_day_sports_group_2.jpg',
    alt: 'Little learners posing cheerfully in white uniforms on Children’s Day Sports celebration',
  },
  {
    id: 'childrens-day-sports-friends',
    category: 'activities',
    title: 'Children’s Day — Young Champions Together',
    subtitle: 'Building camaraderie, healthy competition, and happy memories on Children’s Day',
    image: '/images/childrens_day/childrens_day_sports_friends.jpg',
    alt: 'Four Early Wings children standing arm-in-arm at the Born to Win Sports Day backdrop',
  },
  {
    id: 'childrens-day-outdoor-games',
    category: 'activities',
    title: 'Children’s Day — Lawn Games & Sensory Relay',
    subtitle: 'Hands-on outdoor relay games and playful motor activities across the green lawn',
    image: '/images/childrens_day/childrens_day_outdoor_games.jpg',
    alt: 'Early Wings students participating in outdoor relay games on the green lawn during Children’s Day',
  },
  {
    id: 'field-trip-heritage',
    category: 'activities',
    title: 'Field Trips & Heritage Exploration',
    subtitle: 'Experiential learning visits to Undavalli Caves and regional heritage sites',
    image: '/images/facebook/school_field_trip_monument_visit.jpg',
    alt: 'Early Wings preschool learners on a guided educational field trip to heritage monuments',
  },
  {
    id: 'playground-play',
    category: 'activities',
    title: 'Campus Playground & Gross Motor Play',
    subtitle: 'Trampoline, climbing gym, balance beams, and safe open-air physical fun',
    image: '/images/facebook/school_playground_trampoline_activity.jpg',
    alt: 'Children enjoying safe trampoline and outdoor motor activities on the preschool campus',
  },
  {
    id: 'teachers-mentorship-achieve',
    category: 'classroom',
    title: 'Individualized Classroom Mentorship & Achievements',
    subtitle: 'Guiding each child at their developmental pace with warmth, patience, and positive praise',
    image: '/images/facebook/teachers_and_students_achievement.jpg',
    alt: 'Preschool teacher proudly mentoring students with hands-on learning materials',
  },
  // Authentic Campus & Staff Photos
  {
    id: 'campus-courtyard-lawn',
    category: 'classroom',
    title: 'Early Wings Kanuru Campus & Green Courtyard',
    subtitle: 'Lush open lawn courtyard, play climbing frame, shaded veranda, and vibrant classroom entrances',
    image: '/images/campus/early_wings_campus_courtyard_lawn.jpg',
    alt: 'Early Wings Preschool spacious green courtyard lawn, play structures, and shaded verandas in Kanuru',
  },
  {
    id: 'campus-lawn-morning-meditation',
    category: 'outdoor',
    title: 'Campus Courtyard — Morning Meditation & Mindfulness',
    subtitle: 'Students and teachers practicing peaceful morning meditation on mats across the green Kanuru campus lawn',
    image: '/images/campus/campus_lawn_morning_meditation.jpg',
    alt: 'Early Wings Preschool children sitting on mats practicing morning meditation in the campus courtyard',
  },
  {
    id: 'campus-lawn-yoga-mats',
    category: 'outdoor',
    title: 'Campus Lawn — Outdoor Yoga & Stretching',
    subtitle: 'Energizing morning yoga postures on the lush campus lawn surrounded by painted classroom murals',
    image: '/images/campus/campus_lawn_yoga_mats.jpg',
    alt: 'Early Wings Preschool learners practicing yoga stretches on mats on the green campus lawn',
  },
  {
    id: 'campus-lawn-parachute-play',
    category: 'outdoor',
    title: 'Campus Lawn — Cooperative Ribbon & Parachute Play',
    subtitle: 'Teachers and students playing vibrant group coordination games on the sunny green campus lawn',
    image: '/images/campus/campus_lawn_parachute_play.jpg',
    alt: 'Early Wings teachers and preschoolers playing a colourful fabric coordination game on the campus lawn',
  },
  {
    id: 'campus-classroom-phonics-session',
    category: 'classroom',
    title: 'Campus Classroom — Guided Phonics & Reading Lab',
    subtitle: 'Small-group Montessori phonics picture-word matching with Principal Karunamai Nandamuri',
    image: '/images/campus/campus_classroom_phonics_mat_session.jpg',
    alt: 'Principal Karunamai Nandamuri guiding children with Montessori phonics matching cards on a classroom mat',
  },
  {
    id: 'campus-montessori-math-corner',
    category: 'classroom',
    title: 'Campus Classroom — Montessori Decimal Math Zone',
    subtitle: 'Children working independently on floor mats with place-value beads, rods, and number cards',
    image: '/images/campus/campus_montessori_math_classroom_corner.jpg',
    alt: 'Early Wings Montessori classroom corner with children working on floor mats with decimal math cards',
  },
  {
    id: 'campus-outdoor-veranda-writing',
    category: 'outdoor',
    title: 'Campus Veranda — Outdoor Guided Writing Session',
    subtitle: 'Fresh-air notebook practice and teacher guidance along the shaded green courtyard veranda',
    image: '/images/campus/campus_outdoor_veranda_writing_session.jpg',
    alt: 'Early Wings teacher guiding students in notebook writing along the shaded outdoor veranda',
  },
  {
    id: 'campus-creative-art-shapes',
    category: 'activities',
    title: 'Campus Play & Craft — Thumb-Printing & Shapes',
    subtitle: 'Blending creative thumb-print art with geometric shape recognition in classroom workbooks',
    image: '/images/campus/campus_creative_art_shapes_workbook.jpg',
    alt: 'Preschool boy creating thumb-print flower art next to geometric shapes in his workbook',
  },
  {
    id: 'staff-faculty-garden',
    category: 'classroom',
    title: 'Early Wings Teaching Faculty & Facilitators',
    subtitle: 'Montessori-trained teachers and loving facilitators gathered in the preschool garden',
    image: '/images/staff/staff_faculty_educators_garden_group.jpg',
    alt: 'Early Wings Preschool teaching faculty and staff members in the school garden',
  },
  {
    id: 'staff-team-students-lawn',
    category: 'activities',
    title: 'Staff & Students Campus Joy on the Green Lawn',
    subtitle: 'Celebrating learning milestones with cheerful students and caring educators together on the lawn',
    image: '/images/staff/staff_team_and_students_lawn_celebration.jpg',
    alt: 'Preschool teachers and students smiling and giving thumbs up on the green courtyard lawn',
  },
  // Authentic Classroom Learning Moments
  {
    id: 'classroom-montessori-decimal-work',
    category: 'classroom',
    title: 'Montessori Decimal System & Place Value Work Cycle',
    subtitle: 'Children engaged on individual floor mats with place-value cards (hundreds, tens, units) and counting beads',
    image: '/images/classroom/classroom_montessori_decimal_math_work_cycle.jpg',
    alt: 'Early Wings students independently working on floor mats with Montessori decimal cards and counting apparatus',
  },
  {
    id: 'classroom-number-puzzle-dots',
    category: 'classroom',
    title: 'Hands-on Numeral & Quantity Matching (Ages 3–4)',
    subtitle: 'Concentrated discovery of numbers 1–10 using self-correcting wooden dot and numeral puzzle cards',
    image: '/images/classroom/classroom_montessori_number_dots_puzzle_girl.jpg',
    alt: 'Young girl in red dress attentively matching wooden number cards and dot quantities from 1 to 10',
  },
  {
    id: 'classroom-kreedo-math-science',
    category: 'classroom',
    title: 'Kreedo Math Lab & Life Science Inquiry',
    subtitle: 'Exploring place values alongside classroom illustrated murals: Life Cycle of a Hen and Butterfly',
    image: '/images/classroom/classroom_kreedo_math_and_science_murals.jpg',
    alt: 'Preschoolers working with number cards on mats in front of Life Cycle of a Hen and Butterfly wall murals',
  },
  {
    id: 'classroom-children-activity',
    category: 'classroom',
    title: 'Hands-On Kreedo & Montessori Work Cycle',
    subtitle: 'Concentration, self-directed exploration, and practical life problem solving',
    image: '/images/facebook/classroom_children_studying_activity.jpg',
    alt: 'Children engaged with Montessori sensory learning trays and math materials in classroom',
  },
  {
    id: 'classroom-toddler-play',
    category: 'classroom',
    title: 'Playgroup & Nursery Sensory Discovery',
    subtitle: 'Tactile exploration, fine motor finger coordination, and cooperative play',
    image: '/images/facebook/classroom_toddler_learning_play.jpg',
    alt: 'Toddlers exploring colorful sensory materials in the Early Wings classroom',
  },
  // Authentic Outdoor Learning in Garden Classrooms
  {
    id: 'outdoor-montessori-land-water',
    category: 'outdoor',
    title: 'Montessori Land & Water Forms (Sensorial Geography)',
    subtitle: 'Open-air exploration of island, lake, peninsula, and gulf models guided by Mrs. Karunamai Nandamuri',
    image: '/images/outdoor/outdoor_montessori_land_water_trays.jpg',
    alt: 'Early Wings Preschool students learning land and water forms with tactile trays under the garden canopy',
  },
  {
    id: 'outdoor-circle-storytelling',
    category: 'outdoor',
    title: 'Garden Circle Time & Oral Book Rhyme Recitation',
    subtitle: 'Joyful outdoor storytelling, finger play, Telugu Vemana padyalu, and English rhymes on garden mats',
    image: '/images/outdoor/outdoor_circle_time_storytelling.jpg',
    alt: 'Early Wings children sitting in garden circle time for Telugu and English rhymes with Founder Karunamai Nandamuri',
  },
  {
    id: 'outdoor-world-continents-geography',
    category: 'outdoor',
    title: 'Montessori World Continents & Experiential Mapping',
    subtitle: 'Hands-on giant continent puzzle mat layout, month rays, and globe study in the preschool garden',
    image: '/images/outdoor/outdoor_world_continents_geography.jpg',
    alt: 'Preschool learners exploring a giant colorful world map puzzle and globe outdoors',
  },
  {
    id: 'outdoor-garden-yoga-exercises',
    category: 'outdoor',
    title: 'Morning Garden Yoga, Balance & Wellness',
    subtitle: 'Daily morning stretches, mindful breathing, and gross motor coordination along the green walkway',
    image: '/images/outdoor/outdoor_garden_yoga_exercises.jpg',
    alt: 'Early Wings preschool students practicing morning yoga stretches on the garden walkway',
  },
];

export interface OutdoorActivityItem {
  id: string;
  title: string;
  tag: string;
  accentColor: string;
  description: string;
  image: string;
  alt: string;
  highlights: string[];
}

export const OUTDOOR_LEARNING_ACTIVITIES: OutdoorActivityItem[] = [
  {
    id: 'outdoor-montessori-land-water',
    title: 'Montessori Land & Water Forms (Sensorial Geography)',
    tag: 'Sensorial Geography',
    accentColor: '#0284C7',
    description:
      'Children seated on green mats under the shaded garden canopy explore 3D Montessori land and water form trays (island, lake, peninsula, gulf) and world globe, personally guided by Mrs. Karunamai Nandamuri.',
    image: '/images/outdoor/outdoor_montessori_land_water_trays.jpg',
    alt: 'Early Wings Preschool students learning land and water forms with tactile trays under the garden canopy with Mrs. Karunamai Nandamuri',
    highlights: ['Tactile landform & water trays', 'Global geography & globe rotation', 'Canopy-shaded fresh air learning'],
  },
  {
    id: 'outdoor-circle-storytelling',
    title: 'Garden Circle Time & Oral Book Recitation',
    tag: 'Language & Expression',
    accentColor: '#D97706',
    description:
      'Lush garden grass circle time where children recite Early Wings Oral Book poems, Vemana padyalu, finger games, and interactive moral storytelling with Founder & Principal Karunamai Nandamuri.',
    image: '/images/outdoor/outdoor_circle_time_storytelling.jpg',
    alt: 'Early Wings children sitting in garden circle time for Telugu and English rhymes with Founder Karunamai Nandamuri',
    highlights: ['Telugu & English oral poems', 'Vemana padyalu & action songs', 'Confident conversational expression'],
  },
  {
    id: 'outdoor-world-continents-geography',
    title: 'Montessori Continents & Experiential World Mapping',
    tag: 'Experiential Discovery',
    accentColor: '#059669',
    description:
      'Experiential world geography on the garden lawn where learners arrange a giant color-coded continent puzzle map, month rays, and Earth globe, building real spatial and cultural awareness.',
    image: '/images/outdoor/outdoor_world_continents_geography.jpg',
    alt: 'Preschool learners exploring a giant colorful world map puzzle and globe outdoors',
    highlights: ['Color-coded continent puzzle mat', 'Month rays & seasons alignment', 'Hands-on spatial & global awareness'],
  },
  {
    id: 'outdoor-garden-yoga-exercises',
    title: 'Morning Garden Yoga, Balance & Wellness',
    tag: 'Gross Motor & Wellness',
    accentColor: '#E11D48',
    description:
      'Daily morning yoga, stretching, balance poses, and mindful breathing along the sunny garden walkway, fostering body strength, peaceful minds, and deep connection with nature.',
    image: '/images/outdoor/outdoor_garden_yoga_exercises.jpg',
    alt: 'Early Wings preschool students practicing morning yoga stretches on the garden walkway',
    highlights: ['Mindful breathing & focus postures', 'Core stability & gross motor balance', 'Energizing garden environment'],
  },
];

export interface IndependenceDayItem {
  id: string;
  title: string;
  badge: string;
  accentColor: string;
  description: string;
  image: string;
  alt: string;
  highlights: string[];
}

export const INDEPENDENCE_DAY_SHOWCASE: {
  theme: string;
  subtitle: string;
  lead: string;
  items: IndependenceDayItem[];
} = {
  theme: 'Unleash the Dreams of Our Tomorrow',
  subtitle: "Children's Aspirational Future · Independence Day Celebrations",
  lead: 'At Early Wings Preschool, celebrating Independence Day connects little hearts with national pride, cultural heritage, and deep respect for our freedom fighters through flag hoisting, patriotic songs, and freedom fighter enactments.',
  items: [
    {
      id: 'independence-flag-hoisting',
      title: 'National Flag Hoisting & Patriotic Salute',
      badge: 'Flag Hoisting & Homage',
      accentColor: '#D97706',
      description:
        'Outdoor flag hoisting with teachers and students saluting the Indian Tricolour and offering flowers in homage to national leaders (Mahatma Gandhi, Dr. B.R. Ambedkar, Subhas Chandra Bose, Bhagat Singh, and Pandit Nehru).',
      image: '/images/independence_day/independence_day_flag_hoisting_salute.jpg',
      alt: 'Early Wings Preschool students and educators saluting the national flag during Independence Day celebrations',
      highlights: ['Tricolour Flag Hoisting', 'Homage to National Leaders', 'Patriotic Salutes & National Anthem'],
    },
    {
      id: 'independence-freedom-fighters',
      title: 'National Freedom Fighters Roleplay',
      badge: 'Patriotic Fancy Dress',
      accentColor: '#059669',
      description:
        'Children dressed as historic icons: Mahatma Gandhi with spectacles and stick, Pandit Nehru with cap, Shaheed Bhagat Singh with hat, and Rani Lakshmibai holding a golden sword aloft.',
      image: '/images/independence_day/independence_day_freedom_fighters_fancy_dress.jpg',
      alt: 'Preschoolers dressed as Mahatma Gandhi, Pandit Nehru, Bhagat Singh, and Rani Lakshmibai for Independence Day',
      highlights: ['Mahatma Gandhi & Pandit Nehru', 'Shaheed Bhagat Singh', 'Rani Lakshmibai of Jhansi'],
    },
    {
      id: 'independence-bharat-mata-principal',
      title: 'Bharat Mata with Principal Karunamai Nandamuri',
      badge: 'Founder & Student Bond',
      accentColor: '#E11D48',
      description:
        'Founder & Principal Karunamai Nandamuri proudly standing with a young learner elegantly draped in the sacred Indian Tricolour saree celebrating national devotion.',
      image: '/images/independence_day/independence_day_principal_and_bharat_mata.jpg',
      alt: 'Principal Karunamai Nandamuri with student dressed in Tricolour saree as Bharat Mata at Early Wings Preschool',
      highlights: ['Tricolour Saree Representation', 'Cultural Dignity & Pride', 'Loving Teacher Mentorship'],
    },
    {
      id: 'independence-celebration-group',
      title: 'Patriotic Gathering: Unleash the Dreams of Our Tomorrow',
      badge: 'Campus Celebration',
      accentColor: '#4C227C',
      description:
        'Educators and students united in front of the colourful preschool Independence Day banner, wearing tricolour badges, sashes, and celebratory attire.',
      image: '/images/independence_day/independence_day_celebration_group_photo.jpg',
      alt: 'Early Wings Preschool community group photo celebrating Independence Day',
      highlights: ['Whole Campus Fellowship', 'Tricolour Sashes & Badges', 'Joyful Unity & Fellowship'],
    },
    {
      id: 'independence-tricolour-attire',
      title: 'Little Learners in Patriotic Splendour',
      badge: 'Tricolour Spirit',
      accentColor: '#D97706',
      description:
        'Students dressed in white kurtas and dresses with tricolour sashes and wristbands on the garden lawn, reciting national rhymes and learning the significance of freedom.',
      image: '/images/independence_day/independence_day_tricolour_student_attire.jpg',
      alt: 'Preschool student smiling proudly in white outfit with tricolour sash during Independence Day',
      highlights: ['Tricolour Sashes & Wristbands', 'Garden Lawn Atmosphere', 'Stage & Vocal Confidence'],
    },
  ],
};

export interface EducatorProfile {
  name: string;
  role: string;
  credentials: string;
  image: string;
  alt: string;
  experience: string;
  specialty: string;
}

export const MONTESSORI_EDUCATORS: EducatorProfile[] = [
  {
    name: 'Karunamai Nandamuri',
    role: 'Founder, Principal & Head of Pedagogy',
    credentials:
      'MA English Literature · B.Ed. · Certified Montessori Teacher (APPTI) · Kreedo Early Childhood Educator (Bengaluru) · Child Psychologist & Counsellor',
    image: '/images/outdoor/outdoor_circle_time_storytelling.jpg',
    alt: 'Founder & Principal Karunamai Nandamuri leading open-air garden circle time, rhymes, and oral storytelling',
    experience: '10+ Years Dedicated Leadership in Early Childhood Education',
    specialty:
      'Early childhood psychology, Kreedo & Montessori curriculum integration, Telugu storytelling, and value-based education.',
  },
  {
    name: 'Certified Montessori Facilitators & Teaching Staff',
    role: 'Classroom Teachers & Early Learning Guides',
    credentials:
      'Accredited Early Childhood Montessori Methodology & Kreedo Learning Framework (Ages 2–6 Yrs)',
    image: '/images/staff/staff_team_and_students_lawn_celebration.jpg',
    alt: 'Early Wings Preschool teaching staff and students smiling together on the campus lawn',
    experience: 'Continuous Pedagogy Training & Child Safety Certified',
    specialty:
      'Low 1:10 teacher-to-child ratio, phonics development, sensorial apparatus guidance, and emotional nurturing.',
  },
  {
    name: 'Caring Mentorship & Student Community',
    role: 'Hands-On Learning Lab Mentors',
    credentials:
      'Specialists in Sensory Labs, Practical Life, Fine Motor Skills & Oral Book Recitation',
    image: '/images/staff/staff_faculty_educators_garden_group.jpg',
    alt: 'Early Wings Preschool certified Montessori and Kreedo teaching staff gathered in the school garden',
    experience: 'Individual Attention for Playgroup, Nursery, LKG & UKG',
    specialty:
      'Reading readiness, bilingual oral confidence, tactile geometry, and primary school transition support.',
  },
];

export interface ParentFeedbackItem {
  id: string;
  author: string;
  relation: string;
  accentColor: string;
  highlight: string;
  paragraphs: string[];
}

export const PARENT_FEEDBACK: ParentFeedbackItem[] = [
  {
    id: 'feedback-hadvitha-mother',
    author: "Hadvitha's Mother",
    relation: 'Early Wings Preschool Parent',
    accentColor: '#4C227C',
    highlight: 'Confidence, Hands-On Montessori Learning & Independence',
    paragraphs: [
      'We are extremely happy with our experience at Early Wings Preschool. My daughter, Hadvitha, has grown tremendously in confidence, communication, and overall development during her time here.',
      "A special appreciation to Principal Karunamai ma'am for her inspiring vision and thoughtful approach to Montessori education. Her belief that every child has unique potential is reflected in the school's nurturing environment. The emphasis on hands-on learning, independence, and self-discovery encourages children to explore, engage in meaningful activities, and develop their inner capabilities at their own pace.",
      "The teachers are caring, dedicated, and supportive, making learning enjoyable and stress-free. We are grateful to the entire Early Wings team for laying a strong foundation for our child's future. Highly recommended for parents seeking holistic development and quality early childhood education.",
    ],
  },
  {
    id: 'feedback-deva-kumar',
    author: 'Deva Kumar',
    relation: 'Parent of Nursery Student (2025–2026)',
    accentColor: '#059669',
    highlight: 'Safe, Joyful Environment, Hygiene & National Recognition',
    paragraphs: [
      'My daughter studied at Early Wings Pre-School in Nursery for the academic year 2025–2026. We are very happy with the experience she had here. The teachers are very caring, patient, and truly dedicated to the children’s growth. They create a safe and joyful environment where kids feel comfortable and excited to learn.',
      'Our daughter has shown great improvement in her communication, social skills, and confidence. The activities are well-planned, engaging, and help in overall growth through both learning and play. Early Wings Pre-School maintains good hygiene and safety standards which gives us peace of mind as parents.',
      'Early Wings Pre-School was awarded as one of the Top 100 Preschools in India (2022–2023) and Top 50 Preschools in India (2023–2024). We are thankful to the School Principal and Staff for taking care of our child.',
    ],
  },
  {
    id: 'feedback-tanmai-mother',
    author: 'Mother of Tanmai',
    relation: 'Early Wings Preschool Parent · Vijayawada',
    accentColor: '#D97706',
    highlight: 'Best Preschool in Vijayawada & Individual Attention',
    paragraphs: [
      'Best Preschool in Vijayawada. Peaceful and healthy environment for the kids. Montessori teaching methodology at its best.',
      'Each child gets individual attention from the teachers, with staff guided by a very capable Principal Madam. Moreover, this school has been selected as one of the "Best 100 Preschools" in India.',
    ],
  },
  {
    id: 'feedback-anjana-menon',
    author: 'Anjana Menon',
    relation: 'Parent · Kanuru, Vijayawada',
    accentColor: '#E11D48',
    highlight: 'Human Values, Friendship, Sharing & Joyful Learning',
    paragraphs: [
      'Early Wings Preschool at Kanuru, Vijayawada is one of the best schools for budding kids. The teachers and staff are really good, and the style of teaching adopted by the school is very interesting for the kids to learn.',
      'They also instill many other human values like friendship, companionship, and the need for sharing and caring apart from routine teaching. Kids enjoy going to school.',
    ],
  },
];
