import React, {useState} from "react";
import { Link } from "react-router-dom";
import Tooltip from "../Tooltip/Tooltip";
import "./Sidebar.css";

const Sidebar = () => {
  const [isActive, setActive] = useState("false");
  const ToggleClass = () => {
    setActive(!isActive); 
   };
  return (
    <>
      <nav  id="sidebar" className={isActive ? "sidebar active" : "sidebar "}>
        <ul className="list-unstyled  mb-5">
          <li>
            <Link to="/">
              <span
                className="icon"
              >
                {/* <i className="fas fa-home"></i> */}
              <Tooltip Tooltip="Home" className="fas fa-home" />

              </span>
              <span className="title">Home</span>
            </Link>
          </li>
          <li>
            <a href="#">
              <span
                className="icon"
              >
                {/* <i className="fas fa-bars"></i> */}
              <Tooltip Tooltip="All Tools" className="fas fa-bars" />

              </span>
              <span className="title">All Tools</span>
            </a>
          </li>
          <li>
            <a href="#">
              <span
                className="icon"
              >
                {/* <i className="fas fa-user-circle"></i> */}
              <Tooltip Tooltip="User Name" className="fas fa-user-circle" />

              </span>
              <span className="title">User Name</span>
            </a>
          </li>
          <li>
            <a href="#">
              <span
                className="icon"
              >
                {/* <i className="fas fa-th"></i> */}
              <Tooltip Tooltip="Campaign" className="fas fa-th" />

              </span>
              <span className="title">Campaigns</span>
            </a>
          </li>
        </ul>
        <ul className="list-unstyled  footer-list-items">
          <li>
            <a href="#">
              <span
                className="icon"
              >
                {/* <i className="far fa-cog"></i> */}
              <Tooltip Tooltip="Settings" className="far fa-cog" />

              </span>
              <span className="title">Settings</span>
            </a>
          </li>
          <li>
            <a href="#">
              <span
                className="icon"
              >
                {/* <i className="far fa-bell"></i> */}
              <Tooltip Tooltip="Notifications" className="far fa-bell" />

              </span>
              <span className="title">Notifications</span>
            </a>
          </li>
          <li>
            <a href="#">
              <span
                className="icon"
              >
                {/* <i className="fas fa-search"></i> */}
              <Tooltip Tooltip="Search" className="fas fa-search" />
              </span>
              <span className="title">Search</span>
            </a>
          </li>
          <li>
            <a href="#">
              <span
                className="icon"
              >
                {/* <i className="far fa-question-circle"></i> */}
              <Tooltip Tooltip="Help" className="far fa-question-circle" />
              </span>
              <span className="title">Help</span>
            </a>
          </li>
          <li onClick={ToggleClass}>
            <a className="sidebarCollapse">
              <span className="icon">
                {/* <Tooltip> */}
                {/* <i
                  className="far fa-chevron-circle-right"
                  data-toggle="tooltip"
                  data-placement="right"
                  title="Expand"
                ></i> */}
              <Tooltip Tooltip="Expand" className="far fa-chevron-circle-right" />
              </span>
              <span className="title">Expand</span>
            </a>
          </li>
        </ul>
      </nav>
    </>
  );
};

export default Sidebar;
