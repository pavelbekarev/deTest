import { Button } from "#shared/ui/Button";
import illustration from "../../../../public/assets/illustration.svg";

export const Hero = (): string => {
  return `
    <div class="hero">
      <div class="hero__container">
        <h2 class="hero__title">New Automation Tool for Your Home</h2>
        <p class="hero__subtitle">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Faucibus tristique vulputate ultrices ut mauris tellus at. Posuere sollicitudin odio tellus elit.</p>
        ${Button({ buttonText: "see our project" })}
      </div>
      <img class="hero__img" src=${illustration} />
    </div>
  `;
};
