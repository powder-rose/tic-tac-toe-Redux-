import styles from "./Button.module.css";
import { useStore } from "../useStore";
import { restartGame } from "../actions";

const RestartButton = () => {
  const { dispatch } = useStore();

  return (
    <button onClick={() => dispatch(restartGame())} className={styles["restart-btn"]}>
      Начать сначала
    </button>
  );
};

export default RestartButton;
