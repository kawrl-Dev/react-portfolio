// src/pages/Projects.jsx
import React, { useState, useEffect, useRef } from 'react';
import { Container, Row, Col, Card, Button, Modal } from 'react-bootstrap';
import { useTheme, getContrastingColor } from '../context/ThemeContext.jsx';

import discordBotImg from '../assets/project-thumbnails/discord bot.png';
import hrsImg from '../assets/project-thumbnails/HRS.png';
import tibokImg from '../assets/project-thumbnails/tibok.png';

const projectsData = [
  {
    id: 1,
    title: 'Personal Discord Bot',
    shortDesc: 'A Personal Productivity Discord Bot',
    imgSrc: discordBotImg,
    titleColor: 'rgb(255, 99, 71)',
    fullDesc:
      'A Java/Kotlin Discord bot (built on JDA) delivering a full slash-command productivity suite — task lists, prioritized tasks with deadlines, full-text search, and batch completion — backed by MySQL/HikariCP and a modular, interface-driven handler architecture for modals, dropdowns, and buttons.',
    githubUrl: 'https://github.com/kawrl-Dev/Personal-Discord-Bot',
  },
  {
    id: 2,
    title: 'A Reservation System',
    modalTitle: 'Hotel Reservation Management System',
    shortDesc: 'OOProg Final Project',
    imgSrc: hrsImg,
    titleColor: 'rgb(255, 193, 7)',
    fullDesc:
      'A Java console application demonstrating OOP design through an inheritance-based Hotel Reservation Management System, where clients can book and cancel reservations and staff manage check-ins, transactions, and approvals under role-based access control, all backed by custom file persistence and input validation.',
    githubUrl: 'https://github.com/kawrl-Dev/OOProg__Hotel-Reservation-Management-System',
  },
  {
    id: 3,
    title: 'TIBOK',
    shortDesc: 'An animation with an OPM-inspired soundtrack',
    imgSrc: tibokImg,
    titleColor: 'rgb(102, 204, 153)',
    fullDesc:
      'An animation test synchronizing music to animation— visualizing the beats, rhythms, and melody throughout the storytelling.',
    note: 'Note: The project is still in progress; this animation will be coming out soon.',
  },
];

export default function ProjectsSection() {
  const [activeModal, setActiveModal] = useState(null);
  const defaultBodyColor = 'rgb(226, 242, 222)';
  const [bodyBgColor, setBodyBgColor] = useState(defaultBodyColor);

  const { setWaveColor } = useTheme();
  const scrollTimeoutRef = useRef(null);

  // Update body background AND calculate wave contrast
  useEffect(() => {
    const originalBg = document.body.style.backgroundColor;
    document.body.style.transition = 'background-color 0.4s ease';
    document.body.style.backgroundColor = bodyBgColor;

    // Automatically pick stark high-contrast color for wave
    setWaveColor(getContrastingColor(bodyBgColor));

    return () => {
      document.body.style.backgroundColor = originalBg;
    };
  }, [bodyBgColor, setWaveColor]);

  // Reset color on scroll
  useEffect(() => {
    const handleScroll = () => {
      if (bodyBgColor === defaultBodyColor) return;

      if (scrollTimeoutRef.current) clearTimeout(scrollTimeoutRef.current);

      scrollTimeoutRef.current = setTimeout(() => {
        setBodyBgColor(defaultBodyColor);
      }, 750);
    };

    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (scrollTimeoutRef.current) clearTimeout(scrollTimeoutRef.current);
    };
  }, [bodyBgColor]);

  const handleTitleClick = (color) => {
    setBodyBgColor(color);
  };

  const handleOpen = (id) => setActiveModal(id);
  const handleClose = () => setActiveModal(null);

  return (
    <section id="projects" className="projectSection py-5 text-dark">
      <Container fluid className="my-5">
        <h2 className="projectsHeading text-center inter-font mt-5 mb-5" data-aos="fade-up" data-aos-duration="1600">
          My Projects
        </h2>

        <Row className="inter-font" data-aos="fade-up" data-aos-delay="1200" data-aos-duration="800">
          {projectsData.map((project) => (
            <Col md={4} key={project.id} className="mb-4">
              <Card className="w-75 h-100 mx-auto bg-dark text-dark bg-gradient">
                <Card.Img variant="top" src={project.imgSrc} alt={`Project Image ${project.id}`} className="img-fluid" />
                <Card.Body>
                  <Card.Title
                    className="text-light"
                    style={{ color: project.titleColor, cursor: 'pointer' }}
                    onClick={() => handleTitleClick(project.titleColor)}
                  >
                    {project.title}
                  </Card.Title>
                  <Card.Text className="text-light">{project.shortDesc}</Card.Text>
                  <Button variant="primary" onClick={() => handleOpen(project.id)}>
                    View Details
                  </Button>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>

      {/* Render Modals */}
      {projectsData.map((project) => (
        <Modal key={project.id} show={activeModal === project.id} onHide={handleClose} centered>
          <Modal.Header closeButton>
            <Modal.Title className="fs-5">{project.modalTitle || project.title}</Modal.Title>
          </Modal.Header>
          <Modal.Body>
            <p style={{ textAlign: 'justify' }}>{project.fullDesc}</p>
          </Modal.Body>
          <Modal.Footer>
            {project.githubUrl ? (
              <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                Github Repository Link Here!
              </a>
            ) : (
              <p className="mb-0">
                <i>{project.note}</i>
              </p>
            )}
          </Modal.Footer>
        </Modal>
      ))}
    </section>
  );
}