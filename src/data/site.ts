export const site = {
  name: 'Aryan Srivastava',
  title: 'Aryan Srivastava: Android and full-stack developer',
  description:
    'Portfolio of Aryan Srivastava, an Android and full-stack developer studying IT at IIIT Allahabad. Co-founder of Phi Apps, the makers of Phi Launcher.',
  email: 'aryansrivastava9059@gmail.com',
  links: [
    { text: 'GitHub', href: 'https://github.com/Aryan9059' },
    { text: 'LinkedIn', href: 'https://www.linkedin.com/in/aryan-srivastava9059/' },
    { text: 'LeetCode', href: 'https://leetcode.com/u/cuteFlame/' },
    { text: 'Instagram', href: 'https://www.instagram.com/cute__flame/' },
  ],
};

/** The last text is what the flame says after eating a skill of that group. Keep it under 22 characters, so it fits one line on phones. */
export const skills: [group: string, items: string[], line: string][] = [
  ['Mobile', ['Kotlin', 'Java', 'Jetpack Compose', 'Android SDK', 'MVVM', 'Retrofit'], 'Pocket-sized. Yum.'],
  ['Web', ['TypeScript', 'JavaScript', 'Next.js', 'React', 'Tailwind CSS'], 'Stringy. Must be web.'],
  ['Backend', ['FastAPI', 'Spring Boot', 'Express.js', 'GraphQL', 'REST'], 'Freshly served.'],
  ['Data', ['PostgreSQL', 'Supabase', 'Firebase', 'Prisma', 'Room'], 'Tasty tables.'],
  ['DevOps', ['Docker', 'Kafka', 'Git', 'GitHub Actions'], 'Nicely packed.'],
  ['Foundations', ['Data structures', 'OOP', 'System design', 'Databases', 'Operating systems', 'Networks'], 'Good for growing.'],
];
