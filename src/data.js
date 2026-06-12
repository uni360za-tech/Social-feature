export const ME = {
  id: 0,
  name: 'You',
  faculty: 'Engineering',
  year: 2,
  personality: 'ENTJ',
  modules: ['CSC101', 'MAT201'],
};

export const STUDENTS = [
  { id: 1, name: 'Amara Dlamini', faculty: 'Engineering', year: 2, personality: 'INTJ', modules: ['CSC101', 'MAT201'], visibility: 'everyone' },
  { id: 2, name: 'Sipho Nkosi', faculty: 'Commerce', year: 3, personality: 'ENFP', modules: ['ACC201', 'ECO101'], visibility: 'everyone' },
  { id: 3, name: 'Lerato Mokoena', faculty: 'Engineering', year: 2, personality: 'ISTJ', modules: ['CSC101', 'ENG301'], visibility: 'faculty' },
  { id: 4, name: 'Tariq Adams', faculty: 'Humanities', year: 1, personality: 'ENFJ', modules: ['SOC101', 'HIS101'], visibility: 'everyone' },
  { id: 5, name: 'Naledi Sithole', faculty: 'Engineering', year: 3, personality: 'INTP', modules: ['CSC101', 'MAT301'], visibility: 'everyone' },
  { id: 6, name: 'Zinhle Khumalo', faculty: 'Health Sciences', year: 4, personality: 'ISFJ', modules: ['PHY101', 'BIO201'], visibility: 'everyone' },
  { id: 7, name: 'Daniel van Wyk', faculty: 'Commerce', year: 2, personality: 'ESTP', modules: ['ACC201', 'STA101'], visibility: 'everyone' },
  // Thandi is hidden — she should never appear in Discover (proves the visibility rule)
  { id: 8, name: 'Thandi Mbeki', faculty: 'Humanities', year: 3, personality: 'INFP', modules: ['SOC101', 'PSY201'], visibility: 'hidden' },
];

export const SEED_CONNECTIONS = [
  { studentId: 1, status: 'incoming' },
  { studentId: 5, status: 'accepted' },
];

// dates relative to "today" so the prototype always demos well
const at = (daysFromNow, hour = 15) => {
  const d = new Date();
  d.setDate(d.getDate() + daysFromNow);
  d.setHours(hour, 0, 0, 0);
  return d.toISOString();
};

export const SEED_EVENTS = [
  {
    id: 1,
    title: 'CSC101 Study Group',
    type: 'study',
    module: 'CSC101',
    description: 'Weekly run-through of the CSC101 tut pack before the Friday quiz. Bring your laptop.',
    date: at(4),
    maxMembers: 6,
    members: [0, 5],
    host: 0,
    status: 'upcoming',
    isProject: false,
  },
  {
    id: 2,
    title: "Lion's Head Sunrise Hike",
    type: 'recreation',
    description: 'Early start, easy pace, coffee at the top. Transport from res shared in the group.',
    date: at(-5, 5),
    maxMembers: 8,
    members: [0, 5],
    host: 5,
    status: 'ended',
    isProject: false,
  },
  {
    id: 3,
    title: 'ENG301 Bridge Design Project',
    type: 'study',
    module: 'ENG301',
    degree: 'BEng Civil',
    description: 'Semester project team — need two more people comfortable with structural analysis.',
    date: at(9, 10),
    maxMembers: 5,
    members: [3],
    host: 3,
    status: 'upcoming',
    isProject: true,
  },
  {
    id: 4,
    title: 'ECO101 Market Research Team',
    type: 'study',
    module: 'ECO101',
    degree: 'BCom Economics',
    description: 'Group assignment on township spaza economics. Looking for someone good with surveys.',
    date: at(6, 14),
    maxMembers: 4,
    members: [2, 7],
    host: 2,
    status: 'upcoming',
    isProject: true,
  },
  {
    id: 5,
    title: 'CSC101 Hackathon Squad',
    type: 'study',
    module: 'CSC101',
    degree: 'BSc Computer Science',
    description: 'Entering the faculty hackathon at the end of the month. Frontend hands wanted.',
    date: at(16, 9),
    maxMembers: 4,
    members: [5],
    host: 5,
    status: 'upcoming',
    isProject: true,
  },
];

export const FACULTIES = ['Engineering', 'Commerce', 'Humanities', 'Health Sciences'];
