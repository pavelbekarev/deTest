import { Card } from "#features/Card";
import { Title } from "#shared/ui/Title";
import { cards } from "../config/cards";

export const Works = () => {
  const worksTitleText = "What we do to help our client grow in digital era,";

  return `
    <div class="works">
      <div class="container works__container">
        ${Title({ text: worksTitleText, extraClasses: ["works__title"] })}
        <div class="works__cards">
          ${
            cards
              .map((card) => {
                return `
                  <div class="works__item">
                    ${Card(card)}
                  </div>
                `;
              })
              .join(" ") // .join(" ") для того, чтобы убрать запятую между карточками
          } 
        </div>
      </div>
    </div>
  `;
};
