import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import Accordion from './App.jsx'
// import './index.css'
// import CharacterSheet from './App.jsx'
import './styles.css'
function Profile() {
  return <h1 className="profile-name">Nguyen Thi Quynh Mai</h1>
}
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Accordion />
  </StrictMode>,
)
