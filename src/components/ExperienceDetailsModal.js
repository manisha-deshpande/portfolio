import React, { Component } from "react";
import { Modal, Container, Row, Col, Badge } from "react-bootstrap";
import ThemeLogo from "./ThemeLogo";

// Renders "[text](url)" as a link on that text only; everything else stays plain text.
function renderWithLinks(text) {
  if (!text) return text;
  const parts = [];
  const pattern = /\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)/g;
  let last = 0;
  let match;
  while ((match = pattern.exec(text)) !== null) {
    if (match.index > last) parts.push(text.slice(last, match.index));
    parts.push(
      <a key={match.index} href={match[2]} target="_blank" rel="noreferrer">
        {match[1]}
      </a>
    );
    last = match.index + match[0].length;
  }
  if (last < text.length) parts.push(text.slice(last));
  return parts;
}

class ExperienceDetailsModal extends Component {
  render() {
    let title = "",
      company = "",
      years = "",
      location = "",
      description = "",
      highlights = [],
      logo_url = "",
      logo_url_dark = "",
      logo_icon = "",
      mainTech = [],
      technologies = [];

    if (this.props.data) {
      ({
        title,
        company,
        years,
        location,
        description,
        highlights,
        logo_url,
        logo_url_dark,
        logo_icon,
        mainTech,
        technologies,
      } = this.props.data);
    }

    return (
      <Modal
        {...this.props}
        size="lg"
        aria-labelledby="contained-modal-title-vcenter"
        centered
        className="modal-inside"
      >
        <Modal.Header closeButton style={{ borderBottom: "none", padding: "35px 30px 5px 30px"}}>
          <Container fluid>
            <Row>
              <Col xs={12} sm={2}>
                {logo_url ? (
                  <ThemeLogo
                    light={logo_url}
                    dark={logo_url_dark}
                    alt={company}
                    className="company-logo rounded-circle"
                  />
                ) : (
                  <i className={logo_icon} style={{ fontSize: "300%" }}></i>
                )}
              </Col>
              <Col xs={7} sm={7}>
                <h3 className="text-left">{title}</h3>
                <h4 className="text-left">{company}</h4>
              </Col>
              <Col xs={5} sm={3}>
                <p className="text-right">{years}</p>
                <p className="text-right">{location}</p>
              </Col>
            </Row>
          </Container>
        </Modal.Header>
        <Modal.Body style={{ paddingBottom: "30px"}}>
          <Container fluid>
            <Row>
              <Col>
                <p className="modal-description">{renderWithLinks(description)}</p>
              </Col>
            </Row>
            {highlights && highlights.length > 0 && (
              <Row>
                <Col>
                  <h5>Highlights</h5>
                  <ul className="list-unstyled">
                    {highlights.map((highlight, index) => (
                      <li key={index} className="d-flex align-items-center">
                        <Badge pill className="experience-badge me-2 mb-2">
                          {highlight.date}
                        </Badge>
                        <span className="modal-description">{highlight.description}</span>
                      </li>
                    ))}
                  </ul>
                </Col>
              </Row>
            )}
            <Row>
              <Col>
                <h5>Skills</h5>
                <div className="tech-list">
                  {mainTech && mainTech.map((tech, index) => (
                    <Badge pill key={index} className="experience-badge mr-2 mb-2">
                      {tech}
                    </Badge>
                  ))}
                  {technologies && technologies.map((tech, index) => (
                    <Badge pill key={index} className="experience-badge mr-2 mb-2">
                      {tech}
                    </Badge>
                  ))}
                </div>
              </Col>
            </Row>
          </Container>
        </Modal.Body>
      </Modal>
    );
  }
}

export default ExperienceDetailsModal;
