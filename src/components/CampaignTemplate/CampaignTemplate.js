import { useEffect, useRef, useState } from "react"
import Modal from "react-bootstrap/Modal";
import "./CampaignTemplate.css";

const CampaignTemplate = () => {
  const [show, setShow] = useState(false);

  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);
  // End Modal states

  // const [addComponentModal, setAddComponentModal] = useState(false);

  const [existingTemplateModal, setExistingTemplateModal] = useState(false);
  // Outeside
  const ref = useRef()

  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const checkIfClickedOutside = e => {
      // If the menu is open and the clicked target is not within the menu,
      // then close the menu
      if (isMenuOpen && ref.current && !ref.current.contains(e.target)) {
        setIsMenuOpen(false)
      }
    }

    document.addEventListener("mousedown", checkIfClickedOutside)

    return () => {
      // Cleanup the event listener
      document.removeEventListener("mousedown", checkIfClickedOutside)
    }
  }, [isMenuOpen])

  // OutSide



  return (
    <>
      <span onClick={handleShow}>Create Template</span>

      <Modal
        show={show}
        onHide={handleClose}
        className="myclass"
      >
        <Modal.Header closeButton>
          <h6 className="vyzmo-modal-title">Campaign name</h6>
        </Modal.Header>
        <Modal.Body className="vyzmo-modal-body">
          <p>
            Name your campaigns consistently by creating a template based on
            your naming convention. Campaign names will update automatically to
            match your current campaign settings.
          </p>
          <p>Template</p>
          <div className="templete-box">
            <div className="add-component-modal-wrapper">
              <button
                className="btn ad_component_btn"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
              >
                <i class="fas fa-plus"></i>&nbsp; Add component
              </button>
              {/* show Add component modal*/}
              {isMenuOpen && (
                <div className="campaign-inner-button-modal add_component_modal" ref={ref}>
                  <ul>
                    <li className="Campaigns-Fields-Inner-Modal-wrapper">
                      Campaigns fields <i class="fas fa-angle-right"></i>
                      <ul className="Campaigns-Fields-Inner-Modal">
                        <li>Campaigns budget</li>
                        <li>Objective</li>
                      </ul>
                    </li>
                    <li>Open text fields</li>
                    <li>Custom fields</li>
                  </ul>
                </div>
              )}
            </div>
            {/* show Add component modal*/}
            <div className="existing_template_box">
              <button
                className="btn existing_template"
                onClick={() => setExistingTemplateModal(!existingTemplateModal)}
              >
                Choose existing template
              </button>
              {existingTemplateModal && (
                <div className="existing-template-modal campaign-inner-button-modal ">
                  <ul>
                    <li>Custom templete 1</li>
                    <li>Custom templete 2</li>
                  </ul>
                </div>
              )}
            </div>
          </div>
        </Modal.Body>
        <Modal.Footer>
          <button className="btn vyzmo-btn" onClick={handleClose}>
            Close
          </button>
          <button className="btn vyzmo-btn" style={{ opacity: "0.3" }}>
            Save
          </button>
        </Modal.Footer>
      </Modal>
    </>
  );
};

export default CampaignTemplate;
