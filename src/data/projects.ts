import type { Mood } from '../flame';

interface Card {
  /** Also the address (`/projects/<id>/`, unless the project has a `page`) and the file name of the logo in `src/assets/logos/`. */
  id: string;
  name: string;
  /** What it is, in two or three words. */
  kind: string;
  /** The face of the small flame that keeps the project company. `happy` if left out. */
  mood?: Mood;
  /** Two flames instead of one. */
  twins?: boolean;
  year: string;
  /** The text on the card. Keep it near 90 characters, so the cards match. */
  line: string;
  /** Gets a large card on the home page. Screenshots for it go into ProjectCard.astro. */
  featured?: boolean;
  /** Google Play link, shown as the official badge. */
  store?: string;
  /** Logo width inside its tile, in percent. 100 is for app icons with their own background. */
  logo?: number;
  /** An SVG logo in `public/logos/`, or no logo at all: then the tile shows the first letter. */
  logoType?: 'svg' | 'letter';
}

/** A project with a description page at `/projects/<id>/`. */
export interface DescribedProject extends Card {
  page?: undefined;
  /** The first link is the main button. */
  links: { text: string; href: string }[];
  /** Shown when there is nothing to link to yet. */
  status?: string;
  about: string;
  does: [title: string, text: string][];
  built: string[];
  tools: string[];
}

/** A project that lives on this website. Its card opens it directly, so it has no description page. */
export interface OwnPageProject extends Card {
  page: string;
}

export type Project = DescribedProject | OwnPageProject;

/** The whole site reads this list, in this order. To add a project, add an entry and its logo. */
export const projects: Project[] = [
  {
    id: 'phi-launcher',
    name: 'Phi Launcher',
    kind: 'Android launcher',
    mood: 'proud',
    year: '2025',
    line: 'An Android home screen you can shape to your taste. Downloaded more than 1 lakh times.',
    featured: true,
    store: 'https://play.google.com/store/apps/details?id=com.launcher.hype',
    links: [{ text: 'Visit the website', href: 'https://www.philauncher.com' }],
    about:
      'Phi Launcher replaces the home screen of an Android phone with one that is fast, quiet and yours to design. I co-founded Phi Apps, the team behind it, and work on the design, the interactions and the look of the app. It has earned more than ₹1.5 lakh on Google Play.',
    does: [
      ['A home screen of your own', 'Clock styles, search bars, shortcuts, folders and pinned apps, arranged the way you like.'],
      ['Phi widgets', 'Quick notes, a to-do list and music controls, one swipe away.'],
      ['Dev panel', 'LeetCode and Codeforces stats, with your friends’ progress next to yours.'],
      ['Focus and privacy', 'Hidden apps, a focus mode, a launch delay and screen time insights. No ads or trackers.'],
    ],
    built: [
      'The interface is Jetpack Compose on top of an MVVM architecture, with Kotlin coroutines for background work.',
      'Room and DataStore keep layouts and settings on the phone. Retrofit and GraphQL queries bring in the coding stats.',
    ],
    tools: ['Kotlin', 'Jetpack Compose', 'MVVM', 'Room', 'DataStore', 'Coroutines', 'Retrofit', 'GraphQL'],
    logo: 46,
  },
  {
    id: 'phi-focus',
    name: 'Phi Focus',
    kind: 'Study timer',
    mood: 'focus',
    year: '2026',
    line: 'A study timer for every subject, with daily targets and charts. Works offline, no sign-up.',
    store: 'https://play.google.com/store/apps/details?id=phi.study',
    links: [{ text: 'Visit the website', href: 'https://focus.getphi.app/' }],
    about: 'Phi Focus shows how long you really studied. Make a subject for everything you learn, set a daily target and watch it fill up. It is an app by Phi Apps, which I co-founded.',
    does: [
      ['Four ways to log time', 'A stopwatch, a pomodoro timer, manual entry, and a mode that runs while your phone lies face down.'],
      ['Targets and charts', 'Daily targets for each subject, and a timeline of every session.'],
      ['Private', 'Subjects, sessions and to-dos stay on the phone. No ads, no analytics and no account.'],
      ['Friend rooms', 'Share a code and see who studied the most today. Off until you turn it on.'],
    ],
    built: [
      'Jetpack Compose with Material 3. Room and DataStore keep everything on the phone, so the app works offline.',
      'Koin connects the parts, WorkManager runs background work and Google Play Billing handles the optional Pro upgrade.',
    ],
    tools: ['Kotlin', 'Jetpack Compose', 'Material 3', 'Room', 'DataStore', 'Koin', 'WorkManager', 'Play Billing'],
    logo: 34,
  },
  {
    id: 'phinimal',
    name: 'Phinimal',
    kind: 'Minimal launcher',
    mood: 'sleepy',
    year: '2026',
    line: 'A launcher that lists apps by name, without icons, so you use your phone less.',
    links: [],
    status: 'Coming soon',
    about: 'Phinimal is the quiet sibling of Phi Launcher, also by Phi Apps. Your home screen becomes a short list of names, with nothing colourful asking to be tapped.',
    does: [
      ['Names, not icons', 'Apps are plain text, so you open the one you came for.'],
      ['Adapts to you', 'Permissions such as calendar and contacts are optional. The home screen fits what you allow.'],
    ],
    built: ['Kotlin and Jetpack Compose with Navigation 3. Room and DataStore store the setup, and Koin connects the parts.'],
    tools: ['Kotlin', 'Jetpack Compose', 'Navigation 3', 'Room', 'DataStore', 'Koin', 'Coroutines'],
    logo: 76,
  },
  {
    id: 'xcontroller',
    name: 'XController',
    kind: 'Phone game controller',
    mood: 'wow',
    year: '2026',
    line: 'Turns an Android phone into a game controller for your PC, over Wi-Fi or a USB cable.',
    store: 'https://play.google.com/store/apps/details?id=com.jeblabs.xcontroller',
    links: [{ text: 'Visit the website', href: 'https://jeblabs.com/xcontroller/' }],
    about: 'XController puts sticks, buttons and triggers on your phone, and Windows sees a standard game controller. It is a pair of apps by Jeb Labs: one for the phone, one for the PC.',
    does: [
      ['Finds your PC', 'It shows up on the phone by itself, over Wi-Fi, a hotspot or USB tethering.'],
      ['Four players', 'Up to four phones on one PC, each with its own controller and vibration.'],
      ['Move to aim', 'Tilt the phone to fine-tune your aim, or turn it like a wheel to steer.'],
      ['Your layout', 'Move and resize every control, and set how the sticks feel.'],
    ],
    built: [
      'The phone app is Kotlin and Jetpack Compose. The Windows app is .NET 8 and uses the ViGEm driver to create the virtual controllers.',
      'They talk over a small UDP protocol of my own: 20-byte packets for the controls, with rumble coming back the other way.',
    ],
    tools: ['Kotlin', 'Jetpack Compose', 'Coroutines', 'C#', '.NET 8', 'WinForms', 'UDP', 'ViGEm'],
    logo: 66,
  },
  {
    id: 'playtwo',
    name: 'PlayTwo',
    kind: 'Games for two',
    twins: true,
    year: '2026',
    line: '15 offline games for two people on one phone, or for one against the computer.',
    store: 'https://play.google.com/store/apps/details?id=com.jeblabs.playtwo',
    links: [{ text: 'Visit the website', href: 'https://jeblabs.com/playtwo/' }],
    about: 'Put the phone between you and play. PlayTwo has 15 quick games, from Air Hockey and Chess to Ludo and Hand Cricket. It is made by Jeb Labs.',
    does: [
      ['A side each', 'In most games you each get one end of the screen, with your score facing you.'],
      ['Old games, new tricks', 'In Tic Tac Toe, your fourth mark makes your first one vanish.'],
      ['A fair computer', 'It gets better when you win, and goes easier on you when you lose.'],
      ['Works offline', 'No account and nothing to buy. Open it, pick a game and play.'],
    ],
    built: [
      'Kotlin and Jetpack Compose, with every game and character drawn in code instead of image files.',
      'The real-time games share one arena that handles touch, collisions, the countdown and slow motion. Each game is a single file on top of it.',
    ],
    tools: ['Kotlin', 'Jetpack Compose', 'Compose Canvas', 'Material 3', 'AdMob'],
    logo: 100,
  },
  {
    id: 'timetable',
    name: 'Timetable',
    kind: 'Class timetable',
    year: '2027',
    line: 'Pick your electives and see your own week. For 6th semester IT and IT-BI at IIIT Allahabad.',
    featured: true,
    page: '/timetable/',
    logo: 58,
    logoType: 'svg',
  },
  {
    id: 'pixelfi',
    name: 'PixelFi',
    kind: 'Finance platform',
    mood: 'focus',
    year: '2024',
    line: 'A live portfolio tracker with price predictions, built from five small services.',
    links: [
      { text: 'Open PixelFi', href: 'https://pixel-fi-one.vercel.app/' },
      { text: 'See the code', href: 'https://github.com/Aryan9059/pixelfi' },
    ],
    about: 'PixelFi gathers stock data, predicts where prices may go and shows it all on a live dashboard.',
    does: [
      ['Portfolio dashboard', 'Live profit and loss, allocation charts and a heatmap of sector exposure.'],
      ['Predictions', 'An LSTM neural network trained on five years of price history.'],
      ['Live updates', 'Market data streams to the page in under 120 ms from end to end.'],
      ['Accounts', 'Clerk handles sign-in and keeps separate portfolios apart.'],
    ],
    built: [
      'Kafka carries every market update, so the prediction, portfolio and notification services read the same feed without depending on each other.',
      'The model looks at 60-day windows of prices and indicators such as RSI and MACD, and is served through FastAPI.',
      'All five services run in Docker containers, started together with Docker Compose.',
    ],
    tools: ['Next.js', 'FastAPI', 'Python', 'Apache Kafka', 'Docker', 'PostgreSQL', 'Clerk'],
    logo: 56,
  },
  {
    id: 'gradloop',
    name: 'GradLoop',
    kind: 'Student and alumni platform',
    year: '2026',
    line: 'Connects students with alumni, with live chat and an AI that builds and reviews resumes.',
    featured: true,
    links: [
      { text: 'Open GradLoop', href: 'https://grad-loop-iiita.vercel.app/' },
      { text: 'See the code', href: 'https://github.com/Aryan9059/grad-loop' },
    ],
    about: 'GradLoop helps students get ready for work: write a resume, get feedback, improve it, and talk to people who have done it before.',
    does: [
      ['Resume builder', 'A guided builder that ends in a resume ready to export.'],
      ['Resume review', 'Automatic feedback on structure and content, with suggestions to act on.'],
      ['Recommendations', 'Personal tips for improving your profile.'],
      ['Live chat', 'Students and alumni talk to each other in real time.'],
    ],
    built: [
      'The site is Next.js and TypeScript, with Prisma and Supabase storing profiles and resumes.',
      'Python modules parse and score resumes. Mistral AI writes the suggestions, and WebSockets carry the chat.',
    ],
    tools: ['Next.js', 'TypeScript', 'Prisma', 'Supabase', 'WebSockets', 'Python', 'Mistral AI'],
    logo: 66,
  },
  {
    id: 'hype-tool',
    name: 'hype.tool',
    kind: 'Windows tray app',
    year: '2026',
    line: 'Switches your proxy on or off everywhere at once, from the Windows 11 system tray.',
    links: [{ text: 'See the code', href: 'https://github.com/Aryan9059/hype.tool' }],
    about: 'If you move between networks often, you know the routine: Windows, the terminal and Git all want their own proxy settings. hype.tool puts them in one small panel, with a few everyday utilities beside them.',
    does: [
      ['Proxy switches', 'One each for Windows, environment variables, Claude Code and Git.'],
      ['Colour picker', 'Pick any colour on the screen and copy its hex code.'],
      ['Keyboard lock', 'Blocks the keys while you clean them. The trackpad keeps working.'],
      ['Battery and speed', 'Lower the screen’s refresh rate, and see download and upload speed live.'],
    ],
    built: ['C# and WPF on .NET 8, with a small C++ part for the globe icon in the taskbar. It never needs administrator rights.'],
    tools: ['C#', '.NET 8', 'WPF', 'C++', 'Windows API'],
    logo: 70,
  },
  {
    id: 'hype-pass',
    name: 'hype.pass',
    kind: 'Password manager',
    mood: 'wink',
    year: '2024',
    line: 'Keeps passwords and cards encrypted on your phone, and never asks for the internet.',
    links: [{ text: 'See the code', href: 'https://github.com/Aryan9059/hype.pass' }],
    about: 'hype.pass stores passwords and card details on the phone itself. The app has no internet permission, so nothing can leave the device.',
    does: [
      ['Private by design', 'Opens with your fingerprint or an app PIN, and blocks screenshots.'],
      ['Strong passwords', 'Generates them for you and saves them in one step.'],
      ['Backups', 'Makes encrypted backups you restore with your PIN. A recovery key helps if you forget it.'],
      ['Material 3', 'Light and dark themes with smooth motion throughout.'],
    ],
    built: ['Entries are encrypted with AES and the Android Keystore, then saved in a Room database.', 'The interface is Jetpack Compose with an MVVM architecture.'],
    tools: ['Kotlin', 'Jetpack Compose', 'Room', 'Android Keystore', 'Biometrics', 'MVVM'],
    logo: 70,
  },
  {
    id: 'how-to-drive',
    name: 'How To Drive',
    kind: '3D driving simulator',
    mood: 'wow',
    year: '2026',
    line: 'Learn to drive a car, a plane and a helicopter in the browser, with real physics.',
    links: [
      { text: 'Open How To Drive', href: 'https://howtodrive.netlify.app/' },
      { text: 'See the code', href: 'https://github.com/IIT2024501/how-to-drive' },
    ],
    about: 'Learning to drive is expensive and a little scary. How To Drive lets people practise first, in a 3D simulator with guided lessons.',
    does: [
      ['Three vehicles', 'A car with a real clutch and gears, a plane and a helicopter.'],
      ['Missions', 'Lessons from starting and parking to roundabouts, take-offs and rescues.'],
      ['Honest feedback', 'Star ratings, penalties for red lights and optional notes from an AI instructor.'],
      ['Works on phones', 'Touch controls for every vehicle, and a free roam mode.'],
    ],
    built: [
      'React Three Fiber and Three.js draw the world, and Cannon.js handles physics and collisions.',
      'Custom GLSL shaders colour the aircraft. Mistral AI writes the instructor’s notes.',
    ],
    tools: ['TypeScript', 'React Three Fiber', 'Three.js', 'Cannon.js', 'GLSL', 'Mistral AI'],
    logo: 60,
    logoType: 'svg',
  },
  {
    id: 'text-to-judge',
    name: 'TextToJudge',
    kind: 'Coding platform',
    mood: 'focus',
    year: '2026',
    line: 'Turns a loosely written problem into a proper coding challenge you can solve and test.',
    links: [
      { text: 'Open TextToJudge', href: 'https://text-tojudge.vercel.app/' },
      { text: 'See the code', href: 'https://github.com/MishtiGarg250/textTojudge' },
    ],
    about: 'Paste a vague problem statement and TextToJudge lays it out like a LeetCode question, with an editor and a judge ready to run your answer.',
    does: [
      ['A real editor', 'Monaco, the editor inside VS Code, with its shortcuts and multiple cursors.'],
      ['More than 40 languages', 'Write in the one you know. There is nothing to install.'],
      ['Test cases', 'Add your own, run them together and compare the output.'],
      ['Practice timer', 'A countdown that submits for you when time runs out.'],
    ],
    built: ['Next.js and TypeScript on the front, with Judge0 running the submitted code.'],
    tools: ['Next.js', 'TypeScript', 'Judge0', 'Monaco Editor', 'Tailwind CSS'],
    logo: 56,
  },
  {
    id: 'phinance',
    name: 'PhiNance',
    kind: 'Expense tracker',
    year: '2026',
    line: 'Type “120 food” and the expense is saved. Splitting costs with friends is built in.',
    links: [],
    status: 'In development',
    about: 'Most expense trackers need several screens for one coffee. PhiNance needs one short message. It will be published on Google Play by Phi Apps.',
    does: [
      ['Fast entry', 'Log an expense by typing the amount and what it was for.'],
      ['Categories', 'See where the money goes, sorted by type.'],
      ['Shared costs', 'Split expenses with friends, flatmates and groups.'],
    ],
    built: ['Kotlin and Jetpack Compose with Material 3, in separate presentation, domain and data layers.'],
    tools: ['Kotlin', 'Jetpack Compose', 'Material 3', 'MVVM', 'Room'],
    logoType: 'letter',
  },
  {
    id: 'huddle',
    name: 'Huddle',
    kind: 'Team management app',
    year: '2024',
    line: 'One place for large teams to plan and follow their projects. Built during OpenCode ’24.',
    links: [{ text: 'See the code', href: 'https://github.com/opencodeiiita/Huddle' }],
    about: 'Huddle gives the different wings of a team a shared space to discuss ideas and see which projects are running. It was built as an open-source project during OpenCode ’24.',
    does: [
      ['Shared ideas', 'A space where the whole team can talk through what to build.'],
      ['Running projects', 'Every wing sees what the others are working on.'],
    ],
    built: ['A native Android app in Kotlin and XML, with Firebase behind it. The screens were designed in Figma first.'],
    tools: ['Kotlin', 'Android XML', 'Firebase', 'Figma'],
    logo: 56,
  },
  {
    id: 'fsc',
    name: 'Fizanyatik Sports Club',
    kind: 'Cricket club app',
    mood: 'proud',
    year: '2022',
    line: 'The official app of a cricket club, with scorecards, rankings and player statistics.',
    links: [
      { text: 'Download the app', href: 'https://github.com/Aryan9059/FSC/releases/latest' },
      { text: 'See the code', href: 'https://github.com/Aryan9059/FSC' },
    ],
    about: 'The club uses this app to score matches and keep its records. Members and followers use it to look them up.',
    does: [
      ['Players', 'Profiles, statistics and rankings for everyone in the club.'],
      ['Matches', 'Scorecards to read in the app or download.'],
      ['Club news', 'A feed with the latest updates, and the club’s rulebook.'],
      ['Widgets', 'Your favourite team or player on the home screen.'],
    ],
    built: ['A native Android app in Java and XML, with Firebase for data and OneSignal for notifications.'],
    tools: ['Java', 'Android XML', 'Firebase', 'OneSignal', 'Adobe Illustrator'],
    logo: 56,
  },
  {
    id: 'fizanto-fuzz',
    name: 'Fizanto Fuzz',
    kind: 'YouTube channel app',
    mood: 'wink',
    year: '2021',
    line: 'The official app of a gaming and roast channel, with videos, news and a chat for fans.',
    links: [
      { text: 'Download the app', href: 'https://github.com/Aryan9059/fizanto-fuzz/releases/latest' },
      { text: 'See the code', href: 'https://github.com/Aryan9059/fizanto-fuzz' },
    ],
    about: 'Fizanto Fuzz brings a YouTube channel and its viewers together in one app.',
    does: [
      ['Videos', 'Watch the channel in the app, also in a small window over other apps.'],
      ['Chat', 'Fans talk to each other and share images.'],
      ['Updates', 'A feed with news from the channel.'],
      ['Clock widget', 'A matching clock for the home screen.'],
    ],
    built: ['A native Android app in Java and XML, using the YouTube API, Firebase and OneSignal.'],
    tools: ['Java', 'Android XML', 'Firebase', 'YouTube API', 'OneSignal'],
    logo: 60,
  },
  {
    id: 'alumx',
    name: 'AlumX',
    kind: 'Alumni network',
    year: '2025',
    line: 'A student and alumni network I mentored, built by contributors during OpenCode 2026.',
    links: [
      { text: 'See the app’s code', href: 'https://github.com/opencodeiiita/Alum-X-Frontend' },
      { text: 'See the backend', href: 'https://github.com/opencodeiiita/Alum-X-Backend' },
    ],
    about: 'AlumX connects students, alumni and professors. I mentored the project during OpenCode 2026, the open-source event at IIIT Allahabad.',
    does: [
      ['Mentorship', 'Students ask alumni to mentor them, then chat in the app.'],
      ['Alumni blogs', 'Posts about real experience, with likes and comments.'],
      ['Smart search', 'Find alumni by company, skill, field or graduation year.'],
      ['Resume help', 'Drafts a resume from your profile with AI.'],
    ],
    built: ['A Jetpack Compose app talks to a Spring Boot backend, with sign-in through email, Google or LinkedIn.'],
    tools: ['Kotlin', 'Jetpack Compose', 'Spring Boot', 'Docker', 'Generative AI'],
    logo: 52,
  },
  {
    id: 'pixelperfect',
    name: 'Pixel Perfect',
    kind: 'Learning platform',
    year: '2024',
    line: 'Articles and step-by-step roadmaps that help juniors learn to code and build things.',
    links: [
      { text: 'Open Pixel Perfect', href: 'https://pixel-perfect-1.vercel.app/' },
      { text: 'See the code', href: 'https://github.com/MishtiGarg250/PixelPerfect2.0' },
    ],
    about: 'Pixel Perfect puts articles and learning paths in one place, so beginners know what to learn next.',
    does: [
      ['Roadmaps', 'Learning tracks split into modules, including one for Android.'],
      ['Progress', 'Mark each step as not started, in progress or completed.'],
      ['Articles', 'Read, like and comment, with your favourites on a dashboard.'],
      ['Admin tools', 'Editors manage articles and tracks from their own panel.'],
    ],
    built: ['Next.js and TypeScript with Tailwind CSS. Clerk handles sign-in, and Prisma connects the database.'],
    tools: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Clerk', 'Prisma'],
    logo: 52,
  },
];

export const featured = projects.filter((p) => p.featured);

/** Where a project's card leads. */
export const pathOf = (p: Project) => p.page ?? `/projects/${p.id}/`;
