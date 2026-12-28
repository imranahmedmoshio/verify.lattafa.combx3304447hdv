import { createRoot } from "react-dom/client";
import { AnimaProvider } from "@animaapp/playground-react-sdk";
import App from "./App";
import "./style.css";

function setAttributes(element: Element, attributes: Record<string, string>) {
  for (const [name, value] of Object.entries(attributes)) {
    try {
      element.setAttribute(name, value);
    } catch {
      // a name the DOM does not accept
    }
  }
}

// The page's <html> and <body> attributes, as in index.html, for hosts that run the app without it.
setAttributes(document.documentElement, { lang: "en" });
setAttributes(document.body, {
  class:
    "geist_a71539c9-module__T19VSG__variable geist_mono_8d43a2aa-module__8Li5zG__variable antialiased",
});

// The page's markup sits directly in <body>, where the site's CSS expects it.
createRoot(document.body).render(
  <AnimaProvider>
    <App />
  </AnimaProvider>,
);
