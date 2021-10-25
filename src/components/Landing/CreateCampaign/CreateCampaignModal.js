import React, { useState } from "react";
import Tabs from "react-bootstrap/Tabs";
import Tab from "react-bootstrap/Tab";
import Modal from "react-bootstrap/Modal";
import { Link } from "react-router-dom";
import NewCampaign from "./NewCampaign";
import ExistingCampaign from "./ExistingCampaign";
import "./CreateCampaign.css";



const CreateCampaignModal = () => {
  const [show, setShow] = useState(false);

  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);
  return (
    <>
      <button onClick={handleShow} className="btn vyzmo-btn">Create</button>
      <Modal
        show={show}
        onHide={handleClose}
        backdrop="static"
        keyboard={false}
        animation={true}
        aria-labelledby="contained-modal-title-vcenter"
        centered
        size="lg"
      >
        <Modal.Body className="campaign-popup">
          <Tabs
            defaultActiveKey="home"
            transition={false}
            id="noanim-tab-example"
            className="mb-3 nav-tabs"
          >
            <Tab eventKey="home" title="Create New Campaign">
              <NewCampaign />
            </Tab>
            <Tab eventKey="profile" title="Use existing Campaign">
              <ExistingCampaign />
            </Tab>
          </Tabs>
        </Modal.Body>
        <Modal.Footer>
          <button className="btn vyzmo-btn" onClick={handleClose}>
            Close
          </button>
          <Link to="/newcampaign" className="btn vyzmo-btn">Continue</Link>
        </Modal.Footer>
      </Modal>
    </>
  );
};

export default CreateCampaignModal;
