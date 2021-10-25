import React, { useState } from "react";
import "./NewCampaignPage.css";

const AbTest = () => {
  const [checked, setChecked] = useState(false);
  const handleChange = () => {
    setChecked(!checked);
  };
  return (
    <>
      <div className="box">
        <div className="row">
          <div className="col abtest-header">
            <div className="abtest-heading">
              <h2>A/B Test</h2>
            </div>
            <div className="abtestswitch">
              <span>{checked ? "On" : "Off"}</span> &nbsp;
              <label className="switch">
                <input
                  type="checkbox"
                  checked={checked}
                  id="campaign-budget-show"
                  onChange={handleChange}
                />
                <span className="slider round"></span>
              </label>
            </div>
          </div>
        </div>
        <p>
          Try different images, ad text, audiences and more to see which one
          performs best. <a href="#">Learn more</a>
        </p>
        {checked && (
          <div id="ab-test-show-content">
            <p>
              <i className="fas fa-lightbulb"></i> This campaign will be version
              A in your A/B test. After you've published this campaign, you'll
              be prompted to edit a duplicate version to test against it.
            </p>
          </div>
        )}
      </div>
    </>
  );
};

export default AbTest;
