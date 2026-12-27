import { hydrateRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App, { preload } from "./App";
import "./index.css";
const list = JSON.parse(document.getElementById("catalogue")!.textContent!);
preload(location.pathname, list).then(() => {
  hydrateRoot(
    document.getElementById("root")!,
    <BrowserRouter>
      <App services={list} />
    </BrowserRouter>,
  );
});
