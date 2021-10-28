import React, { useState } from "react";
import "./NewAd.css";

const AdPreview = () => {
  const [checked, setChecked] = useState(false);
  const handleChange = () => {
    setChecked(!checked);
  };
  return (
    <>
      <div className="AdPreview-wrapper">
        <div className="vyzmo-preview-add-box">
              <div className="vyzmo-preview-header">
                <div className="abtestswitch">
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
                <div className="vyzmo-preview-header-buttons">
                  <button className="btn vyzmo-btn">Share <i class="fas fa-sort-down"></i></button> &nbsp;
                  <button className="btn vyzmo-btn"><i class="fas fa-expand-alt"></i> Advanced Preview</button>
                </div>
              </div>
            {checked && (
              <div className="AdPreview-view-box">
                <div className="AdPreview-view-box-row">
                    <div className="AdPreview-view-box-colum">
                        <div className="view-Feeds-header">
                            <div className="view-Feeds-icons">
                                <img src="assets/images/Vyzmo-logo.png" alt="" />
                            </div>
                            <div className="AdPreview-feed-icon-headings">
                                <small>Vyzmo</small>
                                <h6>Feeds</h6>
                            </div>
                        </div>
                        <div className="AdPreview-media-wrapper">
                            <div className="AdPreview-media-img">
                                <img src="assets/images/img1.jpg" />
                            </div>
                        </div>
                    </div>
                    <div className="AdPreview-view-box-colum">
                        <div className="Feeds-colum-gallery">
                            <div className="Feeds-colum-gallery-item">
                                <img src="assets/images/img1.jpg" />
                            </div>
                            <div className="Feeds-colum-gallery-item">
                                <img src="assets/images/img1.jpg" />
                            </div>
                            <div className="Feeds-colum-gallery-item">
                                <img src="assets/images/img1.jpg" />
                            </div>
                            <div className="Feeds-colum-gallery-item">
                                <img src="assets/images/img1.jpg" />
                            </div>
                            <div className="Feeds-colum-gallery-item">
                                <img src="assets/images/img1.jpg" />
                            </div>
                        </div>
                    </div>
                </div>
              </div>
            )}
        </div>
      </div>
    </>
  );
};

export default AdPreview;
