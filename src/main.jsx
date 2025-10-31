import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx' // This is your 'agentic-platform-demo.jsx' file
import './index.css'     // This is the CRITICAL import for styles

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
