// Live preview of the generated portfolio.
// Props:
//   data        - the portfolio object from the form
//   theme       - 'dark' or 'light', picked by the user
//   openProject - the project currently open in detail view (null = list view)
//   onOpenProject  - called with a project when the user clicks it
//   onCloseProject - called when the user clicks Back in the detail view
//   resumeName  - file name of the uploaded resume (empty if none uploaded)

// Small helper: show a placeholder when a text field is still empty,
// so the preview never looks broken while the user is typing.
function show(value, placeholder) {
  if (value && value.trim() !== '') {
    return value
  }
  return placeholder
}

// Split a comma-separated tech string into a clean list of tags.
function techList(tech) {
  if (!tech) {
    return []
  }
  const parts = tech.split(',')
  const clean = []
  for (let i = 0; i < parts.length; i++) {
    const tag = parts[i].trim()
    if (tag !== '') {
      clean.push(tag)
    }
  }
  return clean
}

export default function Preview({ data, theme, openProject, onOpenProject, onCloseProject, resumeName }) {
  // All links: the new links list, plus old GitHub/LinkedIn fields if an
  // older saved portfolio has them and they are not already in the list.
  const links = [...(data.links || [])]
  const seenUrls = links.map((link) => link.url)
  if (data.linkedin && !seenUrls.includes(data.linkedin)) {
    links.push({ platform: 'LinkedIn', url: data.linkedin })
  }
  if (data.github && !seenUrls.includes(data.github)) {
    links.push({ platform: 'GitHub', url: data.github })
  }
  // Group skills by their category so the preview shows tidy groups.
  const groupedSkills = {}
  for (let i = 0; i < data.skills.length; i++) {
    const skill = data.skills[i]
    if (!skill.name) {
      continue
    }
    if (!groupedSkills[skill.category]) {
      groupedSkills[skill.category] = []
    }
    groupedSkills[skill.category].push(skill.name)
  }
  const categories = Object.keys(groupedSkills)

  // ----- Project detail view -----
  // When a project is clicked, show only that project with full details.
  if (openProject) {
    return (
      <div className={'portfolio preview-' + theme}>
        <button className="btn" onClick={onCloseProject}>
          &larr; Back to portfolio
        </button>
        <h1>{openProject.title}</h1>
        <p>{openProject.description}</p>

        <h3>Tech used</h3>
        <div className="tags">
          {techList(openProject.tech).map((tag) => (
            <span className="tag" key={tag}>{tag}</span>
          ))}
        </div>

        <div className="detail-links">
          {openProject.github && (
            <a href={openProject.github} target="_blank" rel="noreferrer">View on GitHub</a>
          )}
          {openProject.live && (
            <a href={openProject.live} target="_blank" rel="noreferrer">Live demo</a>
          )}
        </div>
      </div>
    )
  }

  // ----- Full portfolio view -----
  return (
    <div className={'portfolio preview-' + theme}>
      {/* Hero — banner image behind, big photo on top */}
      <header className="hero">
        {data.banner && (
          <div className="hero-banner" style={{ backgroundImage: 'url(' + data.banner + ')' }} />
        )}
        {data.photo && <img className={data.banner ? 'photo photo-on-banner' : 'photo'} src={data.photo} alt={data.name} />}
        <h1>{show(data.name, 'Your Name')}</h1>
        <p className="hero-title">{show(data.title, 'Your Title')}</p>
        <p className="hero-location">{show(data.location, 'Your Location')}</p>
        {links.length > 0 && (
          <div className="hero-links">
            {links.map((link, index) => (
              <a className="link-chip" key={index} href={link.url} target="_blank" rel="noreferrer">
                {link.platform}
              </a>
            ))}
          </div>
        )}
      </header>

      {/* About */}
      <section>
        <h2>About Me</h2>
        <p>{show(data.about, 'Write a short paragraph about yourself in the form.')}</p>
      </section>

      {/* Skills */}
      <section>
        <h2>Skills</h2>
        {categories.length === 0 && <p className="muted">Add skills in the form to see them here.</p>}
        {categories.map((cat) => (
          <div key={cat}>
            <h3>{cat}</h3>
            <div className="tags">
              {groupedSkills[cat].map((name) => (
                <span className="tag" key={name}>{name}</span>
              ))}
            </div>
          </div>
        ))}
      </section>

      {/* Projects - click one to open its detail view */}
      <section>
        <h2>Projects</h2>
        {data.projects.length === 0 && <p className="muted">Add a project in the form to see it here.</p>}
        <div className="project-grid">
          {data.projects.map((project, index) => (
            <button className="project-card" key={index} onClick={() => onOpenProject(project)}>
              <h3>{show(project.title, 'Untitled Project')}</h3>
              <p>{project.description}</p>
              <div className="tags">
                {techList(project.tech).map((tag) => (
                  <span className="tag" key={tag}>{tag}</span>
                ))}
              </div>
              <span className="card-hint">Click for details &rarr;</span>
            </button>
          ))}
        </div>
      </section>

      {/* Experience */}
      <section>
        <h2>Experience</h2>
        {data.experience.length === 0 && <p className="muted">No experience added yet.</p>}
        {data.experience.map((job, index) => (
          <div className="entry" key={index}>
            <h3>{job.role} <span className="muted">at {job.company}</span></h3>
            <p className="muted">{job.dates}</p>
            <p>{job.description}</p>
          </div>
        ))}
      </section>

      {/* Education */}
      <section>
        <h2>Education</h2>
        {data.education.length === 0 && <p className="muted">No education added yet.</p>}
        {data.education.map((edu, index) => (
          <div className="entry" key={index}>
            <h3>{edu.degree}</h3>
            <p className="muted">{edu.school} &middot; {edu.year}</p>
          </div>
        ))}
      </section>

      {/* Certifications */}
      <section>
        <h2>Certifications</h2>
        {data.certificates.length === 0 && <p className="muted">No certificates added yet.</p>}
        <ul>
          {data.certificates.map((cert, index) => (
            <li key={index}>
              {cert.name} — {cert.issuer} ({cert.year})
            </li>
          ))}
        </ul>
      </section>

      {/* Blog / Notes */}
      <section>
        <h2>Blog / Notes</h2>
        {data.notes.length === 0 && <p className="muted">No notes added yet.</p>}
        {data.notes.map((note, index) => (
          <article className="entry" key={index}>
            <h3>{note.title}</h3>
            <p>{note.text}</p>
          </article>
        ))}
      </section>

      {/* Contact */}
      <section>
        <h2>Contact</h2>
        {data.email && (
          <p>
            <a href={'mailto:' + data.email}>{data.email}</a>
          </p>
        )}
        {links.length > 0 && (
          <div className="link-chips">
            {links.map((link, index) => (
              <a className="link-chip" key={index} href={link.url} target="_blank" rel="noreferrer">
                {link.platform}
              </a>
            ))}
          </div>
        )}
        {!data.email && links.length === 0 && (
          <p className="muted">Add your email and links in the form.</p>
        )}
        {resumeName && <p className="muted">Resume uploaded: {resumeName}</p>}
      </section>
    </div>
  )
}
