import { useEffect } from 'react';
import { Navbar, Nav, Container } from 'react-bootstrap';
import { Link } from 'react-router';
import AOS from 'aos';
import 'aos/dist/aos.css';
import 'bootstrap/dist/css/bootstrap.min.css';

function NavigationBar() {
  useEffect(() => {
    AOS.init();
  }, []);

  return (
    <Navbar expand="lg" style={{ backgroundColor: '#101010' }} variant="dark" data-aos="fade-down">
      <Container fluid>
        <Navbar.Brand as={Link} to="/">
          <img
            src="/websiteicon.png"
            alt="Kawrl"
            className="d-inline-block rounded-circle img-fluid me-2"
            width={40}
            height={40}
          />
          <span className="text-white">Karl's Portfolio</span>
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="navigationBar" />
        <Navbar.Collapse id="navigationBar">
          <Nav className="me-auto" navbarScroll>
            <Nav.Link as={Link} to="/">About Me</Nav.Link>
            <Nav.Link as={Link} to="/projects">My Projects</Nav.Link>
            <Nav.Link as={Link} to="/contactme">Contact Me</Nav.Link>
          </Nav>
        </Navbar.Collapse>  
      </Container>
    </Navbar>
  );
}

export default NavigationBar;