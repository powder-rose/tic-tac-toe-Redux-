import GameLayout from "./components/GameLayout.jsx";
import "./index.css";
import RestartButton from "./components/RestartButton.jsx";
import { useStore } from "./useStore.js";

const Game = () => {
  const { state } = useStore();

  return (
    <>
      <GameLayout />
      {state.isGameEnded && <RestartButton />}
    </>
  );
};

export default Game;
