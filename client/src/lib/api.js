import axios from "axios";
import { demoAdapter } from "./demoBackend";

const configuredBase = (import.meta.env.VITE_API_BASE_URL || "").replace(/\/+$/, "");

// GitHub Pages can only host static files, so production builds without an
// explicit backend URL run against the built-in browser demo backend.
// Set VITE_API_BASE_URL at build time to talk to a real Express server.
export const IS_DEMO_MODE =
  import.meta.env.VITE_DEMO_MODE === "true" ||
  (import.meta.env.PROD &&
    !configuredBase &&
    import.meta.env.VITE_DEMO_MODE !== "false");

export const API_BASE_URL = IS_DEMO_MODE
  ? ""
  : configuredBase || "http://localhost:5002";

if (IS_DEMO_MODE) {
  axios.defaults.adapter = demoAdapter;
}
axios.defaults.baseURL = API_BASE_URL;

// Resolve files served from client/public while respecting Vite's base path.
export const assetUrl = (path = "") =>
  `${import.meta.env.BASE_URL}${String(path).replace(/^\/+/, "")}`;

// Resolve uploaded/static files returned by either the demo or real backend.
export const resolveFileUrl = (fileUrl) => {
  if (!fileUrl) return "#";
  if (/^(https?:|data:|blob:)/i.test(fileUrl)) return fileUrl;
  if (IS_DEMO_MODE) return assetUrl(fileUrl);
  return `${API_BASE_URL}/${String(fileUrl).replace(/^\/+/, "")}`;
};
