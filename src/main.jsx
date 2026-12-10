import React from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import './styles.css'

// Entry point: render the App inside the #root div in index.html.
const root = createRoot(document.getElementById('root'))
root.render(<App />)
