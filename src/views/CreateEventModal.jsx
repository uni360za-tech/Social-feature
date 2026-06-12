import React, { useState } from 'react';
import { ME } from '../data.js';
import { Modal, Avatar } from '../ui.jsx';

const defaultDate = () => {
  const d = new Date();
  d.setDate(d.getDate() + 3);
  d.setHours(15, 0, 0, 0);
  // datetime-local needs local time without timezone suffix
  const pad = (n) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
};

export default function CreateEventModal({ partner, onCreate, onClose }) {
  const [title, setTitle] = useState('');
  const [type, setType] = useState('study');
  const [module, setModule] = useState('');
  const [isProject, setIsProject] = useState(false);
  const [degree, setDegree] = useState('');
  const [description, setDescription] = useState('');
  const [date, setDate] = useState(defaultDate());
  const [maxMembers, setMaxMembers] = useState(6);
  const [error, setError] = useState('');

  const moduleOptions = [...new Set([...ME.modules, ...partner.modules])].sort();

  const submit = (e) => {
    e.preventDefault();
    if (!title.trim()) return setError('Give your event a title.');
    if (type === 'study' && !module) return setError('Pick a module for the study group.');
    if (!date) return setError('Pick a date.');
    onCreate({
      title: title.trim(),
      type,
      module: type === 'study' ? module : undefined,
      isProject: type === 'study' && isProject,
      degree: type === 'study' && isProject && degree.trim() ? degree.trim() : undefined,
      description: description.trim(),
      date: new Date(date).toISOString(),
      maxMembers: Math.min(20, Math.max(2, Number(maxMembers) || 2)),
      members: [ME.id, partner.id],
      host: ME.id,
      status: 'upcoming',
    });
  };

  return (
    <Modal title="Create Event" onClose={onClose}>
      <div className="create-with">
        <Avatar name={partner.name} size="sm" />
        <span>
          Planning with <strong>{partner.name}</strong>
        </span>
      </div>

      <form className="event-form" onSubmit={submit}>
        <label className="field">
          <span>Title</span>
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder={type === 'study' ? 'e.g. MAT201 exam prep' : 'e.g. Five-a-side at the astro'}
            autoFocus
          />
        </label>

        <div className="field">
          <span>Type</span>
          <div className="segmented">
            <button
              type="button"
              className={type === 'study' ? 'seg-active' : ''}
              onClick={() => setType('study')}
            >
              📚 Study Group
            </button>
            <button
              type="button"
              className={type === 'recreation' ? 'seg-active' : ''}
              onClick={() => setType('recreation')}
            >
              🏐 Recreation
            </button>
          </div>
        </div>

        {type === 'study' && (
          <>
            <label className="field">
              <span>Module</span>
              <select value={module} onChange={(e) => setModule(e.target.value)}>
                <option value="">Choose a module…</option>
                {moduleOptions.map((m) => (
                  <option key={m}>{m}</option>
                ))}
              </select>
            </label>

            <label className="project-check">
              <input type="checkbox" checked={isProject} onChange={(e) => setIsProject(e.target.checked)} />
              <span>
                <strong>Project Team</strong> — this is a graded project, not a study session. It will be
                listed in Find a Team.
              </span>
            </label>

            {isProject && (
              <label className="field">
                <span>Degree tag</span>
                <input
                  value={degree}
                  onChange={(e) => setDegree(e.target.value)}
                  placeholder="e.g. BEng Mechatronics"
                />
              </label>
            )}
          </>
        )}

        <label className="field">
          <span>Description</span>
          <textarea
            rows="2"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="What's the plan?"
          />
        </label>

        <div className="field-row">
          <label className="field">
            <span>Date &amp; time</span>
            <input type="datetime-local" value={date} onChange={(e) => setDate(e.target.value)} />
          </label>
          <label className="field field-narrow">
            <span>Max members</span>
            <input
              type="number"
              min="2"
              max="20"
              value={maxMembers}
              onChange={(e) => setMaxMembers(e.target.value)}
            />
          </label>
        </div>

        {error && <p className="form-error">{error}</p>}

        <div className="form-actions">
          <button type="button" className="btn btn-ghost" onClick={onClose}>
            Cancel
          </button>
          <button type="submit" className="btn btn-primary">
            Create Event
          </button>
        </div>
      </form>
    </Modal>
  );
}
