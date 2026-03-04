import styles from "./Field.module.css";
import { useStore } from "../useStore";
import { makeMove } from "../actions";

const FieldLayout = () => {
  const { state, dispatch } = useStore();

  return (
    <div className={styles.field}>
      {state.field.map((element, index) => (
        <div key={index} onClick={() => dispatch(makeMove(index))} className={styles["field-item"]}>
          {element}
        </div>
      ))}
    </div>
  );
};

export default FieldLayout;
