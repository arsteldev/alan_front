import "./App.css";
import Main from "./components/Main/Main";
import React from "react";
import { Provider } from "react-redux";
import store from "./STORE/Store";

function App() {
  return (
    <Provider store={store}>
      <Main />
    </Provider>
  );
}

export default App;
