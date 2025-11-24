import Neutralino from "@neutralinojs/lib";
import Alpine from "alpinejs";
import "bulma/css/bulma.css";
import "./styles.css";

declare global {
  interface Window {
    Neutralino: typeof Neutralino;
    Alpine: typeof Alpine;
  }
}

window.Neutralino = Neutralino;
window.Alpine = Alpine;

Alpine.start();
Neutralino.init();

Neutralino.events.on("windowClose", () => {
  Neutralino.app.exit();
});
