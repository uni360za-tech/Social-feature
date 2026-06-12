import React, { useCallback, useReducer, useRef, useState } from 'react';
import { ME } from './data.js';
import { reducer, initState, getStudent } from './state.js';
import { Toasts } from './ui.jsx';
import { CompassIcon, UsersIcon, CalendarIcon, FlagIcon, GearIcon } from './icons.jsx';
import Discover from './views/Discover.jsx';
import Connections from './views/Connections.jsx';
import Events from './views/Events.jsx';
import FindTeam from './views/FindTeam.jsx';
import EventDetail from './views/EventDetail.jsx';
import CreateEventModal from './views/CreateEventModal.jsx';
import Settings from './views/Settings.jsx';

const TABS = [
  { id: 'discover', label: 'Discover', Icon: CompassIcon },
  { id: 'connections', label: 'Connections', Icon: UsersIcon },
  { id: 'events', label: 'Events', Icon: CalendarIcon },
  { id: 'team', label: 'Find a Team', Icon: FlagIcon },
];

export default function App() {
  const [state, dispatch] = useReducer(reducer, undefined, initState);
  const [tab, setTab] = useState('discover');
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [detailId, setDetailId] = useState(null);
  const [createFor, setCreateFor] = useState(null);
  const [toasts, setToasts] = useState([]);
  const toastId = useRef(0);

  const pushToast = useCallback((message) => {
    const id = ++toastId.current;
    setToasts((t) => [...t, { id, message }]);
    setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 4200);
  }, []);

  // --- actions (with light simulation so the full loop is demoable) ---

  const handleConnect = (student) => {
    dispatch({ type: 'SEND_REQUEST', id: student.id });
    pushToast(`Request sent to ${student.name}`);
    setTimeout(() => {
      dispatch({ type: 'REQUEST_ACCEPTED', id: student.id });
      pushToast(`✨ ${student.name} accepted — you're connected`);
    }, 4000);
  };

  const handleAccept = (student) => {
    dispatch({ type: 'ACCEPT_INCOMING', id: student.id });
    pushToast(`You and ${student.name} are now connected`);
  };

  const handleDecline = (student) => {
    dispatch({ type: 'DECLINE_INCOMING', id: student.id });
    pushToast(`Request from ${student.name} declined`);
  };

  const handleCreateEvent = (eventData) => {
    const id = Date.now();
    dispatch({ type: 'CREATE_EVENT', event: { ...eventData, id } });
    setCreateFor(null);
    setTab('events');
    setDetailId(id);
    pushToast(`"${eventData.title}" created 🎉`);
  };

  const handleRequestJoin = (event) => {
    const host = getStudent(event.host);
    dispatch({ type: 'REQUEST_JOIN', id: event.id });
    pushToast(`Join request sent to ${host.name}`);
    setTimeout(() => {
      dispatch({ type: 'JOIN_CONFIRMED', id: event.id });
      pushToast(`🎉 ${host.name} added you to "${event.title}"`);
    }, 2600);
  };

  const handleAdvance = (event) => dispatch({ type: 'ADVANCE_EVENT', id: event.id });

  const handleLeave = (event) => {
    dispatch({ type: 'LEAVE_EVENT', id: event.id });
    setDetailId(null);
    pushToast(`You left "${event.title}"`);
  };

  const pendingCount = state.connections.filter((c) => c.status === 'incoming').length;
  const detailEvent = detailId != null ? state.events.find((e) => e.id === detailId) : null;

  return (
    <div className="app">
      <header className="topbar">
        <div className="topbar-inner">
          <div className="brand">
            <span className="brand-name">uni360</span>
            <span className="brand-sub">Social Connect</span>
          </div>
          <button className="icon-btn" onClick={() => setSettingsOpen(true)} aria-label="Open settings">
            <GearIcon />
          </button>
        </div>
      </header>

      <nav className="tabbar" aria-label="Main">
        {TABS.map(({ id, label, Icon }) => (
          <button
            key={id}
            className={`tab ${tab === id ? 'tab-active' : ''}`}
            onClick={() => setTab(id)}
            aria-current={tab === id ? 'page' : undefined}
          >
            <Icon size={19} />
            <span>{label}</span>
            {id === 'connections' && pendingCount > 0 && <span className="tab-badge">{pendingCount}</span>}
          </button>
        ))}
      </nav>

      <main className="content">
        {tab === 'discover' && (
          <Discover state={state} onConnect={handleConnect} onGoToRequests={() => setTab('connections')} />
        )}
        {tab === 'connections' && (
          <Connections
            state={state}
            onAccept={handleAccept}
            onDecline={handleDecline}
            onCreateEvent={(student) => setCreateFor(student)}
          />
        )}
        {tab === 'events' && <Events state={state} onOpenEvent={setDetailId} />}
        {tab === 'team' && <FindTeam state={state} onRequestJoin={handleRequestJoin} />}
      </main>

      {detailEvent && (
        <EventDetail
          event={detailEvent}
          onClose={() => setDetailId(null)}
          onAdvance={handleAdvance}
          onLeave={handleLeave}
        />
      )}

      {createFor && (
        <CreateEventModal partner={createFor} onCreate={handleCreateEvent} onClose={() => setCreateFor(null)} />
      )}

      {settingsOpen && (
        <Settings
          visibility={state.visibility}
          onSetVisibility={(value) => dispatch({ type: 'SET_VISIBILITY', value })}
          onClose={() => setSettingsOpen(false)}
        />
      )}

      <Toasts toasts={toasts} />
    </div>
  );
}
