import { Title } from "#shared/ui/Title";
import { clients } from "../config/clients";

/**
 * Компонент Клиенты
 *  @returns String
 */
export const Clients = () => {
  const clientsTitleText = "Our Beloved Client";
  const clientsSubtitleText =
    "Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam.";

  return `
    <div class="clients">
      <div class="container">
        <div class="clients__textContent">
          ${Title({ text: clientsTitleText, extraClasses: ["clients__title"] })}
          <span class="clients__subtitle">${clientsSubtitleText}</span>
        </div>
        <div class="clients__list">
          ${clients
            .map((client) => {
              return `
                ${client.img ? `<a class="clients__item"><img class="clients__img" src=${client.img} alt="Логотип клиента" /></a>` : `<a class="clients__item" href="#!">${client?.name}</a>`}
            `;
            })
            .join(" ")}
          <a class="clients__item clients__item--more-clients" href="#!">more clients</a>
        </div>
      </div>
    </div>
  `;
};
