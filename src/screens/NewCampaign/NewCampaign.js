import React, { useState } from "react";
import { Link } from "react-router-dom";
import AddSetsSidebar from "../../components/AddSets/AddSetsSidebar";
import AdmanagerSidebar from "../../components/AddSets/AdmanagerSidebar";
import CampaignTemplate from "../../components/CampaignTemplate/CampaignTemplate";
import MaterialDesignSwitch from "../../components/Switch/Switch";
import AbTest from "../../components/NewCampaignPage/AbTest";
import "./NewCampaign.css";
import CampaignBudgetOptimisation from "../../components/NewCampaignPage/CampaignBudgetOptimisation";

const NewCampaign = () => {
  const [innerSidebars, setInnerSidebars] = useState(true);
  const [newCampaign, setNewCampaign] = useState({
    campaignName: "",
    rollNo: "",
  });



  return (
    <>
      <div className="wrapper d-flex align-items-stretch">
        {innerSidebars && (
          <>
            <div className="active admanager-sidebar">
              <AdmanagerSidebar />
            </div>
            <div className="campaign-structure">
              <AddSetsSidebar />
            </div>
          </>
        )}
        <div id="content" className="page-content new-campaign">
          <div className="container-fluid new-campaign">
            <button
              type="button "
              id=""
              className="sidebarCollapse btn btn-primary my-2 d-block d-sm-block d-md-block d-lg-none d-xl-none"
            >
              <i className="fa fa-bars"></i>
            </button>
            <header className="inner-page-header">
              <div className="header-top-content">
                <div className="custom-breadcrumb">
                  <button
                    onClick={() => setInnerSidebars(!innerSidebars)}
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
            <div className="inner-content">
              <div className="row">
                <div className="col-md-12 col-lg-12 col-xl-8 pt-3">
                  <div className="box">
                    <h2 className="pb-3">Campaign name</h2>
                    <div className="create-template-input-wrapper">
                      <input
                        type="text"
                        placeholder="New campaign"
                        className="form-control"
                        // name='campaignName'
                        onChange={(e) => setNewCampaign(e.target.value)}
                        value={newCampaign.campaignName}
                      />
                      <CampaignTemplate />
                    </div>
                  </div>
                  <div className="box">
                    <h2>Special and categories</h2>
                    <p>
                      You're required to declare if your ads are related to
                      credit, employment or housing opportunities, or related to
                      social issues, elections or politics.
                      <a href="#">Learn more</a>
                    </p>
                    <select name="" id="" className="form-control">
                      <option value="" hidden>
                        No categories declared
                      </option>
                      <option value="">
                        <h2>social issues election or politics</h2>
                        <p>lorem ipsum</p>
                      </option>
                      <option value="">Choose a campaign</option>
                      <option value="">Choose a campaign</option>
                      <option value="">Choose a campaign</option>
                      <option value="">Choose a campaign</option>
                    </select>
                  </div>
                  <div className="box campaign-details">
                    <h2>Campaign Details</h2>
                    <h3>Buying Type</h3>
                    <select name="" id="" className="form-control">
                      <option value="" hidden>
                        Auction
                      </option>
                      <option value="">
                        <h2>social issues election or politics</h2>
                        <p>lorem ipsum</p>
                      </option>
                      <option value="">Action</option>
                      <option value="">Action</option>
                      <option value="">Action</option>
                      <option value="">Action</option>
                    </select>
                    <h3 className="mb-0 pt-4 pb-2">Campaign objective</h3>
                    <div className="row">
                      <div className="col-md-4">
                        <h6>Awareness</h6>
                        <div className="form-check">
                          <input
                            className="form-check-input"
                            type="radio"
                            name="exampleRadios"
                            id="BrandAwareness"
                            value="option1"
                            checked
                          />
                          <label
                            className="form-check-label"
                            for="BrandAwareness"
                          >
                            Brand Awareness
                          </label>
                        </div>
                        <div className="form-check">
                          <input
                            className="form-check-input"
                            type="radio"
                            name="exampleRadios"
                            id="Reach"
                            value="option1"
                            checked
                          />
                          <label className="form-check-label" for="Reach">
                            Reach
                          </label>
                        </div>
                      </div>
                      <div className="col-md-4">
                        <h6>Consideration</h6>
                        <div className="form-check">
                          <input
                            className="form-check-input"
                            type="radio"
                            name="exampleRadios"
                            id="Traffic"
                            value="option1"
                            checked
                          />
                          <label className="form-check-label" for="Traffic">
                            Traffic
                          </label>
                        </div>
                        <div className="form-check">
                          <input
                            className="form-check-input"
                            type="radio"
                            name="exampleRadios"
                            id="Engagement"
                            value="option1"
                            checked
                          />
                          <label className="form-check-label" for="Engagement">
                            Engagement
                          </label>
                        </div>
                        <div className="form-check">
                          <input
                            className="form-check-input"
                            type="radio"
                            name="exampleRadios"
                            id="AppInstalls"
                            value="option1"
                            checked
                          />
                          <label className="form-check-label" for="AppInstalls">
                            App Installs
                          </label>
                        </div>
                        <div className="form-check">
                          <input
                            className="form-check-input"
                            type="radio"
                            name="exampleRadios"
                            id="VideoViews"
                            value="option1"
                            checked
                          />
                          <label className="form-check-label" for="VideoViews">
                            Video Views
                          </label>
                        </div>
                        <div className="form-check">
                          <input
                            className="form-check-input"
                            type="radio"
                            name="exampleRadios"
                            id="LeadGeneration"
                            value="option1"
                            checked
                          />
                          <label
                            className="form-check-label"
                            for="LeadGeneration"
                          >
                            Lead Generation
                          </label>
                        </div>
                        <div className="form-check">
                          <input
                            className="form-check-input"
                            type="radio"
                            name="exampleRadios"
                            id="Messages"
                            value="option1"
                            checked
                          />
                          <label className="form-check-label" for="Messages">
                            Messages
                          </label>
                        </div>
                      </div>
                      <div className="col-md-4">
                        <h6>Conversion</h6>
                        <div className="form-check">
                          <input
                            className="form-check-input"
                            type="radio"
                            name="exampleRadios"
                            id="Conversions"
                            value="option1"
                            checked
                          />
                          <label className="form-check-label" for="Conversions">
                            Conversions
                          </label>
                        </div>
                        <div className="form-check">
                          <input
                            className="form-check-input"
                            type="radio"
                            name="exampleRadios"
                            id="CatalogueSales"
                            value="option1"
                            checked
                          />
                          <label
                            className="form-check-label"
                            for="CatalogueSales"
                          >
                            Catalogue Sales
                          </label>
                        </div>
                        <div className="form-check">
                          <input
                            className="form-check-input"
                            type="radio"
                            name="exampleRadios"
                            id="StoreTraffic"
                            value="option1"
                            checked
                          />
                          <label
                            className="form-check-label"
                            for="StoreTraffic"
                          >
                            Store Traffic
                          </label>
                        </div>
                      </div>
                      <div className="col-md-12 text-center">
                        <div className="announcement-icon-wrap">
                          <i className="fas fa-bullhorn"></i>
                        </div>
                        <h4>Brand Awareness</h4>
                        <p>
                          Show your ads to people who are most likely to
                          remember them
                        </p>
                      </div>
                      <div className="col-md-12">
                        <span>Show more options</span>
                        <div>
                          <div className="campaign-spend-limit">
                            <span>Campaign spending limit</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <AbTest />
                  <CampaignBudgetOptimisation />
                </div>
              </div>
            </div>
            <footer>
              <div className="footer-content">
                <div>
                  <button
                    className="btn vyzmo-btn"
                    // data-toggle="modal"
                    // data-target="#closecampaign"
                  >
                    close
                  </button>
                </div>
                <div>
                  <Link to="/adset" className="btn vyzmo-btn">
                    Next
                  </Link>
                </div>
              </div>
            </footer>
          </div>
        </div>
      </div>
    </>
  );
};

export default NewCampaign;
