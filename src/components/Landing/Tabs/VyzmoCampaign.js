import React from "react";
import Tabs from 'react-bootstrap/Tabs';
import Tab from 'react-bootstrap/Tab';
import Campaigns from "./Campaigns";
import AdSets from "./AdSets";
import Ads from "./Ads";
import "./Tabs.css";


const VyzmoCampaign = () => {
  return (
    <div className="home-page">
      <Tabs
        defaultActiveKey="campaigns"
        id="uncontrolled-tab-example"
        className="VyzmoCampaign_Tabs"
      >
        <Tab eventKey="campaigns" title="campaigns">
          <Campaigns />
        </Tab>
        <Tab eventKey="AdSets" title="Ad Sets">
          <AdSets /> 
        </Tab>
        <Tab eventKey="Ads" title="Ads">
          <Ads />
        </Tab>
      </Tabs>
    </div>
  );
};

export default VyzmoCampaign;
