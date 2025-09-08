/* eslint-disable array-bracket-spacing */
import "./style.ts";

function domReady() {
  return new Promise((resolve: any) => {
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", resolve);
    } else {
      resolve();
    }
  });
}

Promise.all([domReady()])
  .then(() =>
    document.addEventListener("submit", (e) => {
      e.preventDefault();
    })
  )
  .catch((error) => {
    throw new Error(error);
  });
