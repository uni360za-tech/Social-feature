import React, { useEffect } from 'react';
import { ME } from './data.js';
import { matchScore } from './state.js';
import { XIcon } from './icons.jsx';

export function Avatar({ name, size = 'md' }) {
  const initials = name
    .split(' ')
    .map((part) => part[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();
  return <div className={`avatar avatar-${size}`}>{initials}</div>;
}

export function PersonalityBadge({ type }) {
  const score = matchScore(type);
  const goodMatch = type !== ME.personality && score >= 3;
  return (
    <span
      className="personality-badge"
      title={goodMatch ? `${score}/4 letters in common with your ${ME.personality} — likely a good fit` : undefined}
    >
      {type}
      {goodMatch && <span className="match-dot" aria-label="good personality match" />}
    </span>
  );
}

export function ModuleChips({ modules, highlightShared = true }) {
  return (
    <div className="module-chips">
      {modules.map((m) => (
        <span key={m} className={`chip ${highlightShared && ME.modules.includes(m) ? 'chip-shared' : ''}`}>
          {m}
        </span>
      ))}
    </div>
  );
}

export function StatusPill({ status }) {
  const labels = { upcoming: 'Upcoming', active: 'Active now', ended: 'Ended' };
  return <span className={`status-pill status-${status}`}>{labels[status]}</span>;
}

export function TypeBadge({ event }) {
  return (
    <span className={`type-badge type-${event.type}`}>
      {event.type === 'study' ? (event.isProject ? 'Project Team' : 'Study Group') : 'Recreation'}
    </span>
  );
}

export function Modal({ title, onClose, children, footer }) {
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  return (
    <div className="overlay" onClick={onClose}>
      <div className="modal" role="dialog" aria-modal="true" onClick={(e) => e.stopPropagation()}>
        <div className="modal-head">
          <h2 className="modal-title">{title}</h2>
          <button className="icon-btn" onClick={onClose} aria-label="Close">
            <XIcon />
          </button>
        </div>
        <div className="modal-body">{children}</div>
        {footer && <div className="modal-foot">{footer}</div>}
      </div>
    </div>
  );
}

export function SlideOver({ title, onClose, children }) {
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  return (
    <div className="overlay overlay-right" onClick={onClose}>
      <div className="slideover" role="dialog" aria-modal="true" onClick={(e) => e.stopPropagation()}>
        <div className="modal-head">
          <h2 className="modal-title">{title}</h2>
          <button className="icon-btn" onClick={onClose} aria-label="Close settings">
            <XIcon />
          </button>
        </div>
        <div className="slideover-body">{children}</div>
      </div>
    </div>
  );
}

export function Toasts({ toasts }) {
  return (
    <div className="toast-stack" aria-live="polite">
      {toasts.map((t) => (
        <div key={t.id} className="toast">
          {t.message}
        </div>
      ))}
    </div>
  );
}

export function EmptyState({ emoji, title, body }) {
  return (
    <div className="empty-state">
      <div className="empty-emoji">{emoji}</div>
      <h3>{title}</h3>
      <p>{body}</p>
    </div>
  );
}

export const yearLabel = (year) => ['1st', '2nd', '3rd', '4th'][year - 1] + ' year';
