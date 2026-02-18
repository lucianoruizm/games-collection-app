import GameContextProvider from "./contexts/GameContextProvider";
import FiltersContextProvider from "./contexts/FiltersContextProvider";

const AppProviders = ({ children }) => {
  return (
    <FiltersContextProvider>
      <GameContextProvider>
        {children}
      </GameContextProvider>
    </FiltersContextProvider>
  );
};

export default AppProviders;