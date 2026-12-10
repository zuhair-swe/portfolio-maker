// Build the exported portfolio as ONE standalone HTML file.
// Everything is plain string building: small functions, one per section,
// joined together at the end. No libraries needed.

// Escape user text so it cannot break the HTML.
function escapeHtml(text) {
  if (!text) {
    return ''
  }
  let safe = text
  safe = safe.replace(/&/g, '&amp;')
  safe = safe.replace(/</g, '&lt;')
  safe = safe.replace(/>/g, '&gt;')
  safe = safe.replace(/"/g, '&quot;')
  return safe
}

// Split a comma-separated tech string into a clean list.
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

// Skills section: group skills by category, then list them as tags.
function buildSkills(skills) {
  if (skills.length === 0) {
    return ''
  }
  const grouped = {}
  for (let i = 0; i < skills.length; i++) {
    const skill = skills[i]
    if (!skill.name) {
      continue
    }
    if (!grouped[skill.category]) {
      grouped[skill.category] = []
    }
    grouped[skill.category].push(skill.name)
  }

  let html = '<section><h2>Skills</h2>'
  const categories = Object.keys(grouped)
  for (let i = 0; i < categories.length; i++) {
    const cat = categories[i]
    html += '<h3>' + escapeHtml(cat) + '</h3><div class="tags">'
    const names = grouped[cat]
    for (let j = 0; j < names.length; j++) {
      html += '<span class="tag">' + escapeHtml(names[j]) + '</span>'
    }
    html += '</div>'
  }
  html += '</section>'
  return html
}

// Projects section: one card per project.
function buildProjects(projects) {
  if (projects.length === 0) {
    return ''
  }
  let html = '<section><h2>Projects</h2>'
  for (let i = 0; i < projects.length; i++) {
    const p = projects[i]
    html += '<div class="card"><h3>' + escapeHtml(p.title) + '</h3>'
    html += '<p>' + escapeHtml(p.description) + '</p>'
    const tags = techList(p.tech)
    if (tags.length > 0) {
      html += '<div class="tags">'
      for (let j = 0; j < tags.length; j++) {
        html += '<span class="tag">' + escapeHtml(tags[j]) + '</span>'
      }
      html += '</div>'
    }
    if (p.github) {
      html += '<p><a href="' + escapeHtml(p.github) + '">GitHub</a></p>'
    }
    if (p.live) {
      html += '<p><a href="' + escapeHtml(p.live) + '">Live demo</a></p>'
    }
    html += '</div>'
  }
  html += '</section>'
  return html
}

// Experience section: one block per job.
function buildExperience(jobs) {
  if (jobs.length === 0) {
    return ''
  }
  let html = '<section><h2>Experience</h2>'
  for (let i = 0; i < jobs.length; i++) {
    const job = jobs[i]
    html += '<div class="entry"><h3>' + escapeHtml(job.role) + ' at ' + escapeHtml(job.company) + '</h3>'
    html += '<p class="muted">' + escapeHtml(job.dates) + '</p>'
    html += '<p>' + escapeHtml(job.description) + '</p></div>'
  }
  html += '</section>'
  return html
}

// Education section.
function buildEducation(list) {
  if (list.length === 0) {
    return ''
  }
  let html = '<section><h2>Education</h2>'
  for (let i = 0; i < list.length; i++) {
    const edu = list[i]
    html += '<div class="entry"><h3>' + escapeHtml(edu.degree) + '</h3>'
    html += '<p class="muted">' + escapeHtml(edu.school) + ' &middot; ' + escapeHtml(edu.year) + '</p></div>'
  }
  html += '</section>'
  return html
}

// Certifications section.
function buildCertificates(list) {
  if (list.length === 0) {
    return ''
  }
  let html = '<section><h2>Certifications</h2><ul>'
  for (let i = 0; i < list.length; i++) {
    const cert = list[i]
    html += '<li>' + escapeHtml(cert.name) + ' — ' + escapeHtml(cert.issuer) + ' (' + escapeHtml(cert.year) + ')</li>'
  }
  html += '</ul></section>'
  return html
}

// Blog / Notes section.
function buildNotes(list) {
  if (list.length === 0) {
    return ''
  }
  let html = '<section><h2>Blog / Notes</h2>'
  for (let i = 0; i < list.length; i++) {
    const note = list[i]
    html += '<article class="entry"><h3>' + escapeHtml(note.title) + '</h3>'
    html += '<p>' + escapeHtml(note.text) + '</p></article>'
  }
  html += '</section>'
  return html
}

// Links section: one chip per platform, for any field.
function buildLinks(data) {
  const links = [...(data.links || [])]
  const seenUrls = links.map((link) => link.url)
  if (data.linkedin && !seenUrls.includes(data.linkedin)) {
    links.push({ platform: 'LinkedIn', url: data.linkedin })
  }
  if (data.github && !seenUrls.includes(data.github)) {
    links.push({ platform: 'GitHub', url: data.github })
  }
  return links
}

// Simple inline CSS for the exported file.
// HOW THEMES WORK: every theme is just a set of colours. The theme id
// ('dark', 'light', 'green'...) picks one row from this table, and the CSS
// below uses those colours. The layout is the same for every theme.
const themeColors = {
  dark: { bg: '#0f172a', cardBg: '#1e293b', text: '#e2e8f0', muted: '#94a3b8', accent: '#2dd4bf' },
  light: { bg: '#f8fafc', cardBg: '#ffffff', text: '#1e293b', muted: '#64748b', accent: '#0d9488' },
  green: { bg: '#0b1f14', cardBg: '#14532d', text: '#dcfce7', muted: '#86efac', accent: '#22c55e' },
  purple: { bg: '#17123a', cardBg: '#2e2766', text: '#ede9fe', muted: '#c4b5fd', accent: '#a78bfa' },
  orange: { bg: '#221007', cardBg: '#431407', text: '#ffedd5', muted: '#fdba74', accent: '#fb923c' }
}

function buildCss(theme) {
  const colors = themeColors[theme] || themeColors.dark
  const bg = colors.bg
  const cardBg = colors.cardBg
  const text = colors.text
  const muted = colors.muted
  const accent = colors.accent

  let css = 'body { font-family: Arial, sans-serif; background: ' + bg + '; color: ' + text + '; margin: 0; }'
  css += '.wrap { max-width: 800px; margin: 0 auto; padding: 32px 20px; }'
  css += 'header { text-align: center; padding: 40px 0; }'
  css += '.banner { height: 180px; background-size: cover; background-position: center; border-radius: 12px 12px 0 0; margin: -32px -20px 0; }'
  css += '.photo { width: 160px; height: 160px; border-radius: 50%; object-fit: cover; border: 4px solid ' + accent + '; }'
  css += '.photo-on-banner { margin-top: -80px; position: relative; }'
  css += 'h1 { margin: 16px 0 4px; }'
  css += 'h2 { color: ' + accent + '; border-bottom: 2px solid ' + accent + '; padding-bottom: 6px; }'
  css += 'section { margin-bottom: 40px; }'
  css += 'a { color: ' + accent + '; }'
  css += '.muted { color: ' + muted + '; }'
  css += '.tags { display: flex; flex-wrap: wrap; gap: 8px; margin: 8px 0; }'
  css += '.tag { background: ' + accent + '; color: #ffffff; padding: 4px 12px; border-radius: 20px; font-size: 14px; }'
  css += '.link-chips { display: flex; flex-wrap: wrap; gap: 8px; justify-content: center; margin: 12px 0; }'
  css += '.link-chip { display: inline-block; padding: 6px 14px; border-radius: 20px; border: 1px solid ' + accent + '; color: ' + accent + '; text-decoration: none; font-size: 14px; }'
  css += '.card { background: ' + cardBg + '; border-radius: 12px; padding: 20px; margin-bottom: 16px; }'
  css += '.entry { margin-bottom: 20px; }'
  return css
}

// Main function: take the portfolio data + theme and return a full HTML page.
export function buildPortfolioHtml(data, theme) {
  const name = escapeHtml(data.name) || 'My Portfolio'
  const title = escapeHtml(data.title)
  const about = escapeHtml(data.about)
  const location = escapeHtml(data.location)

  let html = '<!doctype html><html lang="en"><head><meta charset="UTF-8" />'
  html += '<meta name="viewport" content="width=device-width, initial-scale=1.0" />'
  html += '<title>' + name + ' — Portfolio</title>'
  html += '<style>' + buildCss(theme) + '</style></head><body><div class="wrap">'

  // Hero — banner behind, big photo on top, links as chips
  html += '<header>'
  if (data.banner) {
    html += '<div class="banner" style="background-image: url(' + escapeHtml(data.banner) + ')"></div>'
  }
  if (data.photo) {
    const photoClass = data.banner ? 'photo photo-on-banner' : 'photo'
    html += '<img class="' + photoClass + '" src="' + escapeHtml(data.photo) + '" alt="' + name + '" />'
  }
  html += '<h1>' + name + '</h1>'
  if (title) {
    html += '<p>' + title + '</p>'
  }
  if (location) {
    html += '<p class="muted">' + location + '</p>'
  }
  const links = buildLinks(data)
  if (links.length > 0) {
    html += '<div class="link-chips">'
    for (let i = 0; i < links.length; i++) {
      html += '<a class="link-chip" href="' + escapeHtml(links[i].url) + '">' + escapeHtml(links[i].platform) + '</a>'
    }
    html += '</div>'
  }
  html += '</header>'

  // About
  if (about) {
    html += '<section><h2>About Me</h2><p>' + about + '</p></section>'
  }

  // The rest of the sections
  html += buildSkills(data.skills)
  html += buildProjects(data.projects)
  html += buildExperience(data.experience)
  html += buildEducation(data.education)
  html += buildCertificates(data.certificates)
  html += buildNotes(data.notes)

  // Contact — email plus every link the user added
  html += '<section><h2>Contact</h2>'
  if (data.email) {
    html += '<p><a href="mailto:' + escapeHtml(data.email) + '">' + escapeHtml(data.email) + '</a></p>'
  }
  if (links.length > 0) {
    html += '<div class="link-chips" style="justify-content: flex-start;">'
    for (let i = 0; i < links.length; i++) {
      html += '<a class="link-chip" href="' + escapeHtml(links[i].url) + '">' + escapeHtml(links[i].platform) + '</a>'
    }
    html += '</div>'
  }
  html += '</section>'

  html += '<p class="muted">Made with Portfolio Maker</p>'
  html += '</div></body></html>'
  return html
}
