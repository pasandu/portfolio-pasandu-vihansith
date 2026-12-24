import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import Particle from "../Particle";
import Github from "./Github";
import Techstack from "./Techstack";
import Aboutcard from "./AboutCard";
import laptopImg from "../../Assets/about.png";
import Toolstack from "./Toolstack";

function About() {
  return (
    <Container fluid className="about-section">
      <Particle />
      <Container>
        <Row style={{ justifyContent: "center", padding: "10px" }}>
          <Col
            md={7}
            style={{
              justifyContent: "center",
              paddingTop: "30px",
              paddingBottom: "50px",
            }}
          >
            <h1 style={{ fontSize: "2.1em", paddingBottom: "20px" }}>
              Know Who <strong className="purple">I'M</strong>
            </h1>
            <Aboutcard />
          </Col>
          <Col
            md={5}
            style={{ paddingTop: "120px", paddingBottom: "50px" }}
            className="about-img"
          >
            <img src={laptopImg} alt="about" className="img-fluid" />
          </Col>
        </Row>

        <Row className="resume" style={{ paddingTop: "10px", paddingBottom: "40px" }}>
          <Col md={6} className="resume-left" style={{ textAlign: "left" }}>
            <h3 className="resume-title">
              Work <strong className="purple">Experience</strong>
            </h3>
            <div className="resume-item">
              <h5 className="resume-title" style={{ marginTop: 0 }}>
                Junior System Operator – On-Site
              </h5>
              <p>
                <em>Ifinity Global Company | August 2025 – August 2026</em>
              </p>
              <ul>
                <li>
                  Monitored and managed daily system and server operations to
                  ensure service availability.
                </li>
                <li>
                  Supported infrastructure maintenance, troubleshooting, and
                  incident resolution.
                </li>
                <li>
                  Collaborated with infrastructure teams to maintain stable
                  production environments and system health documentation.
                </li>
              </ul>
            </div>
            <div className="resume-item">
              <h5 className="resume-title" style={{ marginTop: 0 }}>
                Intern Full Stack Developer – On-Site
              </h5>
              <p>
                <em>Bank of Ceylon (BOC) | March 2025 – August 2025</em>
              </p>
              <ul>
                <li>
                  Developed a full-stack MERN application supporting data center
                  operations and internal workflows.
                </li>
                <li>
                  Designed responsive React.js interfaces and built RESTful APIs
                  with Node.js and Express.js.
                </li>
                <li>
                  Managed MongoDB databases and implemented CRUD functionality
                  for operational records.
                </li>
              </ul>
            </div>
          </Col>
          <Col md={6} className="resume-right" style={{ textAlign: "left" }}>
            <h3 className="resume-title">
              <strong className="purple">Education</strong>
            </h3>
            <div className="resume-item">
              <h5 className="resume-title" style={{ marginTop: 0 }}>
                BSc (Hons) in Information Technology
              </h5>
              <p>
                <em>
                  Sri Lanka Institute of Information Technology (SLIIT) | 2022 –
                  2025
                </em>
              </p>
              <p>Specializing in Information Technology.</p>
            </div>
            <div className="resume-item">
              <h5 className="resume-title" style={{ marginTop: 0 }}>
                G.C.E. Advanced Level
              </h5>
              <p>
                <em>Rajapaksha Central College, Weeraketiya</em>
              </p>
            </div>
          </Col>
        </Row>
        <h1 className="project-heading">
          Professional <strong className="purple">Skillset </strong>
        </h1>

        <Techstack />

        <h1 className="project-heading">
          <strong className="purple">Tools</strong> I use
        </h1>
        <Toolstack />

        <Github />
      </Container>
    </Container>
  );
}

export default About;
