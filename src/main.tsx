import { createRoot } from 'react-dom/client'
import './shadcn.css'
import './styles/card-fixes.css' // Import card visibility fixes
import App from './App'

const root = createRoot(document.getElementById('app')!)
root.render(<App />)
