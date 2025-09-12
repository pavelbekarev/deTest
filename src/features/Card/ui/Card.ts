import { ArrowForward } from "#shared/ui/ArrowForward";
import type { CardData } from "../interface/CardData";

/**
 *  Компонент Карточки
 *  @returns String
 */
export const Card = (cardData: CardData) => {
  return `
    <div class="card">
      <img class="card__img" src=${cardData?.img} alt="Изображение для карточки" />
      <h2 class="card__title">
        ${cardData?.title}
      </h2>
      <p class="card__subtitle">
        ${cardData?.subtitle}
      </p>
      <a data-js-card-btn class="card__btn" href="#!">Learn more ${ArrowForward("var(--colorBlueGray)")}</a>
    </div>
  `;
};
