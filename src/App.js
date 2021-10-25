import React, { Fragment } from "react";
import { BrowserRouter } from "react-router-dom";
import Routes from "./Routes";
import "./App.css";
import "./index.css";
import Sidebar from "./components/Sidebar/Sidebar";

function App() {
  return (
    <Fragment>
      <BrowserRouter>
        <div className="wrapper d-flex align-items-stretch">
          <div className="Side_bar_man_wrapper">
            <Sidebar />
          </div>
          <div id="content" className="page-content home-page pt-2">
            <Routes />
          </div>
        </div>
      </BrowserRouter>
    </Fragment>
  );
}

export default App;
