export interface SocialLink {
  id: string;
  label: string;
  handle: string;
  url: string | null;
  icon: string;
}

// TODO: replace null urls with real profile links once available
export const socialLinks: SocialLink[] = [
  {
    id: 'github',
    label: 'GitHub',
    handle: 'saajidriyaz1824-max',
    url: 'https://github.com/saajidriyaz1824-max',
    icon: 'Github',
  },
  { id: 'linkedin', label: 'LinkedIn', handle: 'Add your LinkedIn', url: null, icon: 'Linkedin' },
  { id: 'instagram', label: 'Instagram', handle: 'Add your Instagram', url: null, icon: 'Instagram' },
  { id: 'youtube', label: 'YouTube', handle: 'Add your YouTube', url: null, icon: 'Youtube' },
  { id: 'email', label: 'Email', handle: 'Add your email', url: null, icon: 'Mail' },
];

export const journey = [
  {
    period: 'Foundation',
    title: 'Started Computer Science & AI Engineering',
    description: 'Enrolled in B.E. CSE-AI at BITM and began the computer science core.',
  },
  {
    period: 'Fundamentals',
    title: 'Learned programming fundamentals',
    description: 'Built a base in logic, syntax and structured thinking across C and Java.',
  },
  {
    period: 'Practice',
    title: 'Practiced C and Java',
    description: 'Wrote structured programs, worked with pointers, file handling and OOP design.',
  },
  {
    period: 'Core CS',
    title: 'Explored Data Structures & Algorithms',
    description: 'Studied arrays, linked lists, trees, graphs and searching/sorting strategies.',
  },
  {
    period: 'Building',
    title: 'Started building academic projects',
    description: 'Shipped console applications like campus navigation and hospital management in C.',
  },
  {
    period: 'Exploration',
    title: 'Explored AI and Machine Learning',
    description: 'Began ML fundamentals, NumPy and Pandas, and computer vision experiments.',
  },
  {
    period: 'Creating',
    title: 'Developed personal projects',
    description: 'Built NutriScan AI, HemaScan concept and a bytecode virtual machine.',
  },
  {
    period: 'Next',
    title: 'Goal: Become an AI/ML Engineer',
    description: 'Keep building intelligent systems that solve real-world problems.',
  },
];
