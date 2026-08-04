// src/pages/AboutMe.jsx
import React, { useEffect } from "react";
import { Container, Accordion } from 'react-bootstrap';
import { Link } from "react-router";
import AOS from 'aos';
import Typewriter from "typewriter-effect";
import { useTheme } from '../context/ThemeContext.jsx';

import '../css/styles.css';
import 'aos/dist/aos.css';
import 'bootstrap/dist/css/bootstrap.min.css';

function AboutMe() {
  const { setWaveColor } = useTheme();

  useEffect(() => {
    // 1. Initialize AOS animation library
    AOS.init();

    // 2. Set wave color to the original blue specifically for the About Me page
    setWaveColor('#3c9bf9');

    // 3. Optional: Ensure body background matches dark mode default
    const originalBg = document.body.style.backgroundColor;
    document.body.style.transition = 'background-color 0.4s ease';

    return () => {
      document.body.style.backgroundColor = originalBg;
    };
  }, [setWaveColor]);

  return (
    <Container fluid className="aboutMeSection text-light py-5">
      <h2 
        className="aboutMe_CONTENTS nameDisplay display-1 inter-font" 
        data-aos="fade-right" 
        data-aos-duration="1600"
      >
        Hi, I'm Karl
      </h2>

      <h3 
        className="aboutMe_CONTENTS description display-5 inter-font mb-5" 
        data-aos="fade-right" 
        data-aos-duration="1800"
      >
        <span>An Aspiring </span>
        <span className="text-primary d-inline-block ms-2">
          <Typewriter
            options={{
              strings: [
                'Software Engineer',
                'Game Developer',
                'Game Audio Designer',
                'Video Game Artist'
              ],
              autoStart: true,
              loop: true,
              delay: 100,
              deleteSpeed: 65,
              pauseFor: 1500
            }}
          />
        </span>
      </h3>

      <Container 
        fluid 
        className="QuestionsAndAnswers my-5" 
        data-aos="fade-up" 
        data-aos-delay="900" 
        data-aos-duration="800"
      >
        <h3 className="display-6 inter-font text-center mb-4">Random Questions and Answers</h3>
        
        <Accordion className="w-75 mx-auto">
          <Accordion.Item eventKey="0">
            <Accordion.Header>
              <strong>What got you into software development?</strong>
            </Accordion.Header>
            <Accordion.Body>
              <p className="mb-0">
                During the pandemic, I built a one-to-one replica of the DLSL campus in <b>Minecraft</b>. Although it's already scrapped, I learned how to make 3D models, textures, and adding custom music to the game. It made me realize that tweaking games is fun.
              </p>
            </Accordion.Body>
          </Accordion.Item>

          <Accordion.Item eventKey="1">
            <Accordion.Header>
              <strong>What's a project or challenge you're most proud of so far?</strong>
            </Accordion.Header>
            <Accordion.Body>
              <p className="mb-0">
                One of the projects that I'm most proud of so far is my <strong>Personal Discord Bot</strong>. Although it's not in the production stage just yet, it felt so satisfying to see the bot work as intended.
              </p>
            </Accordion.Body>
          </Accordion.Item>

          <Accordion.Item eventKey="2">
            <Accordion.Header>
              <strong>What do you want to be doing after you graduate?</strong>
            </Accordion.Header>
            <Accordion.Body>
              <p className="mb-0">
                I want to work in a high-paying job in Singapore while developing indie games. Even if my games won't have that many players, the feeling of turning a concept or idea to reality will be an accomplishment worth celebrating.
              </p>
            </Accordion.Body>
          </Accordion.Item>
        </Accordion>
      </Container>
    </Container>
  );
}

export default AboutMe;