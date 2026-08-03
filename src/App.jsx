import { useState } from 'react'
import NavigationBar from './components/NavigationBar.jsx'
import { BrowserRouter as Router, Routes, Route } from 'react-router'

import AboutMe from './pages/AboutMe.jsx'
import Projects from './pages/Projects.jsx'
import ContactMe from './pages/ContactMe.jsx'

function App() {
  return (
    <Router>
      <NavigationBar/>
      <Routes>
        <Route path='/' element={<AboutMe/>}/>
        <Route path='/projects' element={<Projects/>}/>
        <Route path='/contactme' element={<ContactMe/>}/>
      </Routes>
    </Router>
  )
}

export default App
