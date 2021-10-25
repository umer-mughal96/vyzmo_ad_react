import React from "react";
import Dropdown from "react-bootstrap/Dropdown";
import MaterialDesignSwitch from "../../Switch/Switch";
import CreateCampaignModal from "../CreateCampaign/CreateCampaignModal";
import "./Tabs.css";


const AdSets = () => {
  return (
    <>
      <div className="table-wrapper">
      <div className="row p-2">
          <div className="col-md-12 col-lg-6 col-xl-4 table-top-left-elements">
            <CreateCampaignModal />
            <div className="btn-group">
              <button type="button" className="btn mr-1">
                <i className="fas fa-file"></i>
              </button>
              <button
                type="button"
                className="btn dropdown-toggle dropdown-toggle-split"
                data-toggle="dropdown"
                aria-haspopup="true"
                aria-expanded="false"
              >
                <span className="sr-only">Toggle Dropdown</span>
              </button>
              <div className="dropdown-menu">
                <a className="dropdown-item" href="#">
                  Action
                </a>
                <a className="dropdown-item" href="#">
                  Another action
                </a>
                <a className="dropdown-item" href="#">
                  Something else here
                </a>
                <div className="dropdown-divider"></div>
                <a className="dropdown-item" href="#">
                  Separated link
                </a>
              </div>
            </div>
            <div className="btn-group">
              <button type="button" className="btn mr-1">
                <i className="fas fa-pencil-alt pr-3"></i>Edit
              </button>
              <button
                type="button"
                className="btn dropdown-toggle dropdown-toggle-split"
                data-toggle="dropdown"
                aria-haspopup="true"
                aria-expanded="false"
              >
                <span className="sr-only">Toggle Dropdown</span>
              </button>
              <div className="dropdown-menu">
                <a className="dropdown-item" href="#">
                  Action
                </a>
                <a className="dropdown-item" href="#">
                  Another action
                </a>
                <a className="dropdown-item" href="#">
                  Something else here
                </a>
                <div className="dropdown-divider"></div>
                <a className="dropdown-item" href="#">
                  Separated link
                </a>
              </div>
            </div>
            <div className="dropdown btn-group">
              <button
                className="btn dropdown-toggle"
                type="button"
                id="dropdownMenuButton"
                data-toggle="dropdown"
                aria-haspopup="true"
                aria-expanded="false"
              >
                More
              </button>
              <div
                className="dropdown-menu"
                aria-labelledby="dropdownMenuButton"
              >
                <a className="dropdown-item" href="#">
                  A/B Test
                </a>
                <h6 className="dropdown-subtitle">Import/Export</h6>
                <a className="dropdown-item" href="#">
                  Export all
                </a>
                <a className="dropdown-item" href="#">
                  Customize Export
                </a>
                <a className="dropdown-item" href="#">
                  Import Ads in Bulk
                </a>
                <a className="dropdown-item" href="#">
                  Download Excel template
                </a>
                <h6 className="dropdown-subtitle">Automated Rules</h6>
                <a className="dropdown-item" href="#">
                  Create a new rule
                </a>
                <a className="dropdown-item" href="#">
                  Manage rules
                </a>
              </div>
            </div>
          </div>
          <div className="col-md-12 col-lg-6 col-xl-8 table-top-right-elements">
            <div className="Switch-button-wrapper">
              <span>View Setup </span>
              <MaterialDesignSwitch />
            </div>
            <div className="Tab-dropdown">
              <Dropdown>
                <Dropdown.Toggle className="vyzmo-dropdown" id="dropdown-basic">
                  Columns:Performance
                </Dropdown.Toggle>

                <Dropdown.Menu>
                  <Dropdown.Item href="#/action-1">Performance</Dropdown.Item>
                  <Dropdown.Item href="#/action-2">Setup</Dropdown.Item>
                  <Dropdown.Item href="#/action-3">Delivery</Dropdown.Item>
                  <Dropdown.Item href="#/action-4">Engagement</Dropdown.Item>
                  <Dropdown.Item href="#/action-5">
                    SetupVideo Engagement
                  </Dropdown.Item>
                  <Dropdown.Item href="#/action-6">
                    App Engagement
                  </Dropdown.Item>
                  <Dropdown.Item href="#/action-7">
                    Carousel Engagement
                  </Dropdown.Item>
                  <Dropdown.Item href="#/action-8">
                    Performance and Clicks
                  </Dropdown.Item>
                  <Dropdown.Item href="#/action-9">Cross-device</Dropdown.Item>
                  <Dropdown.Item href="#/action-10">
                    Offline Conversions
                  </Dropdown.Item>
                  <Dropdown.Item href="#/action-11">
                    Targeting and Creative
                  </Dropdown.Item>
                </Dropdown.Menu>
              </Dropdown>
            </div>
            <div className="Tab-dropdown">
              <Dropdown>
                <Dropdown.Toggle className="vyzmo-dropdown" id="dropdown-basic">
                  Breakdown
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
            <div className="Tab-dropdown">
              <Dropdown>
                <Dropdown.Toggle className="vyzmo-dropdown" id="dropdown-basic">
                  Reports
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
        <div className="table-responsive">
          <table id="datatable" className="table table-bordered table-striped">
            <thead>
              <tr>
                <th scope="col">
                  <div className="form-check">
                    <input
                      type="checkbox"
                      className="form-check-input custom-checkbox"
                      id="exampleCheck1"
                    />
                    <label
                      className="form-check-label"
                      htmlFor="exampleCheck1"
                    ></label>
                  </div>
                </th>
                <th scope="col"></th>
                <th scope="col">Campaign name</th>
                <th scope="col">Results</th>
                <th scope="col">Reach</th>
                <th scope="col">Impressions</th>
                <th scope="col">Cost per result</th>
                <th scope="col">Amount spent</th>
                <th scope="col">Ends</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row">
                  <div className="form-check">
                    <input
                      type="checkbox"
                      className="form-check-input custom-checkbox"
                      id="exampleCheck1"
                    />
                    <label
                      className="form-check-label"
                      htmlFor="exampleCheck1"
                    ></label>
                  </div>
                </th>
                <td>
                  <MaterialDesignSwitch />
                </td>
                <td className="link">New campaign</td>
                <td>Website purchase</td>
                <td>1,703</td>
                <td>1,704</td>
                <td>Per purchase</td>
                <td>Rs9,644.00</td>
                <td>Ongoing</td>
              </tr>
              <tr className="footer-row">
                <th scope="row" colSpan="2"></th>
                <td className="result">
                  <i className="fas fa-angle-right pr-4"></i>Result from 3
                  Comapigns<i className="fas fa-info-circle pl-1"></i>
                </td>
                <td>Multiple Conversions</td>
                <td className="result">20,074</td>
                <td className="result">20,432</td>
                <td>Multiple Conversions</td>
                <td className="result">Rs99,836.42</td>
                <td></td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
};

export default AdSets;
