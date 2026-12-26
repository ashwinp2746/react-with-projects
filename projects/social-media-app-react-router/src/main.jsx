import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import { BrowserRouter } from "react-router-dom";
import PostListProvider from "./store/posts-list-store.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <PostListProvider>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </PostListProvider>
  </StrictMode>,
);
