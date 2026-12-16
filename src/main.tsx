import { render } from "preact";
import { App } from "./app/App.tsx";

// The app scrolls to verses itself; the browser's restore would fight it on reload.
history.scrollRestoration = "manual";

render(<App />, document.getElementById("app")!);
