import React from "react";
import Card from "react-bootstrap/Card";
import Button from "react-bootstrap/Button";
import { BsGithub } from "react-icons/bs";

function ProjectCards(props) {
  return (
    <Card className="project-card-view">
      <Card.Img variant="top" src={props.imgPath} alt={props.title} />
      <Card.Body className="d-flex flex-column">
        <Card.Title>{props.title}</Card.Title>
        {props.techStack && (
          <p
            style={{
              color: "#c770f0",
              fontSize: "0.88em",
              fontWeight: 500,
              marginBottom: "10px",
            }}
          >
            {props.techStack}
          </p>
        )}
        <Card.Text style={{ textAlign: "justify", flexGrow: 1 }}>
          {props.description}
        </Card.Text>
        {props.ghLink && (
          <div>
            <Button
              variant="primary"
              href={props.ghLink}
              target="_blank"
              rel="noreferrer"
            >
              <BsGithub /> &nbsp;
              {props.isBlog ? "Blog" : "GitHub"}
            </Button>
          </div>
        )}
      </Card.Body>
    </Card>
  );
}
export default ProjectCards;
