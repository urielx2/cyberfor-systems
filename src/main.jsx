import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

// StrictMode removed: causes GSAP animations to fire twice and get stuck at opacity:0
createRoot(document.getElementById('root')).render(<App />)
