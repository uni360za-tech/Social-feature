import React, { useMemo, useState } from 'react';
import { ME, STUDENTS, FACULTIES } from '../data.js';
import { connectionStatus, sharedModules } from '../state.js';
import { Avatar, PersonalityBadge, ModuleChips, EmptyState, yearLabel } from '../ui.jsx';
import { SearchIcon, CheckIcon } from '../icons.jsx';

const ALL_MODULES = [...new Set(STUDENTS.flatMap((s) => s.modules))].sort();
const ALL_TYPES = [...new Set(STUDENTS.map((s) => s.personality))].sort();

export default function Discover({ state, onConnect, onGoToRequests }) {
  const [query, setQuery] = useState('');
  const [faculty, setFaculty] = useState('');
  const [year, setYear] = useState('');
  const [module, setModule] = useState('');
  const [personality, setPersonality] = useState('');

  const visible = useMemo(
    () =>
      STUDENTS.filter(
        (s) => s.visibility === 'everyone' || (s.visibility === 'faculty' && s.faculty === ME.faculty)
      ),
    []
  );

  const results = visible.filter(
    (s) =>
      (!query || s.name.toLowerCase().includes(query.toLowerCase())) &&
      (!faculty || s.faculty === faculty) &&
      (!year || s.year === Number(year)) &&
      (!module || s.modules.includes(module)) &&
      (!personality || s.personality === personality)
  );

  const hasFilters = query || faculty || year || module || personality;

  return (
    <section>
      <header className="view-head">
        <h1>Discover</h1>
        <p className="view-sub">Find students who study the way you do.</p>
      </header>

      <div className="filter-bar">
        <div className="search-wrap">
          <SearchIcon size={16} />
          <input
            type="search"
            placeholder="Search by name…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label="Search students by name"
          />
        </div>
        <select value={faculty} onChange={(e) => setFaculty(e.target.value)} aria-label="Filter by faculty">
          <option value="">Faculty</option>
          {FACULTIES.map((f) => (
            <option key={f}>{f}</option>
          ))}
        </select>
        <select value={year} onChange={(e) => setYear(e.target.value)} aria-label="Filter by year">
          <option value="">Year</option>
          {[1, 2, 3, 4].map((y) => (
            <option key={y} value={y}>
              {yearLabel(y)}
            </option>
          ))}
        </select>
        <select value={module} onChange={(e) => setModule(e.target.value)} aria-label="Filter by module">
          <option value="">Module</option>
          {ALL_MODULES.map((m) => (
            <option key={m}>{m}</option>
          ))}
        </select>
        <select
          value={personality}
          onChange={(e) => setPersonality(e.target.value)}
          aria-label="Filter by personality type"
        >
          <option value="">Personality</option>
          {ALL_TYPES.map((t) => (
            <option key={t}>{t}</option>
          ))}
        </select>
        {hasFilters && (
          <button
            className="btn btn-ghost btn-sm"
            onClick={() => {
              setQuery('');
              setFaculty('');
              setYear('');
              setModule('');
              setPersonality('');
            }}
          >
            Clear
          </button>
        )}
      </div>

      {results.length === 0 ? (
        <EmptyState
          emoji="🔍"
          title="No students match"
          body="Try loosening a filter — or check back as more students join uni360."
        />
      ) : (
        <div className="card-grid">
          {results.map((s) => (
            <StudentCard key={s.id} student={s} state={state} onConnect={onConnect} onGoToRequests={onGoToRequests} />
          ))}
        </div>
      )}
    </section>
  );
}

function StudentCard({ student, state, onConnect, onGoToRequests }) {
  const status = connectionStatus(state, student.id);
  const shared = sharedModules(student);

  return (
    <article className="card student-card">
      <div className="student-card-top">
        <Avatar name={student.name} />
        <div className="student-id">
          <h3>{student.name}</h3>
          <p className="muted">
            {student.faculty} · {yearLabel(student.year)}
          </p>
        </div>
        <PersonalityBadge type={student.personality} />
      </div>

      <ModuleChips modules={student.modules} />
      {shared.length > 0 && (
        <p className="shared-note">
          {shared.length} shared module{shared.length > 1 ? 's' : ''} with you
        </p>
      )}

      <div className="card-actions">
        {status === 'accepted' && (
          <button className="btn btn-muted" disabled>
            <CheckIcon size={16} /> Connected
          </button>
        )}
        {status === 'outgoing' && (
          <button className="btn btn-pending" disabled>
            Pending…
          </button>
        )}
        {status === 'incoming' && (
          <button className="btn btn-amber" onClick={onGoToRequests}>
            Wants to connect — respond
          </button>
        )}
        {!status && (
          <button className="btn btn-primary" onClick={() => onConnect(student)}>
            Connect
          </button>
        )}
      </div>
    </article>
  );
}
