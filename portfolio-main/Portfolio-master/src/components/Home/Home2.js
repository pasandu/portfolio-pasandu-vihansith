import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import myImg from "../../Assets/pasa.jpg";
import Tilt from "react-parallax-tilt";
import {
  AiFillGithub,
  AiOutlineMail,
} from "react-icons/ai";
import { FaLinkedinIn } from "react-icons/fa";

function Home2() {
  return (
    <Container fluid className="home-about-section" id="about">
      <Container>
        <Row>
          <Col md={8} className="home-about-description">
            <h1 style={{ fontSize: "2.6em" }}>
              LET ME <span className="purple"> INTRODUCE </span> MYSELF
            </h1>
            <p className="home-about-body">
              I fell in love with software development and enjoy turning real
              world problems into reliable web applications.
              <br />
              <br />I am fluent in languages like
              <i>
                <b className="purple"> Java, JavaScript, Python, C++, C, and SQL. </b>
              </i>
              <br />
              <br />
              My areas of interest include building &nbsp;
              <i>
                <b className="purple">Full Stack Web Applications</b>,{" "}
                <b className="purple">RESTful APIs</b>, and{" "}
                <b className="purple">AI-powered solutions.</b>
              </i>
              <br />
              <br />
              I primarily build products with the{" "}
              <b className="purple">MERN Stack</b> (MongoDB, Express.js,{" "}
              <b className="purple">React.js</b>, Node.js),{" "}
              <b className="purple">Spring Boot</b>,{" "}
              <b className="purple">Flask</b>, and{" "}
              <b className="purple">Tailwind CSS</b>.
            </p>
          </Col>
          <Col md={4} className="myAvtar">
            <Tilt>
              <img src={myImg} className="img-fluid" alt="avatar" />
            </Tilt>
          </Col>
        </Row>
        <Row>
          <Col md={12} className="home-about-social">
            <h1>FIND ME ON</h1>
            <p>
              Feel free to <span className="purple">connect </span>with me
            </p>
            <ul className="home-about-social-links">
              <li className="social-icons">
                <a
                  href="https://github.com/pasandu"
                  target="_blank"
                  rel="noreferrer"
                  className="icon-colour  home-social-icons"
                >
                  <AiFillGithub />
                </a>
              </li>
             
              <li className="social-icons">
                <a
                  href="https://www.linkedin.com/in/pasandu-vihansith-0a0907217/"
                  target="_blank"
                  rel="noreferrer"
                  className="icon-colour  home-social-icons"
                >
                  <FaLinkedinIn />
                </a>
              </li>
              <li className="social-icons">
                <a
                  href="mailto:pasanvihansa20@gmail.com"
                  className="icon-colour home-social-icons"
                  aria-label="Email"
                >
                  <AiOutlineMail />
                </a>
              </li>
            </ul>
          </Col>
        </Row>
      </Container>
    </Container>
  );
}
export default Home2;
