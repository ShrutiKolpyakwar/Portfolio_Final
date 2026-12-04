export interface AboutStat {
  id: string;
  value: string;
  label: string;
  detail: string;
  accent: 'mint' | 'cyan' | 'indigo' | 'emerald';
}

export const aboutData = {
  sectionNumber: '01 / About',
  title: 'Summary',
  headline: 'Software Engineer & Data Analytics Specialist',
  paragraphs: [
    'Software Engineer Trainee at IZZKI Tech Solution and B.E. Computer Science Engineering student (2026 Batch, SSGMCE Shegaon). Specialized in building responsive frontend dashboards, scalable REST APIs, and automated business workflows.',
    'Basic Hands-on experience in full-stack web applications, WhatsApp webhook integrations, and manual testing. Experienced in Python-based Data Analytics, data cleaning, and creating interactive visualization dashboards.',
    'Technical Mentor & Alumni Speaker at Wadhwani Foundation, dedicated to practical engineering and problem-solving — actively seeking opportunities in Software Engineering and Data Analytics.'
  ],
  stats: [
    {
      id: 'roles',
      value: '2',
      label: 'INDUSTRY ROLES',
      detail: 'IZZKI & Wadhwani',
      accent: 'mint'
    },
    {
      id: 'projects',
      value: '4+',
      label: 'PROJECTS BUILT',
      detail: 'Full-Stack & Analytics',
      accent: 'cyan'
    },
    {
      id: 'education',
      value: '2026',
      label: 'B.E. COMP SCIENCE',
      detail: 'SSGMCE Shegaon',
      accent: 'indigo'
    },
    {
      id: 'skills',
      value: '15+',
      label: 'TECH STACK SKILLS',
      detail: 'React, Node, Python & APIs',
      accent: 'emerald'
    }
  ] as AboutStat[],
  badges: [
    { name: 'Full-Stack & APIs', color: 'mint' },
    { name: 'Data Analytics & Dashboards', color: 'cyan' },
    { name: 'Manual Testing', color: 'indigo' },
    { name: 'Technical Mentorship', color: 'emerald' }
  ]
};
