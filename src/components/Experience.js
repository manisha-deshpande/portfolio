import React, { Component } from "react";
import {
  VerticalTimeline,
  VerticalTimelineElement,
} from "react-vertical-timeline-component";
import "react-vertical-timeline-component/style.min.css";
import Badge from "react-bootstrap/Badge";
import ExperienceDetailsModal from "./ExperienceDetailsModal";
import ThemeLogo from "./ThemeLogo";

class Experience extends Component {
  constructor(props) {
    super(props);
    this.state = {
      deps: {},
      workDetailsModalShow: false,
    };
  }

  render() {
    let workDetailsModalShow = (data) => {
      this.setState({ workDetailsModalShow: true, deps: data });
    };

    let workDetailsModalClose = () => this.setState({ workDetailsModalShow: false });
    if (this.props.resumeExperience && this.props.resumeBasicInfo) {
      var sectionName = this.props.resumeBasicInfo.section_name.experience;
      var works = this.props.resumeExperience.map(function (work, i) {
        const technologies = work.technologies;
        const mainTechnologies = work.mainTech;

        var mainTech = mainTechnologies.map((technology, i) => {
          return (
            <Badge pill className="main-badge mr-2 mb-2" key={i}>
              {technology}
            </Badge>
          );
        });
        var tech = technologies.map((technology, i) => {
          return (
            <Badge pill className="experience-badge mr-2 mb-2" key={i}>
              {technology}
            </Badge>
          );
        });

        return (
          <VerticalTimelineElement
            className="vertical-timeline-element--work"
            date={work.years}
            iconStyle={{
              background: "#AE944F",
              color: "#fff",
              textAlign: "center",
            }}
            icon={<a href={work.org_url} title="Click to visit org↗️" target="_blank">{work.logo_url ? <ThemeLogo light={work.logo_url} dark={work.logo_url_dark} /> :<i className={work.logo_icon} style={{ fontSize: "200%", color: "#fff" }}></i>}</a>}
            key={i}
            onTimelineElementClick={() => workDetailsModalShow(work)}
          >
            <div style={{ textAlign: "left", marginBottom: "4px" }}>
              {mainTech}
            </div>

            <h3
              className="vertical-timeline-element-title"
              style={{ textAlign: "left"}}
            >
              {work.title}
            </h3>
            <h4
              className="vertical-timeline-element-subtitle"
              style={{ textAlign: "left" }}
            >
              {work.company}
            </h4>
            <div style={{ textAlign: "left", marginTop: "15px" }}>{tech}</div>
            <div className="card-more" aria-hidden="true">
              <span className="card-more-dots"><i></i><i></i><i></i></span>
              <span className="card-more-label">View more <i className="fas fa-arrow-right"></i></span>
            </div>
          </VerticalTimelineElement>
        );
      });
    }

    return (
      <section id="resume" className="pb-5">
        <div className="col-md-12 mx-auto">
          <div className="col-md-12">
            <h1 className="section-title" style={{ color: "black" }}>
              <span className="text-black" style={{ textAlign: "center" }}>
                {sectionName}
              </span>
            </h1>
          </div>
        </div>
        <div className="col-md-9 mx-auto">
          <VerticalTimeline>
            {works}
            <VerticalTimelineElement
              contentStyle={{ visibility: "hidden" }}
              iconStyle={{
                background: "#AE944F",
                color: "#fff",
                textAlign: "center",
              }}
              icon={
                <i className="fas fa-hourglass-start mx-auto experience-icon"></i>
              }
            />
          </VerticalTimeline>
          <ExperienceDetailsModal
            show={this.state.workDetailsModalShow}
            onHide={workDetailsModalClose}
            data={this.state.deps}
          />
        </div>
      </section>
    );
  }
}

export default Experience;
