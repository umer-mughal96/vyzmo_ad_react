import React from "react";
import Dropdown from "react-bootstrap/Dropdown";
import MaterialDesignSwitch from "../../Switch/Switch";
import CreateCampaignModal from "../CreateCampaign/CreateCampaignModal";
import CampaignsData from "./CampaignsData";
import "./Tabs.css";

const Campaigns = () => {
  return (
    <>
      <div className="table-wrapper">
        <div className="row p-2">
          <div className="col-md-12 col-lg-6 col-xl-4 table-top-left-elements">
            <CreateCampaignModal />
            <div className="btn-group">
              <button type="button" className="btn vyzmo-btn rounded">
                <i className="fas fa-file"></i>
              </button>
              <Dropdown>
                <Dropdown.Toggle
                  className="btn dropdown-toggle dropdown-toggle-split vyzmo-dropdown"
                  id="dropdown-basic"
                >
                  <span className="sr-only"></span>
                </Dropdown.Toggle>

                <Dropdown.Menu>
                  <Dropdown.Item href="#/action-1">A/B Test</Dropdown.Item>
                  <Dropdown.Item href="#/action-2">Import/Export</Dropdown.Item>
                  <Dropdown.Item href="#/action-2">Export all</Dropdown.Item>
                </Dropdown.Menu>
              </Dropdown>
            </div>
            <div className="btn-group">
              <button type="button" className="btn vyzmo-btn rounded">
                <i className="fas fa-pencil-alt pr-3"></i>Edit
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
              <Dropdown>
                <Dropdown.Toggle
                  className="btn dropdown-toggle dropdown-toggle-split vyzmo-dropdown"
                  id="dropdown-basic"
                >
                  <span className="sr-only"></span>
                </Dropdown.Toggle>

                <Dropdown.Menu>
                  <Dropdown.Item href="#/action-1">A/B Test</Dropdown.Item>
                  <Dropdown.Item href="#/action-2">Import/Export</Dropdown.Item>
                  <Dropdown.Item href="#/action-2">Export all</Dropdown.Item>
                </Dropdown.Menu>
              </Dropdown>
            </div>
            <div className="dropdown btn-group">
              <Dropdown>
                <Dropdown.Toggle className="vyzmo-dropdown" id="dropdown-basic">
                  More
                </Dropdown.Toggle>

                <Dropdown.Menu>
                  <Dropdown.Item href="#/action-1">A/B Test</Dropdown.Item>
                  <Dropdown.Item href="#/action-2">Import/Export</Dropdown.Item>
                  <Dropdown.Item href="#/action-2">Export all</Dropdown.Item>
                  <Dropdown.Item href="#/action-2">
                    Customize Export
                  </Dropdown.Item>
                  <Dropdown.Item href="#/action-2">
                    Import Ads in Bulk
                  </Dropdown.Item>
                  <Dropdown.Item href="#/action-2">
                    Download Excel template
                  </Dropdown.Item>
                  <Dropdown.Item href="#/action-2">
                    Automated Rules
                  </Dropdown.Item>
                  <Dropdown.Item href="#/action-2">
                    Create a new rule
                  </Dropdown.Item>
                  <Dropdown.Item href="#/action-2">Manage rules</Dropdown.Item>
                </Dropdown.Menu>
              </Dropdown>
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
          <CampaignsData />
        </div>
      </div>
    </>
  );
};

export default Campaigns;
