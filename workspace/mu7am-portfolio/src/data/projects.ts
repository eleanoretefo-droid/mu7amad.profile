export type Project = {
  id: string
  title: string
  description: string
  url: string
  tags: string[]
}

export const projects: Project[] = [
  {
    id: 'p1',
    title: '3D Portfolio (هذا الموقع)',
    description: 'واجهة تفاعلية ثلاثية الأبعاد مع تأثيرات نيون متحركة وخلفية ديناميكية.',
    url: 'https://mu7am.netlify.app/',
    tags: ['React', 'Three.js', 'Vite']
  },
  {
    id: 'p2',
    title: 'لوحة معلومات للطلاب',
    description: 'Dashboard للمواد، الواجبات، ونتائج الشهادات مع مخططات ورسوم بيانية.',
    url: '#',
    tags: ['TypeScript', 'Charts', 'Design']
  },
  {
    id: 'p3',
    title: 'API صغير للمشروعات',
    description: 'خدمة REST بسيطة لإدارة المشاريع والشارات باستخدام Node.',
    url: '#',
    tags: ['Node', 'REST']
  }
]

