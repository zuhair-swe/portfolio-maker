// Data for Portfolio Maker.
// Two things live here:
//   emptyData  - a fresh, blank portfolio (what the form starts with)
//   sampleData - example data so the app can be tried in one click

// One blank item for each list. We copy these when the user clicks "Add".
export const emptySkill = { name: '', category: 'Frontend' }
export const emptyProject = {
  title: '',
  description: '',
  tech: '',
  github: '',
  live: ''
}
export const emptyJob = { role: '', company: '', dates: '', description: '' }
export const emptyEducation = { degree: '', school: '', year: '' }
export const emptyCertificate = { name: '', issuer: '', year: '' }
export const emptyNote = { title: '', text: '' }
export const emptyLink = { platform: 'LinkedIn', url: '' }

// Link platforms anyone can pick from — any field, any platform.
// "Other" lets the user type any site name in the platform box instead.
export const linkPlatforms = [
  'LinkedIn',
  'GitHub',
  'Instagram',
  'Snapchat',
  'X (Twitter)',
  'Facebook',
  'YouTube',
  'TikTok',
  'Website',
  'Other'
]

// The whole form is one object. Lists are arrays of the small objects above.
export const emptyData = {
  name: '',
  title: '',
  about: '',
  email: '',
  github: '',
  linkedin: '',
  location: '',
  photo: '',
  banner: '',
  links: [],
  skills: [],
  projects: [],
  experience: [],
  education: [],
  certificates: [],
  notes: []
}

// Example portfolio, so anyone can see how the app works right away.
export const sampleData = {
  name: 'Khan',
  title: 'Junior MERN Stack Developer',
  about:
    'Fresh software engineering graduate who loves building full-stack web apps with React, Node.js and MongoDB. I enjoy turning ideas into clean, working products and learning something new with every project.',
  email: 'khan@example.com',
  github: 'https://github.com/khan',
  linkedin: 'https://linkedin.com/in/khan',
  location: 'Lahore, Pakistan',
  photo: '',
  banner: '',
  links: [
    { platform: 'LinkedIn', url: 'https://linkedin.com/in/khan' },
    { platform: 'GitHub', url: 'https://github.com/khan' },
    { platform: 'Instagram', url: 'https://instagram.com/khan' }
  ],
  skills: [
    { name: 'JavaScript', category: 'Frontend' },
    { name: 'React.js', category: 'Frontend' },
    { name: 'HTML & CSS', category: 'Frontend' },
    { name: 'Node.js', category: 'Backend' },
    { name: 'Express.js', category: 'Backend' },
    { name: 'MongoDB', category: 'Backend' },
    { name: 'Git & GitHub', category: 'Tools' }
  ],
  projects: [
    {
      title: 'Learning Management System',
      description:
        'A full-stack LMS with role-based login for Admin, Teacher and Student. Teachers create courses and quizzes, students enrol and track progress, and admins manage users. Built with React, Node.js, Express and MongoDB, with JWT authentication.',
      tech: 'React, Node.js, Express, MongoDB, JWT',
      github: 'https://github.com/khan/lms',
      live: 'https://lms-demo.example.com'
    },
    {
      title: 'Product Management App',
      description:
        'A simple product manager with login, full CRUD, and search and filter. Users can add products with images, edit prices and stock, and quickly find items. Built with the MERN stack and styled with Bootstrap.',
      tech: 'React, Node.js, Express, MongoDB, Bootstrap',
      github: 'https://github.com/khan/product-app',
      live: ''
    }
  ],
  experience: [
    {
      role: 'MERN Stack Trainee',
      company: 'Seebiz Pvt Ltd',
      dates: 'Sep 2025 - Feb 2026',
      description:
        'Six-month training programme. Built full-stack projects with React and Node.js, learned REST APIs, JWT authentication and MongoDB, and worked in a team using Git and GitHub.'
    }
  ],
  education: [
    {
      degree: 'BS Software Engineering',
      school: 'University of Lahore',
      year: '2022 - 2026'
    }
  ],
  certificates: [
    { name: 'MERN Stack Training', issuer: 'Seebiz (Qalam)', year: '2026' },
    { name: 'eCommerce', issuer: 'NAVTTC', year: '2024' }
  ],
  notes: [
    {
      title: 'Why I like the MERN stack',
      text: 'One language across the whole app. I write JavaScript on the front end and the back end, so I can build a complete feature end to end without switching languages.'
    },
    {
      title: 'What I am learning next',
      text: 'Next.js for server-side rendering and PostgreSQL to add a second database to my toolkit.'
    }
  ]
}

// The steps of the multi-step form, in order.
export const steps = [
  'Personal Info',
  'Skills',
  'Projects',
  'Experience',
  'Education',
  'Certifications',
  'Blog / Notes'
]

// Themes for the preview and the export. Each theme is just an id;
// the colours live in styles.css (preview) and ExportHtml.js (export).
export const themes = [
  { id: 'dark', label: 'Dark Navy / Teal' },
  { id: 'light', label: 'Light' },
  { id: 'green', label: 'Dark Green' },
  { id: 'purple', label: 'Dark Purple' },
  { id: 'orange', label: 'Dark Orange' }
]

// Skill categories shown only as suggestions. Anyone from any field can
// ignore these and type their own category and their own skills — there is
// no fixed list of fields, so no field is left out.
export const skillCategories = ['Frontend', 'Backend', 'Database', 'Tools', 'Design', 'Marketing', 'Writing', 'Video & Photo', 'Other']
