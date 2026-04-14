import { Component } from "react";
import Information from "./Information";
import Field from "./Field";
import React from "react";

class GameLayout extends Component {
  render() {
    return (
      <>
        <Information />
        <Field />
      </>
    );
  }
}

export default GameLayout;
