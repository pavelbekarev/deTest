/* eslint-disable function-call-argument-newline */
import { api } from "#shared/api/defaultEndpoint";
import { formValidator } from "#shared/lib/plugins/formValidator";
import { ModalManager } from "#shared/lib/plugins/modalManager";
import { ContactForm } from "../ui";

/**
 *
 */
export class ContactFormModel {
  private attrs = {
    form: "[data-js-contactForm]",
    openModal: "[data-js-open-modal]",
    closeModal: "[data-js-close-modal]",
    submitBtn: "[data-js-submit-btn]",
  };

  private form: HTMLFormElement;

  private formFields: any[];

  constructor(formFields: any[]) {
    this.formFields = formFields;
    this.bindEvents();
  }

  private async send(endpoint: string, data: Record<string, string>) {
    try {
      await api.post(endpoint, data);

      ModalManager.getInstance().close("contactForm");
    } catch (e) {
      console.error(e);
    }
  }

  private clearErrors(errors): void {
    errors = {};
    this.form
      .querySelectorAll(".error-message")
      .forEach((element) => element.remove());
  }

  private showErrors(errors): void {
    Object.entries(errors).forEach(([name, error]) => {
      const field = this.form.querySelector(`[name="${name}"]`) as HTMLElement;
      if (!field) {
        return;
      }

      let errorEl: any = field.nextElementSibling as HTMLElement;
      if (!errorEl || !errorEl.classList.contains("error-message")) {
        errorEl = document.createElement("div");
        errorEl.classList.add("error-message");
        field.after(errorEl);
      }

      errorEl.textContent = error;
    });
  }

  private bindEvents() {
    document.addEventListener("click", (e: any) => {
      const openModal = e.target.closest(this.attrs.openModal);
      const closeModal = e.target.closest(this.attrs.closeModal);
      const submitBtn = e.target.closest(this.attrs.submitBtn);

      if (openModal) {
        ModalManager.getInstance().open(
          "contactForm",
          ContactForm({
            data: this.formFields,
            endpoint: "feedback",
          })
        );
        this.form = document.querySelector(this.attrs.form);
      }
      if (closeModal) {
        ModalManager.getInstance().close("contactForm");
      }
      if (submitBtn) {
        const form = document.querySelector(this.attrs.form);

        e.preventDefault();

        // собираем данные из формы
        const formData = new FormData(form);
        const payload: Record<string, string> = {};
        formData.forEach((value, key) => {
          console.debug(key, value);

          payload[key] = String(value);
        });

        const { endpoint } = JSON.parse(submitBtn.dataset.jsSubmitBtn || "{}");

        const errors = formValidator(this.formFields, this.form);

        // Если хоть одно значение не равно null => значит есть невалидные данные.
        if (Object.values(errors).some((item) => item !== null)) {
          console.error("Есть неправильно заполненные поля!", errors);
          this.showErrors(errors);
          setTimeout(() => {
            this.clearErrors(errors);
          }, 3000);
        } else {
          this.send(endpoint, payload);
        }
      }
    });
  }
}
