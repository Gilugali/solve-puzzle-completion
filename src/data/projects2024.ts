export interface Project {
  id: number;
  emoji: string;
  title: string;
  description: string;
  category: 'completed' | 'planned';
}

export const projects2024: Project[] = [
  {
    id: 1,
    emoji: '🏫',
    title: 'Hubwatswe Cyabimata Primary School (Grades 1–6)',
    description: 'Providing access to quality education for children in rural areas, helping them build a strong academic foundation.',
    category: 'completed',
  },
  {
    id: 2,
    emoji: '🐐',
    title: 'Small Livestock Project (Goats)',
    description: 'Distributing 60 goats to 60 families to improve household income and promote sustainable farming.',
    category: 'completed',
  },
  {
    id: 3,
    emoji: '⚙️',
    title: 'TVET Empowerment Program',
    description: 'Supporting people in vulnerable situations through vocational training and meals for 83 individuals, helping them gain practical skills and stability.',
    category: 'completed',
  },
  {
    id: 4,
    emoji: '❤️',
    title: 'Health Insurance Support (Mutuelle de Santé)',
    description: 'Providing community-based health insurance to ensure families have access to essential medical care.',
    category: 'completed',
  },
  {
    id: 5,
    emoji: '🎒',
    title: 'School Supplies and Uniforms',
    description: 'Equipping 150 children with learning materials and school uniforms to encourage consistent school attendance.',
    category: 'completed',
  },
  {
    id: 6,
    emoji: '🐔',
    title: 'Poultry Project for Nutrition',
    description: 'Providing chickens to families so children can regularly access eggs and improve their nutrition.',
    category: 'completed',
  },
  {
    id: 7,
    emoji: '🎓',
    title: 'Education Sponsorship',
    description: 'Covering school fees for 15 secondary students and 3 university students to support continued education.',
    category: 'completed',
  },
  {
    id: 8,
    emoji: '🧵',
    title: 'Tailoring Equipment for TVET Centers',
    description: 'Supplying sewing tools and machines to TVET schools in Kivu and Remera, empowering youth with hands-on vocational skills.',
    category: 'completed',
  },
  {
    id: 9,
    emoji: '🌿',
    title: 'Employment Through Tea Plantation Project',
    description: 'Creating jobs for around 300 people in the Kivu sector through a large-scale tea cultivation initiative.',
    category: 'completed',
  },
  {
    id: 10,
    emoji: '💼',
    title: 'Small Business Support',
    description: 'Offering start-up capital and guidance to individuals running small-scale businesses to promote local entrepreneurship.',
    category: 'completed',
  },
  {
    id: 11,
    emoji: '🕊️',
    title: 'Church Leadership Training',
    description: 'Conducting leadership and community development workshops for church leaders to strengthen local governance and service.',
    category: 'completed',
  },
  {
    id: 12,
    emoji: '🏫',
    title: 'Nursery School in Rubavu District',
    description: 'Building a nursery school in Rubavu to make early education accessible for children in underserved areas.',
    category: 'planned',
  },
  {
    id: 13,
    emoji: '🏫',
    title: 'Nursery Schools in Ngoma and Rukumberi',
    description: 'Constructing nursery schools in Ngoma and Rukumberi to reduce long walking distances for young learners.',
    category: 'planned',
  },
  {
    id: 14,
    emoji: '🏗️',
    title: 'Master Plan Update (PUR)',
    description: 'Updating the Parish Unit Renewal master plan to strengthen long-term community development strategies.',
    category: 'planned',
  },
];

export const completedProjects2024 = projects2024.filter(p => p.category === 'completed');
export const plannedProjects = projects2024.filter(p => p.category === 'planned');


