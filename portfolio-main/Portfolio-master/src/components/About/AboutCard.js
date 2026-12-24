import React from "react";
import Card from "react-bootstrap/Card";
import { ImPointRight } from "react-icons/im";

function AboutCard() {
  return (
    <Card className="quote-card-view">
      <Card.Body>
        <blockquote className="blockquote mb-0">
          <p style={{ textAlign: "justify" }}>
            Hi Everyone, I am <span className="purple">Pasandu Vihansith </span>
            from <span className="purple">Sri Lanka.</span>
            <br />
            I am an <span className="purple">Associate Software Engineer</span>{" "}
            and <span className="purple">Full Stack Developer</span> with
            hands-on experience building web applications using the MERN stack,
            RESTful APIs, responsive interfaces, and databases. 🚀
            <br />
            <br />
            I hold a{" "}
            <span className="purple">
              BSc (Hons) in Information Technology
            </span>{" "}
            from the Sri Lanka Institute of Information Technology (SLIIT)
            (2022–2025). I completed a{" "}
            <span className="purple">Full Stack Developer Internship</span> at{" "}
            <span className="purple">Bank of Ceylon (BOC)</span> contributing to
            data center operations and internal workflow management, and worked
            as a <span className="purple">Junior System Operator</span> at{" "}
            <span className="purple">Ifinity Global Company</span> supporting
            server operations, incident troubleshooting, and production
            stability.
            <br />
            <br />
            I work with Java, Spring Boot, Python, Flask, React.js, Node.js,
            Express.js, Tailwind CSS, SQL (MySQL, SQLite, Oracle DB), and
            MongoDB.
            <br />
            <br />
            Apart from coding, some other activities that I love to do!
          </p>
          <ul>
            <li className="about-activity">
              <ImPointRight /> Playing Games
            </li>
           
            <li className="about-activity">
              <ImPointRight /> Travelling
            </li>
          </ul>

          <p style={{ color: "rgb(155 126 172)" }}>
            "Strive to build things that make a difference!"{" "}
          </p>
          <footer className="blockquote-footer">Pasandu Vihansith</footer>
        </blockquote>
      </Card.Body>
    </Card>
  );
}

export default AboutCard;
