// src/App.jsx
import NavigationBar from './components/NavigationBar.jsx';
import WebsiteFooter from './components/WebsiteFooter.jsx';
import { BrowserRouter as Router, Routes, Route } from 'react-router';
import { ThemeProvider } from './context/ThemeContext.jsx';

import AboutMe from './pages/AboutMe.jsx';
import Projects from './pages/Projects.jsx';
import ContactMe from './pages/ContactMe.jsx';

function App() {
  return (
    <ThemeProvider>
      <Router>
        <div className="d-flex flex-column min-vh-100">
          <NavigationBar />
          <main className="flex-grow-1" style={{ paddingTop: '76px' }}>
            <Routes>
              <Route path="/" element={<AboutMe />} />
              <Route path="/projects" element={<Projects />} />
              <Route path="/contactme" element={<ContactMe />} />
            </Routes>
          </main>
          <WebsiteFooter />
        </div>
      </Router>
    </ThemeProvider>
  );
}

export default App;