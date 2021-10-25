import React from "react";
import { Link } from "react-router-dom";
import AddSetsSidebar from "../../components/AddSets/AddSetsSidebar";
import AdmanagerSidebar from "../../components/AddSets/AdmanagerSidebar";
import MaterialDesignSwitch from "../../components/Switch/Switch"

const NewAd = () => {
  return (
    <>
      <div className="wrapper d-flex align-items-stretch">
        <div className="active admanager-sidebar">
          <AdmanagerSidebar />
        </div>
        <div className="campaign-structure">
          <AddSetsSidebar />
        </div>
        <div id="content" className="page-content new-campaign add-sets ad">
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
                <button className="btn">
                  <i className="far fa-pencil-alt pr-2"></i>Edit
                </button>
                <button className="btn">
                  <i className="fas fa-eye pr-2"></i>Review
                </button>
              </div>
            </header>
            <div className="inner-content">
              <div className="row">
                <div className="col-md-12 col-lg-5 col-xl-5 pb-2 pt-3 inner-main">
                  <div className="box">
                    <h2 className="pb-3">Ad name</h2>
                    <div className="create-template-input-wrapper">
                      <input
                        type="text"
                        name=""
                        id=""
                        placeholder="New ad"
                        className="form-control"
                      />
                      <a href="#">Create Template</a>
                    </div>
                  </div>
                  <div className="box">
                    <h2>Identity</h2>
                    <h6 className="pt-2">Vyzmo Page</h6>
                    <select name="" id="" className="form-control">
                      <option value="" hidden>
                        Vyzmo Page
                      </option>
                      <option value=""></option>
                      <option value=""></option>
                      <option value=""></option>
                    </select>
                    <h6 className="pt-3">Instagram Account</h6>
                    <div className="account-selection">
                      <div className="dropdown">
                        <button
                          type="button"
                          className="btn  dropdown-toggle"
                          data-toggle="dropdown"
                        >
                          Use Selected Page
                        </button>
                        <div className="dropdown-menu">
                          <h5 className="dropdown-header">Dropdown header</h5>
                          <a className="dropdown-item" href="#">
                            Link 1
                          </a>
                          <a className="dropdown-item" href="#">
                            Link 2
                          </a>
                          <a className="dropdown-item" href="#">
                            Link 3
                          </a>
                          <h5 className="dropdown-header">Dropdown header</h5>
                          <a className="dropdown-item" href="#">
                            Another link
                          </a>
                        </div>
                      </div>
                      <div>
                        <span>OR</span>
                      </div>
                      <div>
                        <button className="btn">Connect account</button>
                      </div>
                    </div>
                  </div>
                  <div className="box">
                    <div className="ad-setup">
                      <h2>Ad Setup</h2>
                      <select name="" id="" className="form-control">
                        <option value="" hidden>
                          Create Ad
                        </option>
                        <option value=""></option>
                        <option value=""></option>
                        <option value=""></option>
                      </select>
                      <h6 className="mb-1 pt-2">Format</h6>
                      <span>Choose how you'd like to structure your ad.</span>
                      <div className="radio-buttons pt-4">
                        <div className="form-check">
                          <input
                            className="form-check-input"
                            type="radio"
                            name="exampleRadios"
                            id="exampleRadios1"
                            value="option1"
                            checked=""
                          />
                          <label className="form-check-label" for="exampleRadios1">
                            Single image or video
                            <p>
                              One image or video, or a slideshow with multiple
                              images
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
                            checked=""
                          />
                          <label className="form-check-label" for="exampleRadios1">
                            Carousel
                            <p>Two or more scrollable images or videos.</p>
                          </label>
                        </div>
                        <div className="form-check">
                          <input
                            className="form-check-input"
                            type="radio"
                            name="exampleRadios"
                            id="exampleRadios1"
                            value="option1"
                            checked=""
                          />
                          <label className="form-check-label" for="exampleRadios1">
                            Collection
                            <p>
                              A group of items that opens into a full screen
                              mobile experience
                            </p>
                          </label>
                        </div>
                      </div>
                      <div className="box-footer">
                        <h6 className="pt-3">Full-screen mobile experience</h6>
                        <div className="form-check">
                          <input
                            type="checkbox"
                            className="form-check-input custom-checkbox"
                            id="instant-experience-input"
                            onclick="full_screen_mobile_exp()"
                          />
                          <label className="form-check-label" for="exampleCheck1">
                            Add an Instant Experience
                          </label>
                        </div>
                        <div id="instantexperienceshow" className="pt-2 pb-1">
                          <div className="dropdown btn-group pb-2">
                            <button
                              className="btn dropdown-toggle"
                              type="button"
                              id="dropdownMenuButton"
                              data-toggle="dropdown"
                              aria-haspopup="true"
                              aria-expanded="false"
                            >
                              Choose a template
                            </button>
                            <div
                              className="dropdown-menu"
                              aria-labelledby="dropdownMenuButton"
                              x-placement="bottom-start"
                              style={{position: "absolute", transform: "translate3d(0px, 38px, 0px); top: 0px", left: "0px", willChange: "transform"}}
                            >
                              <a className="dropdown-item" href="#">
                                Action
                              </a>
                              <a className="dropdown-item" href="#">
                                Another action
                              </a>
                              <a className="dropdown-item" href="#">
                                Something else here
                              </a>
                            </div>
                          </div>
                          <select name="" id="" className="form-control ">
                            <option value="" hidden>
                              Search for an existing Instant Experience
                            </option>
                            <option value="">1</option>
                            <option value="">2</option>
                            <option value="">3</option>
                          </select>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="box">
                    <h2>Ad creative</h2>
                    <p className="mb-0">
                      Select the media, text and destination for your ad. You
                      can also customise your media and text for each placement.
                    </p>
                    <a href="#">Learn more</a>
                    <h6 className="pt-4">Media</h6>
                    <div className="dropdown btn-group">
                      <button
                        type="button"
                        className="btn  dropdown-toggle"
                        data-toggle="dropdown"
                      >
                        Add Media
                      </button>
                      <div className="dropdown-menu">
                        <a className="dropdown-item" href="#">
                          <i className="far fa-image pr-2"></i>Add image
                        </a>
                        <a className="dropdown-item" href="#">
                          <i className="fab fa-youtube pr-2"></i>Add video
                        </a>
                      </div>
                    </div>

                    <button className="btn">Create Video</button>
                    <h6 className="pt-4">Primary Text</h6>
                    <form action="">
                      <textarea
                        name=""
                        id=""
                        cols="30"
                        rows="2"
                        className="form-control"
                        placeholder="Tell people what your ad is about"
                      ></textarea>
                    </form>
                    <div className="py-2">
                      <button className="btn ">Add Options</button>
                    </div>
                    <h6 className="pt-4">
                      Headline <span className="grey-text pl-2">Optional</span>
                    </h6>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Write a short headline"
                    />
                    <div className="py-2">
                      <button className="btn ">Add Options</button>
                    </div>
                  </div>
                  <div className="box">
                    <h2>Tracking</h2>
                    <p className="mb-0">
                      Track event data sets that contain the conversions your ad
                      might motivate. The dataset that contains the conversion
                      selected for the ad account will be tracked by default.
                    </p>
                    <h6>Website Events</h6>
                    <h6>App Events</h6>
                    <h6>Offline events</h6>

                    <h6>
                      URL Parameters <span className="grey-text">Optional</span>
                    </h6>
                    <input
                      type="text"
                      placeholder="key1=value1&key2=value2"
                      className="form-control"
                    />
                    <a href="#">Build a URL Parameter</a>
                  </div>
                </div>
                <div className="col-md-12 col-lg-7 col-xl-7 pt-3">
                  <div className="right-sidebar">
                    <div className="box verify-changes-box">
                      <div className="verify-changes">
                        <div id="accordion" className="accordion">
                          <div className="card">
                            <div className="card-header" id="headingOne">
                              <h5 className="">
                                <button
                                  className="btn btn-link collapsed"
                                  data-toggle="collapse"
                                  data-target="#collapseOne"
                                  aria-expanded="false"
                                  aria-controls="collapseOne"
                                >
                                  Verifying your changes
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
                                <div className="verify-changes-content">
                                  <div>
                                    <p>
                                      Enter the website URL field for your ad.
                                      (#2061015){" "}
                                    </p>
                                    <button className="btn custom-btn">
                                      Edit Ad
                                    </button>
                                  </div>
                                  <div className="dropdown">
                                    <button
                                      type="button"
                                      className="btn  dropdown-toggle"
                                      data-toggle="dropdown"
                                    >
                                      <i className="fas fa-ellipsis-h"></i>
                                    </button>
                                    <div className="dropdown-menu">
                                      <a className="dropdown-item" href="#">
                                        Give Feedback
                                      </a>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="box">
                      <div className="preview">
                        <label className="switch">
                          <input
                            type="checkbox"
                            id="preview"
                            onclick="preview_sec()"
                          />
                          <span className="slider round"></span>
                          <span id="previewmessage">Preview on</span>
                        </label>
                        <div
                          id="previewcontent"
                          className="pt-2 pb-1 preview-content"
                        >
                          <div className="preview-subheader">
                            <div>
                              <h2>13 Placements</h2>
                            </div>
                            <div>
                              <button className="btn">View More Variations</button>
                              <div className="dropdown btn-group">
                                <button
                                  className="btn dropdown-toggle"
                                  type="button"
                                  id="dropdownMenuButton"
                                  data-toggle="dropdown"
                                  aria-haspopup="true"
                                  aria-expanded="false"
                                >
                                  <i className="far fa-external-link"></i>
                                </button>
                                <div
                                  className="dropdown-menu"
                                  aria-labelledby="dropdownMenuButton"
                                  x-placement="bottom-start"
                                //   style="position: absolute; transform: translate3d(0px, 38px, 0px); top: 0px; left: 0px; will-change: transform;"
                                style={{position: "absolute", transform: "translate3d(0px, 38px, 0px); top: 0px", left: "0px", willChange: "transform"}}
                                >
                                  <h6>Share previews</h6>
                                  <a className="dropdown-item" href="#">
                                    <i className="fas fa-link pr-2"></i>Share a link
                                  </a>
                                  <div className="dropdown-divider"></div>
                                  <h6>Preview on device</h6>
                                  <a className="dropdown-item" href="#">
                                    Send notification to Vyzmo
                                  </a>
                                </div>
                              </div>
                            </div>
                          </div>
                          <div className="preview-inner-content mt-2">
                            <div className="row">
                              <div className="col-md-12 col-lg-7 col-xl-7">
                                <div className="tab-content" id="pills-tabContent">
                                  <div
                                    className="tab-pane fade show active"
                                    id="fb-feed"
                                    role="tabpanel"
                                    aria-labelledby="pills-fb-tab"
                                  >
                                    <div className="tab-inner-content">
                                      <div className="tab-content-header">
                                        <div>
                                          <i className="fab fa-Vyzmo fa-2x"></i>
                                        </div>
                                        <div className="pl-2">
                                          <h2 className="mb-0">Vyzmo</h2>
                                          <span>Feeds</span>
                                        </div>
                                      </div>
                                      <div className="tab-preview">
                                        <h2>Please select media for your ad</h2>
                                      </div>
                                    </div>
                                  </div>
                                  <div
                                    className="tab-pane fade"
                                    id="insta-feed"
                                    role="tabpanel"
                                    aria-labelledby="pills-insta-feed-tab"
                                  >
                                    <div className="tab-inner-content">
                                      <div className="tab-content-header">
                                        <div>
                                          <i className="fab fa-instagram fa-2x"></i>
                                        </div>
                                        <div className="pl-2">
                                          <h2 className="mb-0">Instagram</h2>
                                          <span>Feeds</span>
                                        </div>
                                      </div>
                                      <div className="tab-preview">
                                        <h2>Please select media for your ad</h2>
                                      </div>
                                    </div>
                                  </div>
                                  <div
                                    className="tab-pane fade"
                                    id="fb-marketplace"
                                    role="tabpanel"
                                    aria-labelledby="pills-fb-marketplace-tab"
                                  >
                                    <div className="tab-inner-content">
                                      <div className="tab-content-header">
                                        <div>
                                          <i className="fab fa-Vyzmo fa-2x"></i>
                                        </div>
                                        <div className="pl-2">
                                          <h2 className="mb-0">Vyzmo</h2>
                                          <span>Feeds</span>
                                        </div>
                                      </div>
                                      <div className="tab-preview">
                                        <h2>Please select media for your ad</h2>
                                      </div>
                                    </div>
                                  </div>
                                  <div
                                    className="tab-pane fade"
                                    id="fb-stories"
                                    role="tabpanel"
                                    aria-labelledby="pills-fb-stories-tab"
                                  >
                                    Hi
                                  </div>
                                  <div
                                    className="tab-pane fade"
                                    id="insta-stories"
                                    role="tabpanel"
                                    aria-labelledby="pills-insta-stories-tab"
                                  >
                                    Hello
                                  </div>
                                  <div
                                    className="tab-pane fade"
                                    id="messenger-stories"
                                    role="tabpanel"
                                    aria-labelledby="pills-messenger-stories-tab"
                                  >
                                    Hi
                                  </div>
                                </div>
                              </div>
                              <div className="col-md-12 col-lg-5 col-xl-5">
                                <div className="tabs-area">
                                  <div className="feeds">
                                    <h2>Feeds</h2>
                                    <ul
                                      className="nav nav-pills mb-3"
                                      id="pills-tab"
                                      role="tablist"
                                    >
                                      <li className="nav-item" role="presentation">
                                        <a
                                          className="nav-link"
                                          id="pills-fb-tab"
                                          data-toggle="pill"
                                          href="#fb-feed"
                                          role="tab"
                                          aria-controls="pills-home"
                                          aria-selected="true"
                                        >
                                          <i className="fab fa-Vyzmo"></i>
                                        </a>
                                      </li>
                                      <li className="nav-item" role="presentation">
                                        <a
                                          className="nav-link"
                                          id="pills-insta-feed-tab"
                                          data-toggle="pill"
                                          href="#insta-feed"
                                          role="tab"
                                          aria-controls="pills-profile"
                                          aria-selected="false"
                                        >
                                          <i className="fab fa-instagram"></i>
                                        </a>
                                      </li>
                                      <li className="nav-item" role="presentation">
                                        <a
                                          className="nav-link"
                                          id="pills-fb-marketplace-tab"
                                          data-toggle="pill"
                                          href="#fb-marketplace"
                                          role="tab"
                                          aria-controls="pills-contact"
                                          aria-selected="false"
                                        >
                                          <i className="fab fa-Vyzmo"></i>
                                        </a>
                                      </li>
                                    </ul>
                                  </div>
                                  <div className="stories-n-reels">
                                    <h2>Stories and Reels</h2>
                                    <ul
                                      className="nav nav-pills mb-3"
                                      id="pills-tab"
                                      role="tablist"
                                    >
                                      <li className="nav-item" role="presentation">
                                        <a
                                          className="nav-link"
                                          id="pills-fb-stories-tab"
                                          data-toggle="pill"
                                          href="#fb-stories"
                                          role="tab"
                                          aria-controls="pills-home"
                                          aria-selected="true"
                                        >
                                          <i className="fab fa-Vyzmo"></i>
                                        </a>
                                      </li>
                                      <li className="nav-item" role="presentation">
                                        <a
                                          className="nav-link"
                                          id="pills-insta-stories-tab"
                                          data-toggle="pill"
                                          href="#insta-stories"
                                          role="tab"
                                          aria-controls="pills-profile"
                                          aria-selected="false"
                                        >
                                          <i className="fab fa-instagram"></i>
                                        </a>
                                      </li>
                                      <li className="nav-item" role="presentation">
                                        <a
                                          className="nav-link"
                                          id="pills-messenger-stories-tab"
                                          data-toggle="pill"
                                          href="#messenger-stories"
                                          role="tab"
                                          aria-controls="pills-contact"
                                          aria-selected="false"
                                        >
                                          <i className="fab fa-Vyzmo-messenger"></i>
                                        </a>
                                      </li>
                                    </ul>
                                  </div>
                                  <div className="in-stream">
                                    <h2>In Stream</h2>
                                    <ul
                                      className="nav nav-pills mb-3"
                                      id="pills-tab"
                                      role="tablist"
                                    >
                                      <li className="nav-item" role="presentation">
                                        <a
                                          className="nav-link"
                                          id="pills-home-tab"
                                          data-toggle="pill"
                                          href="#pills-home"
                                          role="tab"
                                          aria-controls="pills-home"
                                          aria-selected="true"
                                        >
                                          <i className="fab fa-Vyzmo"></i>
                                        </a>
                                      </li>
                                      <li className="nav-item" role="presentation">
                                        <a
                                          className="nav-link"
                                          id="pills-profile-tab"
                                          data-toggle="pill"
                                          href="#pills-profile"
                                          role="tab"
                                          aria-controls="pills-profile"
                                          aria-selected="false"
                                        >
                                          <i className="fab fa-instagram"></i>
                                        </a>
                                      </li>
                                    </ul>
                                  </div>
                                  <div className="search">
                                    <h2>Search</h2>
                                    <ul
                                      className="nav nav-pills mb-3"
                                      id="pills-tab"
                                      role="tablist"
                                    >
                                      <li className="nav-item" role="presentation">
                                        <a
                                          className="nav-link"
                                          id="pills-home-tab"
                                          data-toggle="pill"
                                          href="#pills-home"
                                          role="tab"
                                          aria-controls="pills-home"
                                          aria-selected="true"
                                        >
                                          <i className="fab fa-Vyzmo"></i>
                                        </a>
                                      </li>
                                    </ul>
                                  </div>
                                  <div className="search">
                                    <h2>In-article</h2>
                                    <ul
                                      className="nav nav-pills mb-3"
                                      id="pills-tab"
                                      role="tablist"
                                    >
                                      <li className="nav-item" role="presentation">
                                        <a
                                          className="nav-link"
                                          id="pills-home-tab"
                                          data-toggle="pill"
                                          href="#pills-home"
                                          role="tab"
                                          aria-controls="pills-home"
                                          aria-selected="true"
                                        >
                                          <i className="fab fa-Vyzmo"></i>
                                        </a>
                                      </li>
                                    </ul>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <footer>
            <p>
              By clicking the "Publish" button, you agree to Vyzmo's{" "}
              <a href="#">Terms and Advertising Guidelines.</a>
            </p>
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
                <Link to="/newcampaign" className="btn custom-btn">
                  Back
                </Link>
                <a
                  href="#"
                  className="btn success-btn"
                  data-toggle="modal"
                  data-target="#exampleModal"
                >
                  Publish
                </a>
              </div>
            </div>
          </footer>
        </div>
      </div>
    </>
  );
};

export default NewAd;
