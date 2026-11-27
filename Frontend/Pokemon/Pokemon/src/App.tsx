import "./App.css";
import { PokemonList } from "./presentation/Pages/PokemonList/PokemonList.uc.tsx";
import { PokeGrid } from "./presentation/Components/PokeGrid/PokeGrid.uc.tsx";
import { Layout } from "antd";
import Sider from "antd/es/layout/Sider";
import { Content } from "antd/es/layout/layout";

function App() {

  return (
    <>
      <Layout>
        <Sider>
          <PokemonList />
        </Sider>
        <Content>
          <PokeGrid />
        </Content>
      </Layout>
    </>
  );
}

export default App;
