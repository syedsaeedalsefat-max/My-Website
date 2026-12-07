// Edit this file to update all website content.
// Sections with empty arrays are hidden automatically.

export const profile = {
  name: 'Syed Saeed Al Sefat',
  tagline: 'Officer Cadet',
  taglines: {
    maritime: 'Officer Cadet',
    cyber: 'Cybersecurity Specialist',
  },
  bio: 'Officer Cadet with MISC Berhad, developing professional seamanship and discipline at sea while building expertise in cyber security. I combine the structure of the maritime industry with a growing technical skillset to help protect critical digital systems.',
  // Shown in the Profile section depending on the active mode
  bios: {
    maritime:
      'Officer Cadet with MISC Berhad, developing professional seamanship and discipline at sea while building expertise in cyber security. I combine the structure of the maritime industry with a growing technical skillset to help protect critical digital systems.',
    cyber:
      'Aspiring cyber security professional pursuing a Professional Diploma in Cyber Security at Arena Web Security. I bring the discipline, attention to detail and sense of responsibility of a merchant navy cadet to protecting networks, systems and critical digital infrastructure.',
  },
  logos: {
    maritime: { src: '/images/misc-logo.png', alt: 'MISC Berhad' },
    cyber: { src: '/images/aws-logo.png', alt: 'Arena Web Security' },
  },
  profileImage: '/images/profile.png',
  profileImages: {
    maritime: '/images/profile.png',
    cyber: '/images/profile.png',
  },
  companyLogo: '/images/misc-logo.png',
  company: 'MISC Berhad',
  email: 'syedsaeedal.sefat@gmail.com',
  whatsapp: '+8801972657825',
  socials: {
    linkedin: '',
    github: '',
  },
}

export const identities = {
  maritime: {
    label: 'Merchant Navy',
    headline: 'Officer Cadet · MISC Berhad',
    description: 'Training at sea with MISC Berhad.',
  },
  cyber: {
    label: 'Cyber Security',
    headline: 'Professional Diploma',
    description: 'Arena Web Security, 2026 – 2027.',
  },
}

export const profileEducation = {
  maritime: [
    {
      degree: 'Diploma in Nautical Science (OOW)',
      institution: 'Akademi Laut Malaysia',
      years: '2025 – Present',
    },
  ],
  cyber: [
    {
      degree: 'Professional Diploma in Cyber Security',
      institution: 'Arena Web Security',
      years: '2026 – Present',
    },
  ],
}

export const academics: {
  degree: string
  institution: string
  result: string
  years: string
  url: string
  displayUrl: string
  previewImage: string
}[] = [
  {
    degree: 'Diploma in Nautical Science (OOW)',
    institution: 'Akademi Laut Malaysia',
    result: '',
    years: '2025 – Present',
    url: 'https://www.alam.edu.my',
    displayUrl: 'www.alam.edu.my',
    previewImage: '/images/site-alam.jpg',
  },
  {
    degree: 'Professional Diploma in Cyber Security',
    institution: 'Arena Web Security',
    result: '',
    years: '2026 – Present',
    url: 'https://www.arenawebsecurity.edu.bd',
    displayUrl: 'https://www.arenawebsecurity.edu.bd',
    previewImage: '/images/site-aws.jpg',
  },
  {
    degree: 'Higher Secondary Certificate (HSC)',
    institution: 'Adamjee Cantonment College',
    result: 'GPA 5.00',
    years: '2024',
    url: 'https://www.acc.edu.bd',
    displayUrl: 'www.acc.edu.bd',
    previewImage: '/images/site-acc.jpg',
  },
  {
    degree: 'Secondary School Certificate (SSC)',
    institution: 'Nirhor Cantonment Public School & College',
    result: 'GPA 5.00',
    years: '2022',
    url: 'https://www.ncpsc.edu.bd',
    displayUrl: 'www.ncpsc.edu.bd',
    previewImage: '/images/site-ncpsc.jpg',
  },
]

// Skills are hidden until you fill these in.
export const skills = {
  maritime: [] as string[],
  cyber: [] as string[],
  soft: [] as string[],
}

export interface AchievementMedia {
  src: string
  alt: string
  caption: string
  /** Transparent PNG artifact rendered directly against background without a backing box */
  transparent?: boolean
}

export interface AchievementItem {
  title: string
  description: string
  year: string
  category: string
  images?: AchievementMedia[]
}

export const achievements: AchievementItem[] = [
  {
    title: 'Gold Medal',
    description: 'Bangladesh National Taekwondo Championship',
    year: '2023',
    category: 'National Championship',
    images: [
      {
        src: '/images/achievements/gold-medal.png',
        alt: 'Gold Medal — National School & College Taekwondo Championship 2023',
        caption: 'National School & College Taekwondo Championship Gold Medal (2023)',
        transparent: true,
      },
      {
        src: '/images/achievements/taekwondo-champion.jpg',
        alt: 'Syed Saeed Al Sefat holding championship trophy and wearing the Gold Medal',
        caption: 'Championship trophy and Gold Medal presentation at Adamjee Cantonment College',
      },
    ],
  },
  {
    title: 'Band Commander',
    description: 'Led the school band as Band Commander at Nirjhor Cantonment Public School & College.',
    year: '2018',
    category: 'Cadet Leadership',
    images: [
      {
        src: '/images/gallery/band-commander.jpg',
        alt: 'Band Commander at Nirjhor Cantonment Public School & College',
        caption: 'Commanding the school band during parade formation at NCPSC',
      },
    ],
  },
]

export const gallery: {
  src: string
  title: string
  caption: string
  /** hidden when Cyber Security mode is active */
  maritimeOnly?: boolean
}[] = [
  {
    src: '/images/gallery/polaris-visit.jpg',
    title: 'Ship Visit – MV POLARIS',
    maritimeOnly: true,
    caption: 'Onboard familiarisation during an official ship visit to MV POLARIS.',
  },
  {
    src: '/images/gallery/firefighting.jpg',
    title: 'Firefighting Training',
    maritimeOnly: true,
    caption: 'Practical firefighting and breathing apparatus training at the Akademi Laut Malaysia Smoke House.',
  },
  {
    src: '/images/gallery/semester-end.jpg',
    title: 'End of 2nd Semester',
    maritimeOnly: true,
    caption: 'Cadet cohort photograph at Akademi Laut Malaysia marking the completion of the second semester.',
  },
  {
    src: '/images/gallery/hsc-farewell.jpg',
    title: 'Goodbye Adamjee',
    caption: 'Batch photograph at Adamjee Cantonment College upon completion of the Higher Secondary Certificate.',
  },
  {
    src: '/images/gallery/band-commander.jpg',
    title: 'Band Commander',
    caption: 'Led the school band as Band Commander at Nirjhor Cantonment Public School & College.',
  },
  {
    src: '/images/gallery/house-flag-holder.jpg',
    title: 'House Flag Holder',
    caption: 'Serving as House Flag Holder in the 2019 Annual Sports Parade.',
  },
]

export interface CertificationItem {
  id: string
  src: string
  title: string
  issuer: string
  platform: string
  track: 'cpd' | 'coursework'
  category: string
  date?: string
  credentialId?: string
  caption: string
  highlights: string[]
}

export const certifications: CertificationItem[] = [
  {
    id: 'alison-mental-health',
    src: '/images/certifications/alison-mental-health.jpg',
    title: 'Mental Health Studies — Understanding Behaviour, Burnout and Depression',
    issuer: 'Alison · CPD Certified',
    platform: 'The CPD Certification Service',
    track: 'cpd',
    category: 'Wellbeing & Resilience',
    date: '30 April 2025',
    caption:
      'CPD-certified programme covering stress recognition, burnout prevention, behavioural patterns, and mental resilience across demanding maritime and technical environments.',
    highlights: ['CPD Certified Award', 'Burnout & Stress Prevention', 'Awarded 30 April 2025'],
  },
  {
    id: 'personal-leadership',
    src: '/images/certifications/personal-leadership.jpg',
    title: 'Personal Leadership',
    issuer: 'Robi 10 Minute School',
    platform: 'MuktoPaath · a2i (ICT Division)',
    track: 'coursework',
    category: 'Leadership Discipline',
    credentialId: 'MC-H2767894B2919348G198S',
    caption:
      'Structured coursework on self-direction, command responsibility, ethical decision clarity, and guiding teams under operational pressure.',
    highlights: ['Certificate of Participation', 'a2i / ICT Division · MuktoPaath'],
  },
  {
    id: 'public-speaking',
    src: '/images/certifications/public-speaking.jpg',
    title: 'Public Speaking Fundamentals',
    issuer: 'Robi 10 Minute School',
    platform: 'MuktoPaath · a2i (ICT Division)',
    track: 'coursework',
    category: 'Communication & Rhetoric',
    credentialId: 'MC-S2767894P2918214K204N',
    caption:
      'Foundational training in persuasive speech architecture, vocal command, stage composure, and clear executive briefing.',
    highlights: ['Certificate of Participation', 'a2i / ICT Division · MuktoPaath'],
  },
  {
    id: 'interview-skills',
    src: '/images/certifications/interview-skills.jpg',
    title: 'Interview Skills',
    issuer: 'Robi 10 Minute School',
    platform: 'MuktoPaath · a2i (ICT Division)',
    track: 'coursework',
    category: 'Professional Readiness',
    caption:
      'Executive preparation for formal assessment boards, concise competency articulation, and composed candidate presentation.',
    highlights: ['Certificate of Participation', 'a2i / ICT Division · MuktoPaath'],
  },
]

export const extraCurricular: { title: string; description: string }[] = []

// HUD stats shown in the hero
export const stats = [
  { label: 'Gold Medal', value: '2023' },
  { label: 'SSC GPA', value: '5.00' },
  { label: 'HSC GPA', value: '5.00' },
]

export const navLinks = [
  { id: 'about', label: 'Profile' },
  { id: 'skills', label: 'Skills' },
  { id: 'martial-art', label: 'Martial Art' },
  { id: 'academics', label: 'Academics' },
  { id: 'certification', label: 'Certification' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'extra', label: 'Activities' },
  { id: 'contact', label: 'Contact' },
]
