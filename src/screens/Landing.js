import React from "react";
import VyzmoCampaign from "../components/Landing/Tabs/VyzmoCampaign";
import LandingHeader from "../components/Landing/LandingHeader";

const Landing = () => {
  return (
    <>
          <div className="container-fluid">
            <LandingHeader />
            <VyzmoCampaign />
          </div>
    </>
  );
};

export default Landing;
