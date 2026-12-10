// The multi-step form.
// Each step is a small component. App.jsx passes down:
//   data     - the whole portfolio object
//   update   - update(field, value) for simple text fields
//   addItem  - addItem(listName, blankItem) to add a row to a list
//   removeItem - removeItem(listName, index) to delete a row
//   updateItem - updateItem(listName, index, field, value) to edit one row

import { skillCategories, linkPlatforms } from '../data.js'

// One labelled text input, reused by every step.
function Field({ label, value, onChange, type }) {
  return (
    <label className="field">
      <span>{label}</span>
      <input type={type || 'text'} value={value} onChange={onChange} />
    </label>
  )
}

// One labelled textarea, for longer text like About and descriptions.
function Area({ label, value, onChange, rows }) {
  return (
    <label className="field">
      <span>{label}</span>
      <textarea value={value} onChange={onChange} rows={rows || 4} />
    </label>
  )
}

// ---------- Step 1: Personal info ----------
export function PersonalStep({ data, update, addItem, removeItem, updateItem, onImage }) {
  // Links list — old saved data may not have it yet, so fall back to [].
  const links = data.links || []
  return (
    <div className="step">
      <h2>Personal Info</h2>

      <Field label="Full name" value={data.name} onChange={(e) => update('name', e.target.value)} />
      <Field label="Your field and title — anything works (e.g. Web Developer, Teacher, Doctor, Chef, Designer)" value={data.title} onChange={(e) => update('title', e.target.value)} />
      <Area label="About me" value={data.about} onChange={(e) => update('about', e.target.value)} />
      <Field label="Email" type="email" value={data.email} onChange={(e) => update('email', e.target.value)} />
      <Field label="Location" value={data.location} onChange={(e) => update('location', e.target.value)} />

      {/* Profile photo — upload a file, or paste a photo link below */}
      <label className="field">
        <span>Profile photo — upload from your computer</span>
        <input
          type="file"
          accept="image/*"
          onChange={(e) => onImage('photo', e.target.files[0])}
        />
      </label>
      {data.photo && <p className="hint">Photo added — it shows big in the preview hero.</p>}
      <Field label="Or paste a photo link (for example your GitHub profile picture)" value={data.photo} onChange={(e) => update('photo', e.target.value)} />

      {/* Banner / cover image — shows behind your photo in the hero */}
      <label className="field">
        <span>Banner image (optional) — upload a wide picture for the top of your portfolio</span>
        <input
          type="file"
          accept="image/*"
          onChange={(e) => onImage('banner', e.target.files[0])}
        />
      </label>
      {data.banner && <p className="hint">Banner added — it shows behind your photo in the preview.</p>}
      <Field label="Or paste a banner image link" value={data.banner} onChange={(e) => update('banner', e.target.value)} />

      {/* Links — any platform, for any field. Add as many as you need. */}
      <h3>Your links</h3>
      <p className="hint">Add every place people can find you — LinkedIn, GitHub, Instagram, Snapchat, X, Facebook, YouTube, TikTok, your website, anything. Pick a platform and paste the link.</p>
      {links.map((link, index) => (
        <div className="card-row" key={index}>
          <select value={link.platform} onChange={(e) => updateItem('links', index, 'platform', e.target.value)}>
            {linkPlatforms.map((name) => (
              <option key={name} value={name}>{name}</option>
            ))}
          </select>
          <input
            value={link.url}
            placeholder="Paste the link, e.g. https://instagram.com/yourname"
            onChange={(e) => updateItem('links', index, 'url', e.target.value)}
          />
          <button className="btn danger" onClick={() => removeItem('links', index)}>
            Remove
          </button>
        </div>
      ))}
      <button className="btn" onClick={() => addItem('links', { platform: 'LinkedIn', url: '' })}>
        + Add Link
      </button>
    </div>
  )
}

// ---------- Step 2: Skills ----------
export function SkillsStep({ data, addItem, removeItem, updateItem }) {
  return (
    <div className="step">
      <h2>Skills</h2>
      <p className="hint">Whatever your field is, add your own skills one by one. The categories are only suggestions — type your own if yours is not there.</p>

      {data.skills.map((skill, index) => (
        <div className="card-row" key={index}>
          <input
            value={skill.name}
            placeholder="Skill, e.g. React.js"
            onChange={(e) => updateItem('skills', index, 'name', e.target.value)}
          />
          {/* Type a category or pick a suggestion — any field works. */}
          <input
            list="skill-categories"
            value={skill.category}
            placeholder="Category, e.g. Frontend"
            onChange={(e) => updateItem('skills', index, 'category', e.target.value)}
          />
          <datalist id="skill-categories">
            {skillCategories.map((cat) => (
              <option key={cat} value={cat} />
            ))}
          </datalist>
          <button className="btn danger" onClick={() => removeItem('skills', index)}>
            Remove
          </button>
        </div>
      ))}

      <button className="btn" onClick={() => addItem('skills', { name: '', category: 'Frontend' })}>
        + Add Skill
      </button>
    </div>
  )
}

// ---------- Step 3: Projects ----------
export function ProjectsStep({ data, addItem, removeItem, updateItem }) {
  return (
    <div className="step">
      <h2>Projects</h2>
      <p className="hint">Add the projects you are most proud of.</p>

      {data.projects.map((project, index) => (
        <div className="card-block" key={index}>
          <Field label="Project title" value={project.title} onChange={(e) => updateItem('projects', index, 'title', e.target.value)} />
          <Area label="Description" value={project.description} onChange={(e) => updateItem('projects', index, 'description', e.target.value)} />
          <Field label="Tech stack (comma separated)" value={project.tech} onChange={(e) => updateItem('projects', index, 'tech', e.target.value)} />
          <Field label="GitHub link" value={project.github} onChange={(e) => updateItem('projects', index, 'github', e.target.value)} />
          <Field label="Live demo link (optional)" value={project.live} onChange={(e) => updateItem('projects', index, 'live', e.target.value)} />
          <button className="btn danger" onClick={() => removeItem('projects', index)}>
            Remove Project
          </button>
        </div>
      ))}

      <button
        className="btn"
        onClick={() => addItem('projects', { title: '', description: '', tech: '', github: '', live: '' })}
      >
        + Add Project
      </button>
    </div>
  )
}

// ---------- Step 4: Experience ----------
export function ExperienceStep({ data, addItem, removeItem, updateItem }) {
  return (
    <div className="step">
      <h2>Experience</h2>
      <p className="hint">Jobs, internships and training programmes.</p>

      {data.experience.map((job, index) => (
        <div className="card-block" key={index}>
          <Field label="Role" value={job.role} onChange={(e) => updateItem('experience', index, 'role', e.target.value)} />
          <Field label="Company" value={job.company} onChange={(e) => updateItem('experience', index, 'company', e.target.value)} />
          <Field label="Dates (e.g. Sep 2025 - Feb 2026)" value={job.dates} onChange={(e) => updateItem('experience', index, 'dates', e.target.value)} />
          <Area label="What did you do there?" value={job.description} onChange={(e) => updateItem('experience', index, 'description', e.target.value)} />
          <button className="btn danger" onClick={() => removeItem('experience', index)}>
            Remove
          </button>
        </div>
      ))}

      <button
        className="btn"
        onClick={() => addItem('experience', { role: '', company: '', dates: '', description: '' })}
      >
        + Add Experience
      </button>
    </div>
  )
}

// ---------- Step 5: Education ----------
export function EducationStep({ data, addItem, removeItem, updateItem }) {
  return (
    <div className="step">
      <h2>Education</h2>

      {data.education.map((edu, index) => (
        <div className="card-block" key={index}>
          <Field label="Degree" value={edu.degree} onChange={(e) => updateItem('education', index, 'degree', e.target.value)} />
          <Field label="School / University" value={edu.school} onChange={(e) => updateItem('education', index, 'school', e.target.value)} />
          <Field label="Years (e.g. 2022 - 2026)" value={edu.year} onChange={(e) => updateItem('education', index, 'year', e.target.value)} />
          <button className="btn danger" onClick={() => removeItem('education', index)}>
            Remove
          </button>
        </div>
      ))}

      <button
        className="btn"
        onClick={() => addItem('education', { degree: '', school: '', year: '' })}
      >
        + Add Education
      </button>
    </div>
  )
}

// ---------- Step 6: Certifications ----------
export function CertificationsStep({ data, addItem, removeItem, updateItem }) {
  return (
    <div className="step">
      <h2>Certifications</h2>

      {data.certificates.map((cert, index) => (
        <div className="card-block" key={index}>
          <Field label="Certificate name" value={cert.name} onChange={(e) => updateItem('certificates', index, 'name', e.target.value)} />
          <Field label="Issued by" value={cert.issuer} onChange={(e) => updateItem('certificates', index, 'issuer', e.target.value)} />
          <Field label="Year" value={cert.year} onChange={(e) => updateItem('certificates', index, 'year', e.target.value)} />
          <button className="btn danger" onClick={() => removeItem('certificates', index)}>
            Remove
          </button>
        </div>
      ))}

      <button
        className="btn"
        onClick={() => addItem('certificates', { name: '', issuer: '', year: '' })}
      >
        + Add Certificate
      </button>
    </div>
  )
}

// ---------- Step 7: Blog / Notes ----------
export function NotesStep({ data, addItem, removeItem, updateItem }) {
  return (
    <div className="step">
      <h2>Blog / Notes</h2>
      <p className="hint">Short posts or notes — things you learned, or what you are working on.</p>

      {data.notes.map((note, index) => (
        <div className="card-block" key={index}>
          <Field label="Note title" value={note.title} onChange={(e) => updateItem('notes', index, 'title', e.target.value)} />
          <Area label="Text" value={note.text} onChange={(e) => updateItem('notes', index, 'text', e.target.value)} />
          <button className="btn danger" onClick={() => removeItem('notes', index)}>
            Remove
          </button>
        </div>
      ))}

      <button className="btn" onClick={() => addItem('notes', { title: '', text: '' })}>
        + Add Note
      </button>
    </div>
  )
}
