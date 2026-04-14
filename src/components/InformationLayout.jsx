import { Component } from "react";
import { connect } from "react-redux";
import React from "react";
import "../index.css"

class InformationLayout extends Component {
  render() {
    const { isDraw, isGameEnded, currentPlayer } = this.props;

    if (isDraw) return <h1 className="text-2xl font-bold">Ничья</h1>;
    if (isGameEnded) return <h1 className="text-2xl font-bold">{`Победа: ${currentPlayer}`}</h1>;
    return <h1 className="text-2xl font-bold">{`Ходит: ${currentPlayer}`}</h1>;
  }
}

const mapStateToProps = (state) => ({
  isDraw: state.isDraw,
  isGameEnded: state.isGameEnded,
  currentPlayer: state.currentPlayer,
});

export default connect(mapStateToProps)(InformationLayout);
