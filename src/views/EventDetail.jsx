import React, { useState } from 'react';
import { ME } from '../data.js';
import { getStudent, formatDate, whatsappLink } from '../state.js';
import { Modal, Avatar, StatusPill, TypeBadge, PersonalityBadge } from '../ui.jsx';
import { WhatsAppIcon } from '../icons.jsx';

export default function EventDetail({ event, onClose, onAdvance, onLeave }) {
  const [leaveWhatsApp, setLeaveWhatsApp] = useState(false);
  const isMember = event.members.includes(ME.id);

  const openWhatsApp = () => window.open(whatsappLink(event), '_blank', 'noopener');

  const handleLeave = () => {
    if (leaveWhatsApp) openWhatsApp();
    onLeave(event);
  };

  return (
    <Modal title={event.title} onClose={onClose}>
      <div className="detail-badges">
        <TypeBadge event={event} />
        <StatusPill status={event.status} />
        {event.module && <span className="chip chip-shared">{event.module}</span>}
        {event.degree && <span className="chip">{event.degree}</span>}
      </div>

      <p className="detail-date">📅 {formatDate(event.date)}</p>
      {event.description && <p className="detail-desc">{event.description}</p>}

      <h3 className="section-label">
        Members ({event.members.length}/{event.maxMembers})
      </h3>
      <ul className="member-list">
        {event.members.map((id) => {
          const s = getStudent(id);
          return (
            <li key={id}>
              <Avatar name={s.name} size="sm" />
              <span className="member-name">{id === ME.id ? 'You' : s.name}</span>
              <PersonalityBadge type={s.personality} />
              {id === event.host && <span className="chip">host</span>}
            </li>
          );
        })}
      </ul>

      {isMember && event.status !== 'ended' && (
        <button className="btn btn-whatsapp" onClick={openWhatsApp}>
          <WhatsAppIcon /> Open in WhatsApp
        </button>
      )}

      {isMember && event.status === 'ended' && (
        <div className="leave-panel">
          <p className="muted">This event has ended.</p>
          <label className="leave-check">
            <input
              type="checkbox"
              checked={leaveWhatsApp}
              onChange={(e) => setLeaveWhatsApp(e.target.checked)}
            />
            Also leave the WhatsApp group
          </label>
          <button className="btn btn-danger" onClick={handleLeave}>
            Leave Event
          </button>
        </div>
      )}

      {isMember && event.status !== 'ended' && (
        <button className="demo-advance" onClick={() => onAdvance(event)}>
          ⚙ advance status (demo) — {event.status === 'upcoming' ? 'mark active' : 'mark ended'}
        </button>
      )}
    </Modal>
  );
}
