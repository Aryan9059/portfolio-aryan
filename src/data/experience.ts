export interface Role {
  role: string;
  company: string;
  /** Shown after the company: the place, or the grade for a degree. */
  place: string;
  dates: string;
  points: string[];
  tools: string[];
}

/** Newest or most important first. The first one starts open. */
export const experience: Role[] = [
  {
    role: 'Android Developer Intern',
    company: 'Bitance Labs',
    place: 'Remote',
    dates: 'Mar 2025 – Nov 2025',
    points: [
      'Built Nexus ID, a crypto wallet app for Android, in Kotlin and XML with a team of more than four.',
      'Connected the app to Spring Boot REST APIs and Web3 with Retrofit and Gson.',
      'Led the UX design ideation.',
    ],
    tools: ['Kotlin', 'Android XML', 'MVVM', 'Retrofit', 'Gson', 'Spring Boot', 'Web3'],
  },
  {
    role: 'Coordinator, App Dev Wing',
    company: 'Geekhaven',
    place: 'IIIT Allahabad',
    dates: 'Aug 2025 – Present',
    points: [
      'Run the wing’s app projects and mentor junior developers.',
      'Teach workshops on Android fundamentals, Jetpack Compose and modern development practices.',
    ],
    tools: ['Jetpack Compose', 'Android', 'Mentoring', 'Leadership'],
  },
  {
    role: 'Executive, App Dev Wing',
    company: 'Club of Professionals',
    place: 'IIIT Allahabad',
    dates: 'Jan 2025 – Present',
    points: ['Help build and maintain the college’s ERP system, which handles student services and administration.'],
    tools: ['Kotlin'],
  },
  {
    role: 'Senior Member, IoT Wing',
    company: 'Tesla',
    place: 'IIIT Allahabad',
    dates: 'Sep 2025 – Present',
    points: ['Taught workshops on embedded systems and IoT, and contribute to the Electronics and Communication department.'],
    tools: ['Raspberry Pi', 'Arduino', 'ESP32', 'C++'],
  },
  {
    role: 'Member, Design Wing',
    company: 'E-Cell',
    place: 'IIIT Allahabad',
    dates: 'Dec 2024 – Sep 2025',
    points: ['Designed flyers and posters for E-Cell events and workshops.', 'Designed the pitch deck for E-Summit 2025.'],
    tools: ['Figma', 'Adobe Illustrator', 'Canva'],
  },
  {
    role: 'B.Tech in Information Technology',
    company: 'IIIT Allahabad',
    place: 'CGPA 9.61',
    dates: 'Third year',
    points: ['Coursework in data structures, OOP, operating systems, databases, computer networks and system design.'],
    tools: [],
  },
];
