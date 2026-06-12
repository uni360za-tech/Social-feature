import React from 'react';
import { getStudent, sharedModules } from '../state.js';
import { Avatar, PersonalityBadge, EmptyState, yearLabel } from '../ui.jsx';
import { CheckIcon, XIcon } from '../icons.jsx';

export default function Connections({ state, onAccept, onDecline, onCreateEvent }) {
  const incoming = state.connections.filter((c) => c.status === 'incoming');
  const outgoing = state.connections.filter((c) => c.status === 'outgoing');
  const accepted = state.connections.filter((c) => c.status === 'accepted');

  return (
    <section>
      <header className="view-head">
        <h1>My Connections</h1>
        <p className="view-sub">Both sides said yes — now make something happen.</p>
      </header>

      {incoming.length > 0 && (
        <div className="section-block">
          <h2 className="section-label">Requests for you</h2>
          {incoming.map((c) => {
            const s = getStudent(c.studentId);
            return (
              <div key={c.studentId} className="card row-card pending-card">
                <Avatar name={s.name} />
                <div className="row-main">
                  <h3>{s.name}</h3>
                  <p className="muted">
                    {s.faculty} · {yearLabel(s.year)} · wants to connect
                  </p>
                </div>
                <div className="row-actions">
                  <button className="btn btn-primary btn-sm" onClick={() => onAccept(s)}>
                    <CheckIcon size={15} /> Accept
                  </button>
                  <button className="btn btn-ghost btn-sm" onClick={() => onDecline(s)}>
                    <XIcon size={15} /> Decline
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      <div className="section-block">
        <h2 className="section-label">Connected</h2>
        {accepted.length === 0 ? (
          <EmptyState
            emoji="🤝"
            title="No connections yet"
            body="Head to Discover and send a request — once they accept, you can plan events together."
          />
        ) : (
          accepted.map((c) => {
            const s = getStudent(c.studentId);
            const shared = sharedModules(s);
            return (
              <div key={c.studentId} className="card row-card">
                <Avatar name={s.name} />
                <div className="row-main">
                  <h3>
                    {s.name} <PersonalityBadge type={s.personality} />
                  </h3>
                  <p className="muted">
                    {shared.length > 0 ? `Shares ${shared.join(', ')} with you` : `${s.faculty} · ${yearLabel(s.year)}`}
                  </p>
                </div>
                <div className="row-actions">
                  <button className="btn btn-primary btn-sm" onClick={() => onCreateEvent(s)}>
                    + Create Event
                  </button>
                </div>
              </div>
            );
          })
        )}
      </div>

      {outgoing.length > 0 && (
        <div className="section-block">
          <h2 className="section-label">Sent by you</h2>
          {outgoing.map((c) => {
            const s = getStudent(c.studentId);
            return (
              <div key={c.studentId} className="card row-card">
                <Avatar name={s.name} />
                <div className="row-main">
                  <h3>{s.name}</h3>
                  <p className="muted">
                    {s.faculty} · {yearLabel(s.year)}
                  </p>
                </div>
                <span className="status-pill status-pending">Pending</span>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}
