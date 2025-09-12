import burgerImg from "../../../../../public/assets/iconBurger.svg";

// TODO: Можно еще добавить массив ссылок, чтобы вместо бургера отображать навигацию
export const Header = (logoImg: any, menu?: any[]): string => {
  return `
    <header class="header">
      <div class="header__container">
        <img class="logo" src=${logoImg} alt="Иконка логотипа" />
        <img class="burger" src=${burgerImg} data-js-burger-btn />
      </div>
    </header>
  `;
};
