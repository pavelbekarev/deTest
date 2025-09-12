import { Button } from "#shared/ui/Button";
import { Title } from "#shared/ui/Title";
import closeIcon from "../../../../public/assets/x-lg.svg";
import type { IContactForm } from "#entities/ContactForm";

/**
 *  Верстка формы обратной связи
 *  @returns {String}
 */
export const ContactForm = (cfg: IContactForm): string => {
  return `
    <form data-js-contactForm="" class="contactForm">
      ${Title({ text: "SEND US MESSAGE", extraClasses: ["title--contactForm"] })}
      ${cfg.data
        .map(
          (item: any, key: number) => `
        <div class="contactForm__field">
          <label class="contactForm__label" for="${item.name}">${item.label}</label>
          <input class="contactForm__input" id="${item.name}" name="${item.name}" type="${item.type}" placeholder="${item.placeholder}"  />
        </div>  
      `
        )
        .join(" ")}

      <img class="closeBtn" data-js-close-modal src=${closeIcon} />
      ${Button({
        buttonText: "SUBMIT",
        extraClasses: ["contactForm__submitBtn"],
        extraAttrs: [
          {
            name: "data-js-submit-btn",
            value: `${JSON.stringify({ endpoint: cfg.endpoint, method: cfg.method })}`,
          },
        ],
      })}
    </form>
  `;
};
