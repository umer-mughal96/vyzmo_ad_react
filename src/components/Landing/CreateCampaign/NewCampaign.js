import React from "react";

const NewCampaign = () => {
  return (
    <>
      <h3 className="mb-0">Choose a campaign Objective</h3>
      <a href="#" className="link">
        Learn more
      </a>
      <div className="row pt-4">
        <div className="col-md-4">
          <h6>Awareness</h6>
          <div className="form-check">
            <input
              className="form-check-input"
              type="radio"
              name="exampleRadios"
              id="Brand"
              value="option1"
              checked
            />
            <label className="form-check-label" for="Brand">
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
              id="Generation"
              value="option1"
              checked
            />
            <label className="form-check-label" for="Generation">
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
              id="Catalogue"
              value="option1"
              checked
            />
            <label className="form-check-label" for="Catalogue">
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
            <label className="form-check-label" for="StoreTraffic">
              Store Traffic
            </label>
          </div>
        </div>
        <div className="col-md-12 text-center">
          <div className="announcement-icon-wrap">
            <i className="fas fa-bullhorn"></i>
          </div>
          <h4>Brand Awareness</h4>
          <p>Show your ads to people who are most likely to remember them</p>
        </div>
      </div>
    </>
  );
};

export default NewCampaign;
