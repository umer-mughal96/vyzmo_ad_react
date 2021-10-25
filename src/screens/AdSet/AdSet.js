import React, { useState } from "react";
import { Link } from "react-router-dom";
import AddSetsSidebar from "../../components/AddSets/AddSetsSidebar";
import AdmanagerSidebar from "../../components/AddSets/AdmanagerSidebar";
import MaterialDesignSwitch from "../../components/Switch/Switch";
import "../../components/Landing/CreateCampaign/CreateCampaign.css";
import "./AdSet.css";

const AdSet = () => {
  const [toggle, setToggle] = useState(false);
  return (
    <>
      <div className="wrapper d-flex align-items-stretch">
        <div className="active admanager-sidebar">
          <AdmanagerSidebar />
        </div>
        <div className="campaign-structure">
          <AddSetsSidebar />
        </div>
        <div id="content" className="page-content new-campaign add-sets">
          <div className="container-fluid">
            <button
              type="button "
              id=""
              className="sidebarCollapse btn btn-primary my-2 d-block d-sm-block d-md-block d-lg-none d-xl-none"
            >
              <i className="fa fa-bars"></i>
            </button>
            <header>
              <div className="header-top-content">
                <div>
                  <button
                    href=""
                    className="btn custom-btn campaign-structure-btn admanagersidebar-collapse"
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
                <div className="col-md-12 col-lg-8 col-xl-8 pb-2 pt-3">
                  <div className="box">
                    <h2 className="pb-3">Ad set name</h2>
                    <div className="create-template-input-wrapper">
                      <input
                        type="text"
                        name=""
                        id=""
                        placeholder="New Ad Set"
                        className="form-control"
                      />
                      <a href="#">Create Template</a>
                    </div>
                  </div>
                  <div className="box">
                    <div className="row">
                      <div className="col">
                        <h2>Dynamic creative</h2>
                      </div>
                      <div className="col creative-switch-btn">
                        <span>on/off</span> &nbsp;
                        <MaterialDesignSwitch />
                      </div>
                    </div>
                    <p>
                      Provide creative elements, such as images and headlines,
                      and we'll automatically generate combinations optimised
                      for your audience. Variations may include different
                      formats or templates based on one or more elements.
                      <a href="#">Learn more</a>
                    </p>
                  </div>
                  <div className="box">
                    <h2>Budget & schedule</h2>
                    <h6>
                      Actual amount spent per day may vary
                      <i className="fas fa-info-circle pl-1"></i>
                    </h6>
                    <div className="budget-rate-input">
                      <div className="input-wrapper">
                        <select name="" id="" className="form-control">
                          <option value="" hidden="">
                            Daily Budget
                          </option>
                          <option value="">
                            social issues election or politics lorem ipsum
                          </option>
                          <option value="">Choose a campaign</option>
                          <option value="">Choose a campaign</option>
                          <option value="">Choose a campaign</option>
                          <option value="">Choose a campaign</option>
                        </select>
                      </div>
                      <div className="input-wrapper">
                        <input
                          type="text"
                          className="form-control"
                          placeholder="Rs525.00"
                        />
                      </div>
                    </div>
                    <h6 className="pt-3">
                      Schedule <i className="fas fa-info-circle"></i>
                    </h6>
                    <h6 className="pt-2">Start date</h6>
                    <div className="schedule">
                      <div className="schedule-input-row">
                        <div className="schedule-input-collum">
                          <input
                            type="date"
                            name=""
                            id=""
                            className="form-control"
                          />
                        </div>
                        <div className="schedule-input-collum">
                          <input
                            type="time"
                            name=""
                            id=""
                            className="form-control"
                          />
                        </div>
                      </div>
                      <h6 className="pt-4">
                        End<span className="pl-2 grey-text">Optional</span>
                      </h6>
                      <label>
                        <input type="checkbox" className="" />
                        &nbsp;
                        <span>Set an end date</span>
                      </label>
                      <div
                        id="schedule-end-date-time"
                        className="pt-2 pb-1 schedule"
                      >
                        <div className="schedule-input-row">
                          <div className="schedule-input-collum">
                            <input
                              type="date"
                              name=""
                              id=""
                              className="form-control"
                            />
                          </div>
                          <div className="schedule-input-collum">
                            <input
                              type="time"
                              name=""
                              id=""
                              className="form-control"
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="box-footer">
                      <a
                        data-toggle="collapse"
                        href="#scheduleshowmore"
                        role="button"
                        aria-expanded="false"
                        aria-controls="collapseExample"
                      >
                        Show more options
                      </a>
                      <div className="collapse" id="scheduleshowmore">
                        <h6 className="mb-1 pt-2">Ads scheduling</h6>
                        <span>Run ads all the time.</span>
                      </div>
                    </div>
                  </div>
                  <div className="box">
                    <div className="placements">
                      <h2>Placements</h2>
                      <div className="form-check">
                        <input
                          className="form-check-input"
                          type="radio"
                          name="exampleRadios"
                          id="exampleRadios1"
                          value="option1"
                          checked
                        />
                        <label
                          className="form-check-label"
                          for="exampleRadios1"
                        >
                          Automatic placements (recommended)
                          <p className="">
                            Use automatic placements to maximise your budget and
                            help show your ads to more people. Vyzmo's delivery
                            system will allocate your ad set's budget across
                            multiple placements based on where they're likely to
                            perform best.
                          </p>
                        </label>
                      </div>
                      <div className="form-check">
                        <input
                          className="form-check-input"
                          type="radio"
                          name="exampleRadios"
                          id="exampleRadios1"
                          value="option1"
                          checked
                        />
                        <label
                          className="form-check-label"
                          for="exampleRadios1"
                        >
                          Manual placements
                          <p className="">
                            Manually choose the places to show your ad. The more
                            placements you select, the more opportunities you'll
                            have to reach your target audience and achieve your
                            business goals.
                          </p>
                        </label>
                      </div>
                      <a
                        data-toggle="collapse"
                        href="#placementsshowmore"
                        role="button"
                        aria-expanded="false"
                        aria-controls=""
                      >
                        Show more options
                      </a>
                      <div className="collapse" id="placementsshowmore">
                        <div className="">
                          <h6 className="pt-4">Brand safety</h6>
                          <p className="">
                            Prevent your ads from appearing within or alongside
                            content that's not conducive to your brand. Manage
                            in <a href="#">brand safety controls</a>
                          </p>
                          <div>
                            <h6 className="pt-4">Inventory filter</h6>
                            <ul>
                              <li>
                                Vyzmo in-stream videos, Vyzmo Instant Articles
                                and Instagram IGTV: Standard inventory
                              </li>
                              <li>Audience Network: Standard inventory</li>
                            </ul>
                            <a href="#" className="edit-link">
                              <i className="fas fa-pencil-alt pr-1"></i>Edit
                            </a>
                            <h6 className="pt-4">Block Lists</h6>
                            <span>None selected</span>
                            <h6 className="pt-4">Content type exclusions</h6>
                            <span>None selected</span>

                            <h6 className="pt-4">In-stream topic exclusions</h6>
                            <span>None selected</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="box">
                    <h2>Optimisation and delivery</h2>

                    <>
                      <h6 className="pt-4">Optimisation for ad delivery</h6>
                      <span>Ad recall lift</span>
                      <div className="mb-4">
                        <h6 className="pt-4">Cost control</h6>
                        <span>
                          Vyzmo will aim to get the most ad recall lift and
                          spend your entire budget.
                        </span>
                      </div>
                    </>

                    <div className="box-footer">
                      <span onClick={() => setToggle(!toggle)}>
                        Show more options
                      </span>
                      {toggle && (
                        <div >
                          <h6 className="mt-4">When you are charged</h6>
                          <span>Impression</span>
                          <h6 className="mt-4">Delivery type</h6>
                          <span>Standard</span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
                <div className="col-md-12 col-lg-4 col-xl-4 pt-3">
                  <div className="right-sidebar">
                    <div className="box">
                      <h2 className="pb-3">Performance may be affected</h2>
                      <p>
                        Evolving changes related to how Vyzmo can process data
                        may affect your ad set's delivery and performance.
                      </p>
                      <div id="accordion" className="accordion">
                        <div className="card">
                          <div className="card-header" id="headingOne">
                            <h5 className="">
                              <button
                                className="btn btn-link"
                                data-toggle="collapse"
                                data-target="#collapseOne"
                                aria-expanded="true"
                                aria-controls="collapseOne"
                              >
                                ePrivacy Directive
                              </button>
                            </h5>
                          </div>
                          <div
                            id="collapseOne"
                            className="collapse"
                            aria-labelledby="headingOne"
                            data-parent="#accordion"
                          >
                            <div className="card-body">
                              <p>
                                We've updated our privacy controls for people in
                                the European Region to align our products with
                                evolving regional privacy guidance. As people
                                use these controls to limit how Vyzmo processes
                                their data, your ad set's delivery and
                                performance may be affected.{" "}
                                <a href="#">Learn more</a>
                              </p>
                              <p>
                                This may affect your ad set because of your
                                selections:
                              </p>
                              <ul>
                                <li>
                                  Audience location. <a href="#">Edit</a>
                                </li>
                              </ul>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="box">
                      <h2 className="pb-3">Audience definition</h2>
                      <div className="audience-definition pb-3">
                        <div>
                          <img src="assets/images/meter.png" alt="" />
                        </div>
                        <div>
                          <p>Your audience selection is fairly broad.</p>
                        </div>
                      </div>
                      <div className="box-footer">
                        <span>
                          Potential reach: 45,000,000 people{" "}
                          <i className="fas fa-info-circle"></i>
                        </span>
                        <p>
                          Estimates may vary significantly as people opt out of
                          tracking on iOS 14.5 or use other data controls on
                          Vyzmo.
                        </p>
                      </div>
                    </div>
                    <div className="box">
                      <div className="daily-result">
                        <h2>Estimated daily results</h2>
                        <span>
                          Reach <i className="fas fa-info-circle"></i>
                        </span>
                        <br />
                        <span>31K-90K</span>
                        <div className="progress mb-3">
                          <div
                            className="progress-bar"
                            role="progressbar"
                            aria-valuenow="70"
                            aria-valuemin="0"
                            aria-valuemax="100"
                            style={{ width: "70%" }}
                          >
                            <span className="sr-only">70% Complete</span>
                          </div>
                        </div>
                        <div className="box-footer">
                          <p className="">
                            The accuracy of estimates is based on factors such
                            as past campaign data, the budget you entered,
                            market data, targeting criteria and ad placements.
                            Numbers are provided to give you an idea of
                            performance for your budget, but are only estimates
                            and don't guarantee results.
                          </p>
                          <a href="#">Were these estimates helpful?</a>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <footer>
            <div className="footer-content">
              <div>
                <button
                  className="btn"
                  data-toggle="modal"
                  data-target="#closecampaign"
                >
                  close
                </button>
              </div>
              <div>
                <Link to="/newcampaign" className="btn vyzmo-btn">
                  Back
                </Link>{" "}
                &nbsp;
                <Link to="/newad" className="btn vyzmo-btn">
                  Next
                </Link>
              </div>
            </div>
          </footer>
        </div>
      </div>
    </>
  );
};

export default AdSet;
