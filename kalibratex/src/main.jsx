import React, { useState } from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import Loader from "./components/Loader/Loader";
import "./styles/global.css";

function Root() {
  const [loaded, setLoaded] = useState(false);
  return (
    <>
      {!loaded && <Loader onComplete={() => setLoaded(true)} />}
      <App />
    </>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<Root />);
