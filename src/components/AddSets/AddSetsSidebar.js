import React, { useEffect } from "react";
import { Link } from "react-router-dom";
 
const AddSetsSidebar = () => {
  let pathname = window.location.pathname;
  useEffect(() => {
      pathname = window.location.pathname;
  }, [window.location.pathname]);

  return (
    <>
        <ul className="list-unstyled">
          <li className={`${pathname.match('/newcampaign') ? 'active' : ''}`}>
            <Link to="./newcampaign">
              <i className="fas fa-folder"></i>New campaign{" "}
              <i className="fas fa-ellipsis-h"></i>
            </Link>
          </li>
          <li className={`${pathname.match('/adset') ? 'active' : ''}`}>
            <Link to="/adset">
              <i className="fas fa-th-large"></i>New Ad Set{" "}
              <i className="fas fa-ellipsis-h"></i>
            </Link>
          </li>
          <li className={`${pathname.match('/newad') ? 'active' : ''}`}>
            <Link to="/newAd">
              <i className="fal fa-window"></i>New Ad
              <i className="fas fa-ellipsis-h"></i>
            </Link>
          </li>
        </ul>
    </>
  );
};

export default AddSetsSidebar;
