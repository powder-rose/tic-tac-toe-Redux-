import { useStore } from "../useStore.js";

const InformationLayout = () => {
  const { state } = useStore();

  if (state.isDraw) return <h1>Ничья</h1>;
  if (state.isGameEnded) return <h1>{`Победа: ${state.currentPlayer}`}</h1>;
  return <h1>{`Ходит: ${state.currentPlayer}`}</h1>;
};


export default InformationLayout;
