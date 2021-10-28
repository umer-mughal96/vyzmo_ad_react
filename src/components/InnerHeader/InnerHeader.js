import React, {useState} from "react";
import { Link } from "react-router-dom";
import MaterialDesignSwitch from "../../components/Switch/Switch";

const InnerHeader = () => {
    const [innerSidebars, setInnerSidebars] = useState(false);

    const handleShow = () => setInnerSidebars(true);
    const handleClose = () => setInnerSidebars(false);
  return (
    <>
      <header className="inner-page-header">
        <div className="header-top-content">
          <div className="custom-breadcrumb">
            <button
              onClick={() => handleShow(!handleClose)}
              className="btn custom-btn campaign-structure-btn admanagersidebar-collapse mr-1"
            >
              <i className="fas fa-book"></i>
            </button>
            <Link to="/newcampaign" className="active">
              <span className="pr-1 fas fa-folder"></span>New campaign
            </Link>
            <i className="far fa-chevron-right right-arrow px-2"></i>
            <Link to="/adset">
              <i className="fas fa-th-large pr-1"></i>Ad Set
            </Link>
            <i className="far fa-chevron-right right-arrow px-2"></i>
            <Link to="/newAd">
              <i className="fal fa-window pr-1"></i>Ad
            </Link>
          </div>
          <div className="in-draft">
            <span>In draft</span>
            <MaterialDesignSwitch />
            <div className="dropdown">
              <button
                className="btn custom-btn dropdown-toggle"
                type="button"
                id="dropdownMenuButton"
                data-toggle="dropdown"
                aria-haspopup="true"
                aria-expanded="false"
              >
                <i className="fas fa-ellipsis-h"></i>
              </button>
              <div
                className="dropdown-menu"
                aria-labelledby="dropdownMenuButton"
              >
                <a className="dropdown-item" href="#">
                  Quickly Duplicate
                </a>
                <a className="dropdown-item" href="#">
                  {" "}
                  Duplicate
                </a>
                <a className="dropdown-item" href="#">
                  Copy
                </a>
                <a className="dropdown-item" href="#">
                  Paste
                </a>
                <a className="dropdown-item" href="#">
                  Delete
                </a>
              </div>
            </div>
          </div>
        </div>
        <div className="col-md-12 text-center">
          <button className="btn vyzmo-btn">
            <i className="far fa-pencil-alt pr-2"></i>Edit
          </button>{" "}
          &nbsp;
          <button className="btn vyzmo-btn">
            <i className="fas fa-eye pr-2"></i>Review
          </button>
        </div>
      </header>
    </>
  );
};

export default InnerHeader;
