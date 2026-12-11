import React, { Component } from "react";
import $ from "jquery";
import "./App.scss";
import Header from "./components/Header";
import Footer from "./components/Footer";
import About from "./components/About";
import Experience from "./components/Experience";
import Education from "./components/Education";
import Activities from "./components/Activities";
import Projects from "./components/Projects";
import Skills from "./components/Skills";
import Events from "./components/Events";
import NavBar from './components/NavBar';

// Header flags. Set `show` to true or false to choose which flag appears.
const languageFlags = [
  { icon: "twemoji-flag-for-flag-united-states", show: true },
  { icon: "twemoji-flag-for-flag-india", show: true },
];

class App extends Component {

  constructor(props) {
    super();
    this.state = {
      foo: "bar",
      resumeData: {},
      sharedData: {},
    };
  }

  componentDidMount() {
    this.loadSharedData();
    this.loadResumeFromPath("res_primaryLanguage.json");
  }

  loadResumeFromPath(path) {
    $.ajax({
      url: path,
      dataType: "json",
      cache: false,
      success: function (data) {
        this.setState({ resumeData: data });
      }.bind(this),
      error: function (xhr, status, err) {
        alert(err);
      },
    });
  }

  loadSharedData() {
    $.ajax({
      url: `portfolio_shared_data.json`,
      dataType: "json",
      cache: false,
      success: function (data) {
        this.setState({ sharedData: data });
        document.title = `${this.state.sharedData.basic_info.name}`;
      }.bind(this),
      error: function (xhr, status, err) {
        alert(err);
      },
    });
  }

  render() {
    // Always update along with basic.section_names in res json files
    const sections = [
      { id: 'about', name: 'About', icon: 'user' },
      { id: 'resume', name: 'Experience', icon: 'clock' },
      { id: 'portfolio', name: 'Projects', icon: 'briefcase' },
      { id: 'skills', name: 'Skills', icon: 'code' },
      { id: 'education', name: 'Education', icon: 'graduation-cap' },
      { id: 'events', name: 'Events', icon: 'calendar-check' },
      { id: 'activities', name: 'Other Roles', icon: 'id-badge' },
    ];
    return (
      <div>
        <Header sharedData={this.state.sharedData.basic_info} />
        <div className="col-md-12 mx-auto text-center language">
          {languageFlags
            .filter((flag) => flag.show)
            .map((flag) => (
              <span
                key={flag.icon}
                className="iconify language-icon mx-3"
                data-icon={flag.icon}
                data-inline="false"
              ></span>
            ))}
        </div>
        <NavBar sections={sections} />
        <About
          resumeBasicInfo={this.state.resumeData.basic_info}
          sharedBasicInfo={this.state.sharedData.basic_info}
        />
        <Experience
          resumeExperience={this.state.resumeData.experience}
          resumeBasicInfo={this.state.resumeData.basic_info}
        />
        <Projects
          resumeProjects={this.state.resumeData.projects}
          resumeBasicInfo={this.state.resumeData.basic_info}
        />
        <Skills
          sharedSkills={this.state.sharedData.skills}
          resumeBasicInfo={this.state.resumeData.basic_info}
        />
        <Education
          educationDegrees={this.state.resumeData.education}
          resumeBasicInfo={this.state.resumeData.basic_info}
        />
        <Events
          resumeProjects={this.state.resumeData.events}
          resumeBasicInfo={this.state.resumeData.basic_info}
        />
        <Activities
          resumeExperience={this.state.resumeData.activities}
          resumeBasicInfo={this.state.resumeData.basic_info}
        />
        <Footer sharedBasicInfo={this.state.sharedData.basic_info} />
      </div>
    );
  }
}

export default App;
