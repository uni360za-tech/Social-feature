import React from 'react';
import { ME } from '../data.js';
import { formatDate } from '../state.js';
import { StatusPill, TypeBadge, EmptyState } from '../ui.jsx';

export default function Events({ state, onOpenEvent }) {
  const mine = state.events.filter((e) => e.members.includes(ME.id));
  const current = mine.filter((e) => e.status !== 'ended');
  const ended = mine.filter((e) => e.status === 'ended');

  return (
    <section>
      <header className="view-head">
        <h1>Events</h1>
        <p className="view-sub">Study groups and recreation — coordinated here, chatted on WhatsApp.</p>
      </header>

      {mine.length === 0 && (
        <EmptyState
          emoji="📅"
          title="Nothing planned yet"
          body="Create an event from My Connections, or join a project team in Find a Team."
        />
      )}

      {current.length > 0 && (
        <div className="card-grid">
          {current.map((e) => (
            <EventCard key={e.id} event={e} onOpen={() => onOpenEvent(e.id)} />
          ))}
        </div>
      )}

      {ended.length > 0 && (
        <div className="section-block">
          <h2 className="section-label">Ended</h2>
          <div className="card-grid">
            {ended.map((e) => (
              <EventCard key={e.id} event={e} onOpen={() => onOpenEvent(e.id)} />
            ))}
          </div>
        </div>
      )}
    </section>
  );
}

export function EventCard({ event, onOpen, cta }) {
  return (
    <article
      className={`card event-card ${event.status === 'ended' ? 'event-ended' : ''}`}
      onClick={onOpen}
      role={onOpen ? 'button' : undefined}
      tabIndex={onOpen ? 0 : undefined}
      onKeyDown={onOpen ? (e) => (e.key === 'Enter' || e.key === ' ') && onOpen() : undefined}
    >
      <div className="event-card-top">
        <TypeBadge event={event} />
        <StatusPill status={event.status} />
      </div>
      <h3>{event.title}</h3>
      <p className="muted event-meta">
        {event.module && <span className="chip chip-shared">{event.module}</span>}
        {event.degree && <span className="chip">{event.degree}</span>}
      </p>
      <p className="muted">{formatDate(event.date)}</p>
      <div className="event-card-foot">
        <span className="member-count">
          👥 {event.members.length}/{event.maxMembers} members
        </span>
        {event.isProject && event.members.length < event.maxMembers && (
          <span className="looking-badge">Looking for members</span>
        )}
      </div>
      {cta}
    </article>
  );
}
