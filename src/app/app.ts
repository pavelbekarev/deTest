/* eslint-disable promise/catch-or-return */
/* eslint-disable promise/always-return */
/* eslint-disable array-bracket-spacing */
import { ContactFormModel } from "#features/ContactForm/model/index";
import { defaultFormFields } from "#shared/config/defaultFormFields.ts";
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

Promise.all([domReady()]).then(() => {
  document.addEventListener("submit", (e) => {
    e.preventDefault();
  });

  // ModalManager.getInstance().open(ContactForm());
  new ContactFormModel(defaultFormFields);
});
