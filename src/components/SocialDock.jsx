import "./SocialDock.css";
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";
export default function SocialDock() {
  return (
    <div className="dock-container">

      <a
        href="https://github.com/ShristiSingh065"
        target="_blank"
        rel="noopener noreferrer"
        className="dock github"
      >
        <FaGithub size={30} />
      </a>

      <a
        href="https://www.linkedin.com/in/shristi-singh-85065122a/"
        target="_blank"
        rel="noopener noreferrer"
        className="dock linkedin"
      >
        <FaLinkedin size={30} />
      </a>

      <a
        href="mailto:mahak.0655@gmail.com"
        className="dock gmail"
      >
        <FaEnvelope size={30} />
      </a>

    </div>
  );
}