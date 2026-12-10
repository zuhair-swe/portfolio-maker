// Portfolio Maker - main app.
// The whole portfolio is one object in state (see data.js).
// It is saved to localStorage with "Save" and loaded back on start.

import { useState, useEffect } from 'react'
import { emptyData, sampleData, steps, themes } from './data.js'
import {
  PersonalStep,
  SkillsStep,
  ProjectsStep,
  ExperienceStep,
  EducationStep,
  CertificationsStep,
  NotesStep
} from './components/FormSteps.jsx'
import Preview from './components/Preview.jsx'
import { buildPortfolioHtml } from './components/ExportHtml.js'

const STORAGE_KEY = 'portfolio-maker-data'
const VISITS_KEY = 'portfolio-maker-visits'

// Load saved data from localStorage. Returns empty data if nothing is saved.
function loadSavedData() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (saved) {
      return JSON.parse(saved)
    }
  } catch (e) {
    // Saved data was broken - start fresh instead of crashing.
  }
  return emptyData
}

export default function App() {
  // The portfolio data, loaded from localStorage on first render.
  const [data, setData] = useState(loadSavedData)
  // Which form step is showing (0 = Personal Info).
  const [step, setStep] = useState(0)
  // 'dark' = Navy/Teal, 'light' = Light theme.
  const [theme, setTheme] = useState('dark')
  // The project open in detail view, or null for the normal preview.
  const [openProject, setOpenProject] = useState(null)
  // The uploaded resume file (kept in memory only, not in localStorage).
  const [resumeFile, setResumeFile] = useState(null)
  // Small message shown after Save / Download ("Saved!", etc).
  const [message, setMessage] = useState('')
  // How many times this app has been opened (visitor counter).
  const [visits, setVisits] = useState(0)

  // On first load: count this visit and read the stored count.
  useEffect(() => {
    const stored = localStorage.getItem(VISITS_KEY)
    const count = stored ? parseInt(stored, 10) : 0
    const next = count + 1
    localStorage.setItem(VISITS_KEY, String(next))
    setVisits(next)
  }, [])

  // ----- Simple field update -----
  // update('name', 'Ali') changes one text field.
  function update(field, value) {
    setData({ ...data, [field]: value })
  }

  // ----- List helpers -----
  // Add a blank row to a list, e.g. addItem('skills', { name: '', category: 'Frontend' })
  function addItem(listName, blankItem) {
    const list = [...data[listName], blankItem]
    setData({ ...data, [listName]: list })
  }

  // Remove one row from a list by its position.
  function removeItem(listName, index) {
    const list = data[listName].filter((item, i) => i !== index)
    setData({ ...data, [listName]: list })
  }

  // Change one field of one row, e.g. the title of project number 1.
  function updateItem(listName, index, field, value) {
    const list = data[listName].map((item, i) => {
      if (i === index) {
        return { ...item, [field]: value }
      }
      return item
    })
    setData({ ...data, [listName]: list })
  }

  // ----- Step navigation -----
  function nextStep() {
    if (step < steps.length - 1) {
      setStep(step + 1)
    }
  }

  function prevStep() {
    if (step > 0) {
      setStep(step - 1)
    }
  }

  // ----- Save / Load / Sample -----
  function saveData() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data))
    setMessage('Saved! Your data is stored in this browser.')
  }

  function loadSample() {
    setData(sampleData)
    setMessage('Sample data loaded — try editing it and watch the preview.')
  }

  function clearData() {
    setData(emptyData)
    setResumeFile(null)
    setMessage('Cleared. Starting from a blank portfolio.')
  }

  // ----- Photo / banner upload -----
  // Read an image file, shrink it so it fits in localStorage, and save it.
  // Photo: max 512px wide. Banner: max 1200px wide. Saved as JPEG.
  function onImage(field, file) {
    if (!file) {
      return
    }
    const reader = new FileReader()
    reader.onload = () => {
      const img = new Image()
      img.onload = () => {
        const maxWidth = field === 'banner' ? 1200 : 512
        const scale = Math.min(1, maxWidth / img.width)
        const canvas = document.createElement('canvas')
        canvas.width = Math.round(img.width * scale)
        canvas.height = Math.round(img.height * scale)
        const ctx = canvas.getContext('2d')
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height)
        const smallImage = canvas.toDataURL('image/jpeg', 0.85)
        update(field, smallImage)
        setMessage(field === 'banner' ? 'Banner uploaded!' : 'Photo uploaded!')
      }
      img.src = reader.result
    }
    reader.readAsDataURL(file)
  }

  // ----- Resume upload -----
  function onResumeChange(event) {
    const file = event.target.files[0]
    if (file) {
      setResumeFile(file)
      setMessage('Resume uploaded: ' + file.name)
    }
  }

  // Download the uploaded resume file back to the computer.
  function downloadResume() {
    if (!resumeFile) {
      return
    }
    const url = URL.createObjectURL(resumeFile)
    const link = document.createElement('a')
    link.href = url
    link.download = resumeFile.name
    link.click()
    URL.revokeObjectURL(url)
  }

  // ----- Export the portfolio as a standalone HTML file -----
  function downloadPortfolio() {
    const html = buildPortfolioHtml(data, theme)
    const blob = new Blob([html], { type: 'text/html' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = 'portfolio.html'
    link.click()
    URL.revokeObjectURL(url)
    setMessage('Portfolio downloaded as portfolio.html — open it in any browser.')
  }

  // Which step component to show right now.
  const stepProps = { data, update, addItem, removeItem, updateItem, onImage }
  let stepView = null
  if (step === 0) stepView = <PersonalStep {...stepProps} />
  if (step === 1) stepView = <SkillsStep {...stepProps} />
  if (step === 2) stepView = <ProjectsStep {...stepProps} />
  if (step === 3) stepView = <ExperienceStep {...stepProps} />
  if (step === 4) stepView = <EducationStep {...stepProps} />
  if (step === 5) stepView = <CertificationsStep {...stepProps} />
  if (step === 6) stepView = <NotesStep {...stepProps} />

  return (
    <div className="app">
      <header className="topbar">
        <h1>Portfolio Maker</h1>
        <p>Fill in the form and watch your portfolio build itself. Nothing leaves your browser.</p>
      </header>

      {/* Toolbar: theme, resume, save, sample, export */}
      <div className="toolbar">
        <div className="theme-switch">
          <span>Theme:</span>
          {themes.map((t) => (
            <button
              key={t.id}
              className={theme === t.id ? 'btn active' : 'btn'}
              onClick={() => setTheme(t.id)}
            >
              {t.label}
            </button>
          ))}
        </div>

        <label className="btn">
          Upload Resume (PDF)
          <input type="file" accept=".pdf" onChange={onResumeChange} hidden />
        </label>
        {resumeFile && (
          <button className="btn" onClick={downloadResume}>
            Download Resume ({resumeFile.name})
          </button>
        )}

        <button className="btn" onClick={saveData}>Save</button>
        <button className="btn" onClick={loadSample}>Load Sample Data</button>
        <button className="btn" onClick={clearData}>Clear</button>
        <button className="btn primary" onClick={downloadPortfolio}>Download Portfolio</button>
      </div>

      {message && <p className="message">{message}</p>}

      {/* Step tabs */}
      <div className="step-tabs">
        {steps.map((label, index) => (
          <button
            key={label}
            className={index === step ? 'btn active' : 'btn'}
            onClick={() => setStep(index)}
          >
            {index + 1}. {label}
          </button>
        ))}
      </div>

      <main className="layout">
        {/* Left: the form */}
        <div className="form-panel">
          {stepView}
          <div className="step-nav">
            <button className="btn" onClick={prevStep} disabled={step === 0}>
              &larr; Back
            </button>
            <button className="btn primary" onClick={nextStep} disabled={step === steps.length - 1}>
              Next &rarr;
            </button>
          </div>
        </div>

        {/* Right: live preview */}
        <div className="preview-panel">
          <h2 className="preview-title">Live Preview</h2>
          <Preview
            data={data}
            theme={theme}
            openProject={openProject}
            onOpenProject={setOpenProject}
            onCloseProject={() => setOpenProject(null)}
            resumeName={resumeFile ? resumeFile.name : ''}
          />
        </div>
      </main>

      <footer className="footer">
        You have used Portfolio Maker {visits} {visits === 1 ? 'time' : 'times'}.
      </footer>
    </div>
  )
}
