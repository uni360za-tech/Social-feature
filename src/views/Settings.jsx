import React from 'react';
import { ME } from '../data.js';
import { SlideOver, Avatar, PersonalityBadge, ModuleChips, yearLabel } from '../ui.jsx';

const OPTIONS = [
  {
    value: 'everyone',
    emoji: '🌍',
    label: 'Everyone',
    desc: 'Any student on uni360 can find you in Discover.',
  },
  {
    value: 'faculty',
    emoji: '🏛️',
    label: 'Faculty only',
    desc: `Only ${ME.faculty} students can find you.`,
  },
  {
    value: 'hidden',
    emoji: '🕶️',
    label: 'Hidden',
    desc: "You won't appear in search — but you can still send requests.",
  },
];

export default function Settings({ visibility, onSetVisibility, onClose }) {
  return (
    <SlideOver title="Settings" onClose={onClose}>
      <div className="card profile-card">
        <Avatar name="Your Profile" />
        <div>
          <h3>
            Your profile <PersonalityBadge type={ME.personality} />
          </h3>
          <p className="muted">
            {ME.faculty} · {yearLabel(ME.year)}
          </p>
          <ModuleChips modules={ME.modules} highlightShared={false} />
        </div>
      </div>

      <h3 className="section-label">Who can find me</h3>
      <div className="visibility-options" role="radiogroup" aria-label="Profile visibility">
        {OPTIONS.map((opt) => (
          <label key={opt.value} className={`visibility-option ${visibility === opt.value ? 'vis-active' : ''}`}>
            <input
              type="radio"
              name="visibility"
              value={opt.value}
              checked={visibility === opt.value}
              onChange={() => onSetVisibility(opt.value)}
            />
            <span className="vis-emoji">{opt.emoji}</span>
            <span className="vis-text">
              <strong>{opt.label}</strong>
              <small>{opt.desc}</small>
            </span>
          </label>
        ))}
      </div>

      {visibility === 'hidden' && (
        <p className="hidden-note">You're invisible in Discover right now. Existing connections are unaffected.</p>
      )}

      <p className="settings-foot muted">Changes apply instantly. uni360 never hosts chat — conversations stay on WhatsApp.</p>
    </SlideOver>
  );
}
