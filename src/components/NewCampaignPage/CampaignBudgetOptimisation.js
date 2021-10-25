import React, { useState } from "react";
import "./NewCampaignPage.css";

const CampaignBudgetOptimisation = () => {
  const [checked, setChecked] = useState(false);
  const handleChange = () => {
    setChecked(!checked);
  };

  const [showmore, setShowmore] = useState(false);

  return (
    <>
      <div className="box">
        <div className="row">
          <div className="col">
            <h2>Campaign budget optimisation</h2>
          </div>
          <div className="col text-right">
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
        <p>
          Campaign budget optimisation will distribute your budget across ad
          sets to get more results depending on your delivery optimisation
          choices and bid strategy. You can control spending on each ad set.
          <a href="#">Learn more</a>
        </p>
        {checked && (
          <div id="campaign-budget-show-content">
            <h2 className="campaign-budget-heading strategy-bid-Camapign">
              Campaign Budget <i className="fas fa-info-circle pl-1"></i>
            </h2>
            <div className="budget-rate-input">
              <div className="input-wrapper">
                <select name="" id="" className="form-control">
                  <option>Daily Budget</option>
                  <option>Lifetime budget</option>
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
            <span className="Campaign-Budget-subtitle">
              Actual amount spent per day may vary &nbsp;
              <i className="fas fa-info-circle"></i>
            </span>
            <h6 className="strategy-bid-Camapign">Camapign bid strategy</h6>
            <span>Lowest Cost</span>
            <div className="">
              <span className="Campaign-B-m-option-heading" onClick={() => setShowmore(!showmore)}>
                Show more options <i class="fas fa-sort-down"></i>
              </span>
              {showmore && (
                <div className="Campaign-B-m-option">
                  <h6 className="mb-1 pt-2">Ads scheduling</h6>
                  <span>Run ads all the time.</span>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </>
  );
};

export default CampaignBudgetOptimisation;
