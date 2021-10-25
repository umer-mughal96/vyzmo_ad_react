import React, { Component } from "react";
import ReactTooltip from "react-tooltip";
import "./Tooltip.css";

export default class Tooltip extends Component {
  constructor(props) {
    super(props);
    this.state = {
      place: "top",
      type: "dark",
      effect: "float",
      condition: false,
    };
  }

  _onClick() {
    this.setState({
      condition: true,
    });
  }

  render() {
    const {} = this.state;
    return (
      <div>
        <i
          data-for="main"
          data-tip={this.props.Tooltip}
          data-iscapture="true"
          className={this.props.className}
          title="Expand"
        ></i>
        <ReactTooltip id="main" className="Vyzmo-tooltip" />
      </div>
    );
  }
}
