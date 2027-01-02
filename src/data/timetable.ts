/** The timetable of section C, 6th semester, for the page `/timetable/`. Copied from the department's sheet for January to June 2027.
    The sheet also has labs for some electives. They are left out: B.Tech students take the electives without them. */
export const term = '6th semester, Section C';

/** `all` is for everyone. Of every other group except `itbi`, each student takes one course. IT-BI takes none from `elective1`. */
export type Group = 'all' | 'itbi' | 'elective1' | 'elective2' | 'minor' | 'language';
export const groups: Record<Group, string> = {
  all: 'Everyone',
  itbi: 'IT-BI only',
  elective1: 'Elective 1',
  elective2: 'Elective 2',
  minor: 'Minor',
  language: 'Language',
};
/** The groups with a menu on the page, in this order. */
export const choices = ['elective1', 'elective2', 'minor', 'language'] as const satisfies Group[];

interface Course { name: string; teacher: string; group: Group }
/** The short names are saved on the visitors' devices, so don't rename them. */
export const courses = {
  da: { name: 'Data Analytics', teacher: 'Prof. Vrijendra Singh', group: 'all' },
  be: { name: 'Biology for Engineers', teacher: 'Dr. Sangeeta Singh, Dr. Sintu Kumar Samanta', group: 'all' },
  pma: { name: 'Process Mining & Analytics', teacher: 'Dr. Ranjana Vyas', group: 'itbi' },

  bda: { name: 'Big Data Analytics', teacher: 'Prof. Sonali, Prof. Manish', group: 'elective1' },
  pml: { name: 'Probabilistic Machine Learning', teacher: 'Prof. Shekhar Verma, Dr. Amit', group: 'elective1' },
  hcr: { name: 'Humanoid & Collaborative Robots', teacher: 'Guest faculty', group: 'elective1' },
  dop: { name: 'DevOps Tools and Practice', teacher: 'Dr. Gaurav', group: 'elective1' },
  btc: { name: 'Blockchain Technology & Cryptocurrency', teacher: 'Dr. Jayasree', group: 'elective1' },
  dc: { name: 'Data Compression', teacher: 'Prof. Satish Kumar Singh', group: 'elective1' },
  dsec: { name: 'Database Security', teacher: 'Prof. Venkat', group: 'elective1' },
  dt: { name: 'Drone Technology', teacher: 'Dr. Nabajyoti', group: 'elective1' },
  nlp: { name: 'Natural Language Processing', teacher: 'Dr. Muneendra Ojha', group: 'elective1' },
  aga: { name: 'Advanced Graphics & Animation', teacher: 'Prof. Anupam', group: 'elective1' },
  wmn: { name: 'Wireless and Mobile Networks', teacher: 'Prof. Vijay', group: 'elective1' },

  dgm: { name: 'Deep Generative Models', teacher: 'Prof. KP Singh', group: 'elective2' },
  dl: { name: 'Deep Learning', teacher: 'Dr. Shivram Dubey, Dr. Nikhilanand', group: 'elective2' },
  cec: { name: 'Cloud and Edge Computing', teacher: 'Dr. Bibhas', group: 'elective2' },
  dv: { name: 'Data Visualization', teacher: 'Dr. Muneendra, Prof. Sonali', group: 'elective2' },
  ds: { name: 'Distributed Systems', teacher: 'Dr. Anshu', group: 'elective2' },
  sna: { name: 'Social Network Analysis', teacher: 'Prof. Vrijendra Singh', group: 'elective2' },
  rsg: { name: 'Remote Sensing & GIS', teacher: 'Dr. Triloki Pant', group: 'elective2' },
  mfr: { name: 'Mathematical Foundation of Robotics', teacher: 'Dr. Kesav Ram', group: 'elective2' },
  sda: { name: 'Software Design & Architecture', teacher: 'Dr. Priyanka Kamboj', group: 'elective2' },
  ccpm: { name: 'Cognition and Cognitive Process Modelling', teacher: 'Prof. Anupam', group: 'elective2' },

  biomems: { name: 'Bio-MEMS & Nanotechnology', teacher: 'Prof. Amit Prabhakar', group: 'minor' },
  ngs: { name: 'Next Generation Sequencing Algorithms', teacher: 'Prof. Pritish Varadwaj', group: 'minor' },
  im: { name: 'Innovation Management', teacher: 'Dr. Divisha Agarwal', group: 'minor' },
  se: { name: 'Start-up Economics', teacher: 'Prof. Ranjit Singh', group: 'minor' },
  ah: { name: 'Assessment of Happiness', teacher: 'Prof. Vijay Chaurasia', group: 'minor' },
  mt: { name: 'Measure Theory', teacher: 'Dr. Abdullah Bin Abu Baker, Dr. Saurabh Verma', group: 'minor' },
  ge: { name: 'Green Energy', teacher: 'Dr. Upendra Kumar', group: 'minor' },

  sanskrit: { name: 'Sanskrit', teacher: 'Mr. Narugopal Mondal', group: 'language' },
  german: { name: 'German', teacher: 'Dr. Purva Amit Janorikar', group: 'language' },
  japanese: { name: 'Japanese', teacher: 'Dr. Chandra Shekhar Rathod', group: 'language' },
  french: { name: 'French', teacher: 'Dr. Piyush Chaubey', group: 'language' },
} satisfies Record<string, Course>;
export type CourseId = keyof typeof courses;

/** What the menus show until the visitor picks something else. */
export const defaults: Record<(typeof choices)[number], CourseId> = { elective1: 'wmn', elective2: 'rsg', minor: 'im', language: 'sanskrit' };

/** Where each course meets. An empty room means the sheet doesn't say. */
type Rooms = Partial<Record<CourseId, string>>;
type Kind = 'Lecture' | 'Lab' | 'Practical' | 'Class';
export interface Slot { from: number; to: number; classes: [kind: Kind, rooms: Rooms][] }

// Courses that always meet together, in the same rooms.
const deep: Rooms = { dl: 'CC3-5206', dgm: 'CC3-5207', rsg: 'CC3-5255', sda: 'CC3-5107' };
const cloud: Rooms = { dv: 'CC3-5206', cec: 'CC3-5207' };
const social: Rooms = { sna: 'CC3-5206', ccpm: 'CC3-5207', ds: 'CC3-5255', mfr: 'CC1-2205' };
const devops: Rooms = { dop: 'CC3-5206', hcr: 'CC3-5207', dt: 'CC3-5255', btc: 'CC2-4122' };
const wireless: Rooms = { wmn: 'CC3-5206', nlp: 'CC3-5207', bda: 'CC3-5255', dc: '', dsec: 'CC2-4122' };
const graphics: Rooms = { pml: 'CC2-4112', aga: 'CC3-5207' };
const minors: Rooms = { biomems: 'CC3-5006', ngs: 'CC3-5007', im: 'CC3-5054', se: 'CC3-5055', ah: 'CC3-5206', mt: 'CC3-5207', ge: 'CC3-5254' };
const languages: Rooms = { french: 'CC3-5206', german: 'CC3-5207', japanese: 'CC3-5254', sanskrit: 'CC3-5255' };

/** Times are in hours: 14.5 is 2:30 pm. */
export const week: [day: string, slots: Slot[]][] = [
  ['Monday', [
    { from: 9, to: 10, classes: [['Lecture', { pma: 'CC2-4122' }]] },
    { from: 10, to: 11, classes: [['Lecture', deep]] },
    { from: 11, to: 13, classes: [['Lecture', devops]] },
    { from: 14.5, to: 16.5, classes: [['Lab', { da: 'CC3-5241' }]] },
  ]],
  ['Tuesday', [
    { from: 10, to: 11, classes: [['Lecture', cloud]] },
    { from: 11, to: 13, classes: [['Lecture', wireless]] },
    { from: 15.5, to: 16.5, classes: [['Lecture', social]] },
    { from: 16.5, to: 18.5, classes: [['Lecture', { pma: 'CC2-4122' }]] },
  ]],
  ['Wednesday', [
    { from: 10, to: 11, classes: [['Lecture', wireless]] },
    { from: 11, to: 13, classes: [['Lecture', graphics]] },
    { from: 14.5, to: 16.5, classes: [['Lecture', deep]] },
    { from: 16.5, to: 18.5, classes: [['Practical', languages]] },
  ]],
  ['Thursday', [
    { from: 9, to: 10, classes: [['Lecture', languages]] },
    { from: 10, to: 11, classes: [['Lecture', devops]] },
    { from: 11, to: 13, classes: [['Lecture', cloud]] },
    { from: 14.5, to: 16.5, classes: [['Lecture', { da: 'CC3-5255' }]] },
    { from: 16.5, to: 18.5, classes: [['Class', minors]] },
  ]],
  ['Friday', [
    { from: 9, to: 11, classes: [['Lecture', { be: 'CC3-5255' }]] },
    { from: 11, to: 13, classes: [['Lecture', social]] },
    { from: 14.5, to: 15.5, classes: [['Lecture', graphics]] },
    { from: 16.5, to: 17.5, classes: [['Class', minors]] },
  ]],
];
