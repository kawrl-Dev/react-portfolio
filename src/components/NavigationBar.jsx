// src/components/NavigationBar.jsx
import { useEffect } from 'react';
import { Navbar, Nav, Container } from 'react-bootstrap';
import { Link, useLocation } from 'react-router';
import AOS from 'aos';
import 'aos/dist/aos.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import '../css/animations.css'

function NavigationBar() {
  useEffect(() => {
    AOS.init();
  }, []);

  const { pathname } = useLocation();

  const isActive = (path, exact = false) =>
    exact ? pathname === path : pathname.startsWith(path);

  const linkClass = (path, exact = false) =>
    `custom-underline${isActive(path, exact) ? ' active-page' : ''}`;

  return (
    <header>
      <Navbar expand="lg" fixed='top' style={{ backgroundColor: '#101010' }} variant="dark" data-aos="fade-down">
        <Container fluid>
          <Navbar.Brand as={Link} to="/">
            <img
              src="/websiteicon.png"
              alt="Kawrl"
              className="d-inline-block rounded-circle img-fluid me-2"
              width={40}
              height={40}
            />
            <span className="text-white myBrand">Karl's Portfolio</span>
          </Navbar.Brand>
          <Navbar.Toggle aria-controls="navigationBar" />
          <Navbar.Collapse id="navigationBar">
            <Nav className="me-auto" navbarScroll>
              <Nav.Link as={Link} to="/" className={linkClass('/', true)}>About Me</Nav.Link>
              <Nav.Link as={Link} to="/projects" className={linkClass('/projects')}>My Projects</Nav.Link>
              <Nav.Link as={Link} to="/contactme" className={linkClass('/contactme')}>Contact Me</Nav.Link>
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>
    </header>
  );
}

export default NavigationBar;