import React from "react";
import Button from "../Button/Button";
import Dropdown from "react-bootstrap/Dropdown";

const LandingHeader = () => {
  return (
    <>
      <div className="LandingHeader">
        <button
          type="button "
          id=""
          className="sidebarCollapse btn my-2 d-block d-sm-block d-md-block d-lg-none d-xl-none"
        >
          <i className="fa fa-bars"></i>
        </button>
        <div className="row">
          <div className="col-md-12 col-lg-4 col-xl-5 pb-2">
            <div className="campaigns-dropdown">
              <h1 className="pr-2">campaigns</h1>
              <select name="" id="">
                <option value="">ss(432659367463273)</option>
              </select>
            </div>
          </div>
          <div className="col-md-12 col-lg-8 col-xl-7 pb-2">
            <div className="drafts-review">
              <span>Updated just now</span>
              <button className="btn vyzmo-btn">
                <i className="fas fa-sync-alt"></i>
              </button>
              <Button name="Discard Drafts" />
              <Button name="Review and publish" />
              <div className="dropdown btn-group">
                <Dropdown>
                  <Dropdown.Toggle
                    className="vyzmo-dropdown"
                    id="dropdown-basic"
                  >
                    <i className="fas fa-ellipsis-h"></i>
                  </Dropdown.Toggle>

                  <Dropdown.Menu>
                    <Dropdown.Item href="#/action-1">
                      Reset Ads Manager
                    </Dropdown.Item>
                    <Dropdown.Item href="#/action-2">
                      Keyboard shortcuts
                    </Dropdown.Item>
                  </Dropdown.Menu>
                </Dropdown>
              </div>
            </div>
          </div>
          <div className="col-md-12 col-lg-7 col-xl-8 pb-2">
            <form action="">
              <div className="search-field-wrap">
                <i className="fas fa-search"></i>
                <input
                  type="search"
                  name=""
                  id=""
                  className="form-control"
                  placeholder="Search and filter"
                />
              </div>
            </form>
          </div>
          <div className="col-md-12 col-lg-5 col-xl-4 pb-2">
            <Dropdown>
              <Dropdown.Toggle className="vyzmo-dropdown" id="dropdown-basic">
                Maximum:10 July 2019-30 July 2021
              </Dropdown.Toggle>

              <Dropdown.Menu className="vyzmo-dropdown-menu">
                <Dropdown.Item href="#/action-1">
                  Maximum:10 July 2019-30 July 2021
                </Dropdown.Item>
                <Dropdown.Item href="#/action-2">
                  Maximum:10 July 2019-30 July 2021
                </Dropdown.Item>
                <Dropdown.Item href="#/action-3">
                  Maximum:10 July 2019-30 July 2021
                </Dropdown.Item>
              </Dropdown.Menu>
            </Dropdown>
          </div>
        </div>
      </div>
    </>
  );
};

export default LandingHeader;
