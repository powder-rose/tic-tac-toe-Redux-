import { Component } from "react";
import { connect } from "react-redux";
import "../index.css"
import React from "react";

class RestartButton extends Component {
  render() {
    const { restartGame } = this.props;

    return (
      <button
        onClick={restartGame}
        className="w-1/2 h-15 rounded-3xl bg-purple-900/10 text-1xl hover:bg-purple-900/20"
      >
        Начать сначала
      </button>
    );
  }
}

const mapDispatchToProps = (dispatch) => ({
  restartGame: () => dispatch({ type: "RESTART_GAME" }),
});

export default connect(null, mapDispatchToProps)(RestartButton);
