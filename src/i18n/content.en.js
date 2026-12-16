// Английские тексты для данных из src/data. Ключи совпадают с id в исходных файлах.
export default {
  interests: {
    code: 'Programming',
    security: 'Data protection',
    business: 'Business and people',
    visual: 'Visual creativity',
  },

  common: {
    duration: '2 years',
    format: 'In person, Bishkek',
    diploma: 'State-recognized',
  },

  programs: {
    se: {
      title: 'Software Engineering',
      short: 'Designing, building and testing software systems.',
      description:
        'Students learn to design, develop, test and maintain scalable systems using modern languages and tools.',
      highlights: [
        { title: 'Systems thinking', text: 'You break a complex problem into parts and put together a working solution.' },
        { title: 'Team development', text: 'Git, code review, methodologies and project management, just like in the industry.' },
        { title: 'Real products', text: 'Graduates are ready to build digital solutions in a fast-moving environment.' },
      ],
      curriculum: [
        { name: 'Semester 1', title: 'Basics', subjects: ['Java basics', 'Building applications with Maven', 'Git and teamwork', 'HTML, CSS, JavaScript', 'English for IT'] },
        { name: 'Semester 2', title: 'Web and data', subjects: ['React and front-end', 'Databases and SQL', 'OOP and patterns', 'Project: an LMS for a school'] },
        { name: 'Semester 3', title: 'Backend and quality', subjects: ['APIs and microservices', 'Testing and QA', 'DevOps, Docker, CI/CD', 'Mobile development'] },
        { name: 'Semester 4', title: 'Industry', subjects: ['Internship with a partner', 'Graduation project', 'Portfolio and job interviews', 'Demo Day'] },
      ],
      careers: ['Front-end developer', 'Back-end developer', 'Full-stack developer', 'DevOps engineer', 'QA engineer', 'Mobile developer', 'UI/UX designer', 'Programmer'],
    },
    cyber: {
      title: 'Cybersecurity',
      short: 'Ethical hacking, networks and cryptography.',
      description:
        'Students learn network security, penetration testing and incident response in the college’s own lab.',
      highlights: [
        { title: 'An attacker’s mindset', text: 'You learn to find vulnerabilities before an attacker does.' },
        { title: 'Hands-on lab work', text: 'Pentesting, SOC monitoring and incident investigation in a safe environment.' },
        { title: 'Industry standards', text: 'You follow the same protocols and checklists as the industry.' },
      ],
      curriculum: [
        { name: 'Semester 1', title: 'Basics', subjects: ['Networks and protocols', 'Linux and the command line', 'Cryptography basics', 'English for IT'] },
        { name: 'Semester 2', title: 'Securing systems', subjects: ['Network security', 'Web application security', 'Risk management', 'Project: a network audit'] },
        { name: 'Semester 3', title: 'Attack and defense', subjects: ['Ethical hacking', 'SOC and monitoring', 'Incident response', 'Forensics'] },
        { name: 'Semester 4', title: 'Industry', subjects: ['Internship with a partner', 'Graduation project', 'Certification preparation', 'Demo Day'] },
      ],
      careers: ['Pentester', 'SOC analyst', 'Network security engineer', 'Security consultant', 'Forensics specialist', 'DevSecOps engineer'],
    },
    management: {
      title: 'Management',
      short: 'Teams, projects and business processes.',
      description:
        'Students study project management, operations and working with data to make decisions.',
      highlights: [
        { title: 'Leadership', text: 'You lead a team from setting the task to the result.' },
        { title: 'Project work', text: 'Agile, Scrum and real projects with deadlines and budgets.' },
        { title: 'Business communication', text: 'Negotiations, presentations and working with stakeholders.' },
      ],
      curriculum: [
        { name: 'Semester 1', title: 'Basics', subjects: ['Management basics', 'Financial literacy', 'Business communication', 'English for business'] },
        { name: 'Semester 2', title: 'Projects', subjects: ['Project management', 'Agile and Scrum', 'Data analytics', 'Project: launching a product'] },
        { name: 'Semester 3', title: 'Operations', subjects: ['Operations management', 'HR and team building', 'Marketing for managers', 'Negotiation'] },
        { name: 'Semester 4', title: 'Industry', subjects: ['Internship with a partner', 'Graduation project', 'Portfolio and job interviews', 'Demo Day'] },
      ],
      careers: ['Project manager', 'Operations manager', 'Team lead', 'Business development', 'Entrepreneur', 'Product manager'],
    },
    design: {
      title: 'Design',
      short: 'Graphics, branding and UX/UI.',
      description:
        'Students go the whole way from user research to a finished interface and brand identity.',
      highlights: [
        { title: 'Design thinking', text: 'You research the user before drawing a solution.' },
        { title: 'UX/UI practice', text: 'Prototyping, testing and working in Figma like a product team.' },
        { title: 'A portfolio from year one', text: 'Every project adds to a portfolio for employers.' },
      ],
      curriculum: [
        { name: 'Semester 1', title: 'Basics', subjects: ['Composition and color basics', 'Typography', 'Figma', 'English for design'] },
        { name: 'Semester 2', title: 'UX/UI', subjects: ['User research', 'Prototyping', 'UI systems', 'Project: a mobile app'] },
        { name: 'Semester 3', title: 'Brand and motion', subjects: ['Branding and identity', 'Motion design', 'Design systems', 'Web design'] },
        { name: 'Semester 4', title: 'Industry', subjects: ['Internship with a partner', 'Graduation project', 'Portfolio review', 'Demo Day'] },
      ],
      careers: ['UI/UX designer', 'Product designer', 'Brand designer', 'Motion designer', 'Art director'],
    },
    marketing: {
      title: 'Marketing',
      short: 'Digital marketing and branding.',
      description:
        'Students learn to build a brand, run campaigns and read data to make decisions.',
      highlights: [
        { title: 'Storytelling', text: 'You turn a brand idea into content that works.' },
        { title: 'Performance mindset', text: 'You launch campaigns and measure results in numbers.' },
        { title: 'Real brands', text: 'You work on campaigns for the college’s partners.' },
      ],
      curriculum: [
        { name: 'Semester 1', title: 'Basics', subjects: ['Marketing basics', 'Copywriting', 'SMM', 'English for marketing'] },
        { name: 'Semester 2', title: 'Digital marketing', subjects: ['Performance advertising', 'SEO and content marketing', 'Data analytics', 'Project: a brand campaign'] },
        { name: 'Semester 3', title: 'Brand', subjects: ['Branding and positioning', 'Consumer behavior', 'Media planning', 'Email marketing'] },
        { name: 'Semester 4', title: 'Industry', subjects: ['Internship with a partner', 'Graduation project', 'Campaign portfolio', 'Demo Day'] },
      ],
      careers: ['SMM manager', 'Performance marketer', 'Brand manager', 'Content marketer', 'Marketing analyst'],
    },
  },

  tasks: {
    se: {
      title: 'Programming task',
      question: 'What will this Java code print?',
      options: { a: '5!', b: '23!', c: 'Compilation error' },
      explain: 'Java reads left to right: it first adds the numbers (2 + 3 = 5) and then attaches the string “!” to the result.',
    },
    cyber: {
      title: 'Cybersecurity task',
      question: 'Which of these links could be a phishing link?',
      explain: 'The real site address is the part before the first “/”. Here it is verify-account.ru, and mybank.kg is only placed in front as bait.',
    },
    management: {
      title: 'Planning task',
      question: 'A project has 3 tasks of 2 working days each. Two people work on it, split the work equally and can do tasks in parallel. How many days will it take them?',
      options: { a: '2 days', b: '3 days', c: '6 days' },
      explain: 'The total work is 3 × 2 = 6 working days. Split between two people, that is 3 days each. A manager first counts the whole volume and then divides it among the people.',
    },
    design: {
      title: 'Design task',
      question: 'Which text is the easiest to read?',
      options: { a: 'Light yellow text on white', b: 'Black text on yellow', c: 'Light gray text on white' },
      explain: 'Black on yellow has the strongest contrast. Light text on a light background blends in and is hard to read.',
    },
    marketing: {
      title: 'Marketing task',
      question: 'Which recruitment ad is more convincing?',
      options: {
        a: '“The best college for your future!”',
        b: '“Apply by August 25: 75 seats, an answer within 7 days”',
        c: '“We are waiting for everyone who wants to study”',
      },
      explain: 'It has numbers and a deadline: it is clear what to do and by when. General words without facts are remembered less.',
    },
  },

  events: {
    1: { title: 'Application deadline', type: 'Admissions' },
    2: { title: 'Start of classes', type: 'Studies' },
    3: { title: 'Applications open', type: 'Admissions' },
  },

  steps: [
    { title: 'Get to know us', text: 'Leave your contacts and tell us which program interests you.' },
    { title: 'Entrance exams', text: 'Math, English and an essay.' },
    { title: 'Documents', text: 'School certificate, passport, photos and medical forms.' },
    { title: 'Enrollment', text: 'Contract, payment and the start of classes on September 15.' },
  ],

  documents: {
    passport: 'Passport copy',
    certificate: 'Original school certificate (grade 9 or 11)',
    photos: '4 photos, 3×4 cm',
    parents: 'Copies of parents’ passports',
    medical: 'Medical certificate 086/U',
    military: 'Military registration certificate / military ID (18+)',
  },

  discounts: {
    olympiad: 'Olympiad winners',
    'large-family': 'Large families',
    regions: 'Applicants from the regions',
    early: 'For early applications',
  },

  faq: {
    1: { question: 'How long is the program?', answer: 'Two years, in person, in Bishkek. Graduates receive a state-recognized diploma.' },
    2: { question: 'Which entrance exams are there?', answer: 'Math, English and an essay.' },
    3: { question: 'When will I get an answer after applying?', answer: 'The college announces its decision within 7 days.' },
    4: { question: 'How much does it cost?', answer: 'The contract cost is individual and starts from $3,000 per year. The initial payment is 30% of the contract cost. Ask the admissions office for the exact amount.' },
    5: { question: 'Are there discounts?', answer: 'Yes: for olympiad winners, large families, applicants from the regions and for applying early. Ask the admissions office for the exact amounts.' },
    6: { question: 'Is there a dormitory?', answer: 'There is no information about a dormitory yet. Please ask the admissions office.' },
  },

  contacts: {
    address: 'Bishkek, 23 Sukhe Bator St.',
  },

  laptopPerk: {
    title: 'A laptop when you enroll',
    note: 'A laptop is issued when the initial payment of 30% of the contract cost is made. There are other conditions too: ask the admissions office.',
  },
}
