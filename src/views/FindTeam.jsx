import React, { useState } from 'react';
import { ME } from '../data.js';
import { getStudent } from '../state.js';
import { EmptyState } from '../ui.jsx';
import { EventCard } from './Events.jsx';

export default function FindTeam({ state, onRequestJoin }) {
  const [module, setModule] = useState('');
  const [degree, setDegree] = useState('');

  const projects = state.events.filter((e) => e.isProject && e.status !== 'ended');
  const modules = [...new Set(projects.map((e) => e.module).filter(Boolean))].sort();
  const degrees = [...new Set(projects.map((e) => e.degree).filter(Boolean))].sort();

  const results = projects.filter(
    (e) => (!module || e.module === module) && (!degree || e.degree === degree)
  );

  return (
    <section>
      <header className="view-head">
        <h1>Find a Team</h1>
        <p className="view-sub">Project teams looking for members. Join one, or flag your own study group as a project.</p>
      </header>

      <div className="filter-bar">
        <select value={module} onChange={(e) => setModule(e.target.value)} aria-label="Filter by module">
          <option value="">Module</option>
          {modules.map((m) => (
            <option key={m}>{m}</option>
          ))}
        </select>
        <select value={degree} onChange={(e) => setDegree(e.target.value)} aria-label="Filter by degree">
          <option value="">Degree</option>
          {degrees.map((d) => (
            <option key={d}>{d}</option>
          ))}
        </select>
        {(module || degree) && (
          <button
            className="btn btn-ghost btn-sm"
            onClick={() => {
              setModule('');
              setDegree('');
            }}
          >
            Clear
          </button>
        )}
      </div>

      {results.length === 0 ? (
        <EmptyState
          emoji="🧩"
          title="No open teams right now"
          body="Create a Study Group event and tick “Project Team” — it will show up here for everyone."
        />
      ) : (
        <div className="card-grid">
          {results.map((e) => (
            <EventCard key={e.id} event={e} cta={<JoinCTA event={e} onRequestJoin={onRequestJoin} />} />
          ))}
        </div>
      )}
    </section>
  );
}

function JoinCTA({ event, onRequestJoin }) {
  const host = getStudent(event.host);
  const isMember = event.members.includes(ME.id);
  const isMine = event.host === ME.id;
  const isFull = event.members.length >= event.maxMembers;

  return (
    <div className="join-cta" onClick={(e) => e.stopPropagation()}>
      <p className="muted host-line">Hosted by {isMine ? 'you' : host.name}</p>
      {isMine ? (
        <button className="btn btn-muted" disabled>
          Your team
        </button>
      ) : isMember ? (
        <button className="btn btn-muted" disabled>
          ✓ Joined
        </button>
      ) : event.joinRequested ? (
        <button className="btn btn-pending" disabled>
          Request sent…
        </button>
      ) : isFull ? (
        <button className="btn btn-muted" disabled>
          Team full
        </button>
      ) : (
        <button className="btn btn-primary" onClick={() => onRequestJoin(event)}>
          Request to Join
        </button>
      )}
    </div>
  );
}
