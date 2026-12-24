import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import ProjectCard from "./ProjectCards";
import Particle from "../Particle";
import editor from "../../Assets/Projects/codeEditor.png";
import chatify from "../../Assets/Projects/chatify.png";
import bitsOfCode from "../../Assets/Projects/blog.png";
import beeDisease from "../../Assets/Projects/bee-disease.jpg";

function Projects() {
  return (
    <Container fluid className="project-section">
      <Particle />
      <Container>
        <h1 className="project-heading">
          My Recent <strong className="purple">Works </strong>
        </h1>
        <p style={{ color: "white" }}>
          Here are a few projects I've worked on recently.
        </p>
        <Row style={{ justifyContent: "center", paddingBottom: "10px" }}>
          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={beeDisease}
              isBlog={false}
              title="Bee Disease Management System"
              techStack="Python · Flask · React.js · Tailwind CSS"
              description="Developed a comprehensive Bee Management System that enables efficient hive management, bee health monitoring, and AI-powered disease detection using React.js, Tailwind CSS, Python, and Flask."
              ghLink="https://github.com/ShehanGit/bee-hive-management-system"
            />
          </Col>

          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={bitsOfCode}
              isBlog={false}
              title="Vehicle Spare Partss Inventory Management System"
              techStack="React.js · Node.js · Express.js · MongoDB · REST APIs"
              description="Developed a MERN-based inventory management system to manage spare parts, suppliers, and warranty claims with REST APIs and image upload functionality."
              ghLink="https://github.com/pasandu/Vehicle-spare-parts-inventory-management-system"
            />
          </Col>

          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={chatify}
              isBlog={false}
              title="Gym Management Application"
              description="Created and implemented a tailored meal planning function within a social media app, catering to gym enthusiasts. Seamlessly integrated fitness goals with personalized meal plans for optimized performance and muscle recovery. Enhanced user experience through intuitive tools and community engagement features."
              ghLink="https://github.com/pasandu/socialmedia-application"
            />
          </Col>

          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={editor}
              isBlog={false}
              title="Project Module Management System"
              description="Project module management is a structured approach to organizing and overseeing the different components or modules within a project. It involves breaking down a project into smaller, manageable units called modules, each focusing on specific tasks or deliverables."
              ghLink="https://github.com/pasandu/Project-Module-Management-System"
            />
          </Col>
        </Row>
      </Container>
    </Container>
  );
}

export default Projects;
