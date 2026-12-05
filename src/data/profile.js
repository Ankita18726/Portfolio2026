import developerAvatar from '../assets/profile/developer-avatar.svg';

export const profileData = {
  name: 'Ankita Milind Gadre',
  shortName: 'Ankita',
  logo: 'ANKITA.DEV',
  concept: "Inside Ankita's Digital Universe",
  roles: [
    'Full-Stack Developer',
    'AI/ML Enthusiast',
    'Computer Engineering Student',
    'Problem Solver',
  ],
  heroIntro:
    'I build intelligent applications, scalable web experiences and technology-driven solutions to real-world problems.',
  avatar: developerAvatar,
  resumeUrl: '/Ankita_Gadre_Resume.pdf',
  contact: {
    email: 'agadre412@gmail.com',
    linkedinHandle: 'ankita-gadre',
    linkedinUrl: 'https://www.linkedin.com/in/ankita-gadre',
    githubHandle: 'Ankita18726',
    githubUrl: 'https://github.com/Ankita18726',
    // Optional EmailJS / Formspree endpoint can be added here when configured.
    // Leaving formEndpoint as null activates the validated mailto fallback.
    formEndpoint: null,
  },
  about: {
    heading: 'Beyond the Code.',
    paragraphs: [
      "I'm Ankita Milind Gadre, a Computer Engineering student at Don Bosco Institute of Technology, Mumbai.",
      'I enjoy building technology-driven solutions, exploring AI and machine learning, developing full-stack applications and solving challenging problems.',
      'My experience spans full-stack development, REST APIs, cloud technologies, software testing and collaborative development.',
    ],
  },
  education: {
    institution: 'Don Bosco Institute of Technology (DBIT)',
    location: 'Mumbai, India',
    degree: 'B.E. Computer Engineering',
    period: '2023 – Present',
    cgpa: '9.67',
    coursework: [
      'Data Structures & Algorithms',
      'Machine Learning',
      'Database Systems',
      'Computer Networks',
    ],
    highlights: [
      { label: 'Class XII (HSC, 2023)', value: '82%' },
      { label: 'Class X (SSC, 2021)', value: '96%' },
      { label: 'Academic Standing', value: 'No backlogs' },
    ],
  },
  leadership: [
    {
      role: 'Publicity Head',
      organization: 'GDGC DBIT',
      summary: 'Driving developer community outreach, technical event visibility, and student engagement across campus.',
      iconKey: 'megaphone',
    },
    {
      role: 'Website Development Lead',
      organization: 'Maths Club',
      summary: 'Leading web architecture, UI engineering, and digital presence for club initiatives and events.',
      iconKey: 'globe',
    },
    {
      role: 'Event Team',
      organization: 'E-Cell',
      summary: 'Collaborating on entrepreneurship workshops, speaker sessions, and student-led innovation programs.',
      iconKey: 'sparkles',
    },
    {
      role: 'NSS Volunteer',
      organization: 'National Service Scheme',
      summary: 'Contributing to community service drives, social outreach, and collaborative civic initiatives.',
      iconKey: 'heart',
    },
  ],
  certifications: [

    {
      title: 'Tecktonix Hackathon Winner',
      issuer: 'App Development',
      detail: 'Secured first place in App Development by shipping a working user-focused application under hackathon constraints.',
      iconKey: 'trophy',
    },

    {
      title: "Tecknack – 2× Participant",
      issuer: 'ACM - DBIT',
      detail: "Participated in Tecknack twice, developing and publishing two interactive games on the Google Play Store.",
      iconKey: "gamepad",
    },
    {
      title: 'MERN Stack Specialist',
      issuer: '2024–2025',
      detail: 'Recognized for end-to-end full-stack engineering across MongoDB, Express, React, and Node.js.',
      iconKey: 'award',
    },
    {
      title: 'Google GenAI Study Jam',
      issuer: '2025',
      detail: 'Completed hands-on generative AI tracks exploring modern LLM workflows and cloud AI tooling.',
      iconKey: 'cpu',
    },

  ],
};
