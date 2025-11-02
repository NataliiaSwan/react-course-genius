import "./App.css";
import HelloWorld from "./components/HelloWorld";
import MyClassComponent from "../src/components/MyClassComponent.jsx";
import List from "../src/components/List.jsx";
import Counter from "../src/components/Counter.jsx";

function App() {
  return (
    <>
      <div className="App">
        <header className="App-header"></header>
        <HelloWorld />
        <MyClassComponent />
        <Counter />
        <List />
      </div>
    </>
  );
}

export default App;
