import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import JapaneseHome from "../app/page";
import EnglishHome from "../app/en/page";
import "../app/globals.css";

const locale = window.location.pathname.endsWith("/en/") ? "en" : "ja";
const Page = locale === "en" ? EnglishHome : JapaneseHome;

document.documentElement.lang = locale;

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Page />
  </StrictMode>,
);
