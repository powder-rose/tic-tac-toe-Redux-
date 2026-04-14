import { Component } from "react";
import { connect } from "react-redux";
import GameLayout from "./components/GameLayout";
import RestartButton from "./components/RestartButton";
import React from "react";

class Game extends Component {
  render() {
    const { isGameEnded } = this.props;

    return (
      <div className="flex justify-center items-center gap-4 flex-wrap w-100">
        <GameLayout />
        {isGameEnded && <RestartButton />}
      </div>
    );
  }
}

const mapStateToProps = (state) => ({
  isGameEnded: state.isGameEnded,
});

export default connect(mapStateToProps)(Game);

