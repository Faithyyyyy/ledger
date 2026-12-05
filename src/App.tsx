import "./App.css";
import MainPage from "./components/layout-components/mainPage";
import Sidebar from "./components/layout-components/sidebar";

function App() {
  return (
    <>
      <section className="flex">
        <Sidebar />
        <MainPage />
      </section>
    </>
  );
}

export default App;
