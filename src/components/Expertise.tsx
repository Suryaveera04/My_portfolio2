import React from "react";
import '@fortawesome/free-regular-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faReact } from '@fortawesome/free-brands-svg-icons';
import { faNetworkWired } from '@fortawesome/free-solid-svg-icons';
import Chip from '@mui/material/Chip';
import '../assets/styles/Expertise.scss';

const labelsFirst = [
    "React.js",
    "Next.js",
    "TypeScript",
    "JavaScript",
    "Node.js",
    "Express.js",
    "PHP",
    "Python",
    "Java",
    "MySQL",
    "MongoDB",
    "Tailwind CSS",
    "HTML5",
    "CSS3",
    "REST APIs",
    "JWT Auth"
];

const labelsSecond = [
    "TCP/IP",
    "Cisco Packet Tracer",
    "Socket.io",
    "OSI Model",
    "Data Structures",
    "Operating Systems",
    "Computer Networks"
];

function Expertise() {
    return (
    <div className="container" id="expertise">
        <div className="skills-container">
            <h1>Expertise</h1>
            <div className="skills-grid">
                <div className="skill">
                    <FontAwesomeIcon icon={faReact} size="3x"/>
                    <h3>Full Stack Web Development</h3>
                    <p>I build scalable web applications from scratch using React.js, Next.js, Node.js, PHP, and SQL/NoSQL databases — designing RESTful APIs, JWT-based authentication, and responsive mobile-first interfaces.</p>
                    <div className="flex-chips">
                        <span className="chip-title">Tech stack:</span>
                        {labelsFirst.map((label, index) => (
                            <Chip key={index} className='chip' label={label} />
                        ))}
                    </div>
                </div>
                <div className="skill">
                    <FontAwesomeIcon icon={faNetworkWired} size="3x"/>
                    <h3>Network Engineering &amp; Core CS</h3>
                    <p>Strong foundation in Computer Science &amp; Networks with Cisco Networking Academy training and hands-on experience across TCP/IP, Socket.io real-time communication, OS, and DSA.</p>
                    <div className="flex-chips">
                        <span className="chip-title">Tech stack:</span>
                        {labelsSecond.map((label, index) => (
                            <Chip key={index} className='chip' label={label} />
                        ))}
                    </div>
                </div>
            </div>
        </div>
    </div>
    );
}

export default Expertise;
