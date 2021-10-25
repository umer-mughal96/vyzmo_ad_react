import React from "react";
import "./AddSet.css"

const AdmanagerSidebar = () => {
  return (
    <>
      <nav className="active admanager-sidebar">
        <ul className="list-unstyled components mb-5">
          <li className="active">
            <a data-toggle="modal" data-target="#closecampaign">
              <span
                className="far fa-times"
                data-placement="right"
                title="Close"
                data-toggle="tooltip"
              ></span>
            </a>
          </li>
          <li>
            <a href="#">
              <span
                className="far fa-chart-bar"
                data-toggle="tooltip"
                data-placement="right"
                title="See charts"
              ></span>
            </a>
          </li>
          <li>
            <a href="#">
              <span
                className="fas fa-pencil-alt"
                data-toggle="tooltip"
                data-placement="right"
                title="Edit"
              ></span>
            </a>
          </li>
          <li>
            <a href="#">
              <span
                className="fas fa-clock"
                data-toggle="tooltip"
                data-placement="right"
                title="See history"
              ></span>
            </a>
          </li>
        </ul>
      </nav>
    </>
  );
};

export default AdmanagerSidebar;
