import React from "react";
import '@fortawesome/free-regular-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBriefcase, faGraduationCap } from '@fortawesome/free-solid-svg-icons';
import { VerticalTimeline, VerticalTimelineElement } from 'react-vertical-timeline-component';
import 'react-vertical-timeline-component/style.min.css';
import '../assets/styles/Timeline.scss';

function Timeline() {
  return (
    <div id="history">
      <div className="items-container">
        <h1>Career History</h1>
        <VerticalTimeline>
          <VerticalTimelineElement
            className="vertical-timeline-element--work"
            contentStyle={{ background: 'white', color: 'rgb(39, 40, 34)' }}
            contentArrowStyle={{ borderRight: '7px solid white' }}
            date="Jul 2026 - Sep 2026"
            iconStyle={{ background: '#5000ca', color: 'rgb(39, 40, 34)' }}
            icon={<FontAwesomeIcon icon={faBriefcase} />}
          >
            <h3 className="vertical-timeline-element-title">Technology Intern</h3>
            <h4 className="vertical-timeline-element-subtitle">Madanapalle Institute of Technology &amp; Science</h4>
            <ul className="timeline-bullets">
              <li>Developed and maintained institutional web applications, contributing to 15+ features across frontend and backend modules.</li>
              <li>Built and debugged full-stack components, improving application performance by an estimated 20% through code and query optimization.</li>
              <li>Collaborated with a 3-member development team using Git for version control, resolving 25+ issues throughout the internship.</li>
            </ul>
          </VerticalTimelineElement>

          <VerticalTimelineElement
            className="vertical-timeline-element--education"
            contentStyle={{ background: 'white', color: 'rgb(39, 40, 34)' }}
            contentArrowStyle={{ borderRight: '7px solid white' }}
            date="2023 - 2027"
            iconStyle={{ background: '#5000ca', color: 'rgb(39, 40, 34)' }}
            icon={<FontAwesomeIcon icon={faGraduationCap} />}
          >
            <h3 className="vertical-timeline-element-title">B.Tech – Computer Science and Engineering (Networks)</h3>
            <h4 className="vertical-timeline-element-subtitle">Madanapalle Institute of Technology &amp; Science • CGPA: 8.5</h4>
            <p>
              Pursuing a Bachelor of Technology in Computer Science and Engineering (Networks), building strong foundations in Data Structures &amp; Algorithms, Operating Systems, Computer Networks, and Full-Stack Web Engineering.
            </p>
          </VerticalTimelineElement>
        </VerticalTimeline>
      </div>
    </div>
  );
}

export default Timeline;
