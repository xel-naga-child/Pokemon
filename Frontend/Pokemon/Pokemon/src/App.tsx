import "./App.css";
import { PokemonList } from "./presentation/Pages/PokemonList/PokemonList.uc.tsx";
import { PokeGrid } from "./presentation/Components/PokeGrid/PokeGrid.uc.tsx";

function App() {

  return (
    <>
      <PokemonList />
      <PokeGrid />
    </>
  );
}

export default App;
