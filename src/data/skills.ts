export interface Skill {
  name: string;
  icon: string;
  level: 'Learning' | 'Practicing' | 'Experienced';
}

export interface SkillCategory {
  id: string;
  label: string;
  icon: string;
  skills: Skill[];
}

export const skillCategories: SkillCategory[] = [
  {
    id: 'programming',
    label: 'Programming',
    icon: 'Code2',
    skills: [
      { name: 'C', icon: 'Terminal', level: 'Practicing' },
      { name: 'Java', icon: 'Coffee', level: 'Learning' },
      { name: 'Python', icon: 'Braces', level: 'Practicing' },
      { name: 'JavaScript', icon: 'FileCode', level: 'Practicing' },
    ],
  },
  {
    id: 'web',
    label: 'Web Development',
    icon: 'Globe',
    skills: [
      { name: 'HTML', icon: 'Layout', level: 'Experienced' },
      { name: 'CSS', icon: 'Palette', level: 'Experienced' },
      { name: 'JavaScript', icon: 'FileCode', level: 'Practicing' },
      { name: 'React', icon: 'Atom', level: 'Learning' },
    ],
  },
  {
    id: 'core',
    label: 'Core Computer Science',
    icon: 'Cpu',
    skills: [
      { name: 'Data Structures & Algorithms', icon: 'Network', level: 'Practicing' },
      { name: 'Object-Oriented Programming', icon: 'Boxes', level: 'Practicing' },
      { name: 'Problem Solving', icon: 'Puzzle', level: 'Practicing' },
      { name: 'Database Fundamentals', icon: 'Database', level: 'Learning' },
    ],
  },
  {
    id: 'aiml',
    label: 'AI & Machine Learning',
    icon: 'BrainCircuit',
    skills: [
      { name: 'AI Fundamentals', icon: 'BrainCircuit', level: 'Learning' },
      { name: 'ML Fundamentals', icon: 'LineChart', level: 'Learning' },
      { name: 'Computer Vision', icon: 'ScanEye', level: 'Learning' },
      { name: 'NLP', icon: 'MessageSquare', level: 'Learning' },
      { name: 'NumPy', icon: 'Sigma', level: 'Practicing' },
      { name: 'Pandas', icon: 'Table', level: 'Practicing' },
    ],
  },
  {
    id: 'tools',
    label: 'Tools',
    icon: 'Wrench',
    skills: [
      { name: 'Git', icon: 'GitBranch', level: 'Practicing' },
      { name: 'GitHub', icon: 'Github', level: 'Practicing' },
      { name: 'VS Code', icon: 'Code', level: 'Experienced' },
      { name: 'Google Colab', icon: 'FlaskConical', level: 'Practicing' },
    ],
  },
];

export const proficiencyLegend = [
  { level: 'Experienced', color: 'var(--accent-success)', note: 'Comfortable building with it' },
  { level: 'Practicing', color: 'var(--accent-primary)', note: 'Regular hands-on use' },
  { level: 'Learning', color: 'var(--accent-warning)', note: 'Currently studying' },
] as const;
