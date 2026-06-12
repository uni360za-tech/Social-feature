import { ME, STUDENTS, SEED_CONNECTIONS, SEED_EVENTS } from './data.js';

export function initState() {
  return {
    visibility: 'everyone',
    connections: SEED_CONNECTIONS.map((c) => ({ ...c })),
    events: SEED_EVENTS.map((e) => ({ ...e, members: [...e.members], joinRequested: false })),
  };
}

const LIFECYCLE = { upcoming: 'active', active: 'ended', ended: 'ended' };

export function reducer(state, action) {
  switch (action.type) {
    case 'SEND_REQUEST':
      if (state.connections.some((c) => c.studentId === action.id)) return state;
      return { ...state, connections: [...state.connections, { studentId: action.id, status: 'outgoing' }] };

    case 'REQUEST_ACCEPTED':
      return {
        ...state,
        connections: state.connections.map((c) =>
          c.studentId === action.id && c.status === 'outgoing' ? { ...c, status: 'accepted' } : c
        ),
      };

    case 'ACCEPT_INCOMING':
      return {
        ...state,
        connections: state.connections.map((c) =>
          c.studentId === action.id && c.status === 'incoming' ? { ...c, status: 'accepted' } : c
        ),
      };

    case 'DECLINE_INCOMING':
      return { ...state, connections: state.connections.filter((c) => c.studentId !== action.id) };

    case 'CREATE_EVENT':
      return { ...state, events: [...state.events, { ...action.event, joinRequested: false }] };

    case 'ADVANCE_EVENT':
      return {
        ...state,
        events: state.events.map((e) => (e.id === action.id ? { ...e, status: LIFECYCLE[e.status] } : e)),
      };

    case 'LEAVE_EVENT':
      return {
        ...state,
        events: state.events.map((e) =>
          e.id === action.id ? { ...e, members: e.members.filter((m) => m !== ME.id) } : e
        ),
      };

    case 'REQUEST_JOIN':
      return {
        ...state,
        events: state.events.map((e) => (e.id === action.id ? { ...e, joinRequested: true } : e)),
      };

    case 'JOIN_CONFIRMED':
      return {
        ...state,
        events: state.events.map((e) => {
          if (e.id !== action.id) return e;
          if (e.members.includes(ME.id) || e.members.length >= e.maxMembers) return { ...e, joinRequested: false };
          return { ...e, joinRequested: false, members: [...e.members, ME.id] };
        }),
      };

    case 'SET_VISIBILITY':
      return { ...state, visibility: action.value };

    default:
      return state;
  }
}

export const getStudent = (id) => (id === ME.id ? ME : STUDENTS.find((s) => s.id === id));

export const connectionStatus = (state, studentId) =>
  state.connections.find((c) => c.studentId === studentId)?.status ?? null;

export const sharedModules = (student) => student.modules.filter((m) => ME.modules.includes(m));

// uni360's philosophy: personality shapes who you work well with.
// Letters in common with the current user's type = a rough affinity signal.
export const matchScore = (personality) =>
  [...personality].filter((letter, i) => ME.personality[i] === letter).length;

export const formatDate = (iso) => {
  const d = new Date(iso);
  return (
    d.toLocaleDateString('en-ZA', { weekday: 'short', day: 'numeric', month: 'short' }) +
    ' · ' +
    d.toLocaleTimeString('en-ZA', { hour: '2-digit', minute: '2-digit' })
  );
};

export const whatsappLink = (event) => {
  const kind = event.type === 'study' ? 'study group' : 'recreation event';
  const message =
    `Hey! 👋 You're invited to "${event.title}" — a ${kind} organised on uni360.\n` +
    `📅 ${formatDate(event.date)}\n` +
    `We're coordinating on WhatsApp, join the group here!`;
  return 'https://wa.me/?text=' + encodeURIComponent(message);
};
