import { Component } from "react";
import { connect } from "react-redux";
import "../index.css";
import React from "react";

class FieldLayout extends Component {
  render() {
    const { field, makeMove } = this.props;

    return (
      <div className="flex flex-wrap w-100 h-100 items-center justify-center text-3xl">
        {field.map((element, index) => (
          <div
            key={index}
            onClick={() => makeMove(index)}
            className="flex flex-wrap shrink-0 text-center justify-center m-2 bg-gray-700/10 rounded-lg items-center size-1/4"
          >
            {element}
          </div>
        ))}
      </div>
    );
  }
}

const mapStateToProps = (state) => ({
  field: state.field,
});

const mapDispatchToProps = (dispatch) => ({
  makeMove: (index) => dispatch({ type: "MAKE_MOVE", payload: index }),
});

export default connect(mapStateToProps, mapDispatchToProps)(FieldLayout);
