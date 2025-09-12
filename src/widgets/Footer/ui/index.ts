import { ContactForm } from "#features/ContactForm";
import { ModalManager } from "#shared/lib/plugins/modalManager";
import { Button } from "#shared/ui/Button";
import { Title } from "#shared/ui/Title";
import logo from "../../../../public/assets/footerLogo.svg";

export const Footer = () => {
  const footerTitleText = "Intersted to woek with our team?";
  const footerSubtitleText =
    "Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam.";

  return `
    <footer class="footer">
      <div class="footer__container">
        <div class="footer__content">
          <div class="footer__top">
            <div class="footer__left">
              ${Title({ text: footerTitleText, extraClasses: ["footer__title"] })}
              <p class="subtitle footer__text">${footerSubtitleText}</p>
            </div>
            <div class="footer__right">
              ${Button({ buttonText: "Let’s Talk", extraClasses: ["footer__btn"], extraAttrs: [{ name: "data-js-open-modal", value: "" }] })}
            </div>
          </div>
          <span class="footer__horizontalLine"></span>
          <div class="footer__bottom">
            <div class="footer__column">
              <div class="footer__contactInfo">
                <img src=${logo} alt="Логотип" />
                ${Title({ text: "Afrianska", extraClasses: ["footer__logoText"] })}
              </div>
              <div class="footer__contactInfo">
                <span class="footer__text footer__text--fullWidth">A.</span>
                <span class="footer__text">Lorem ipsum dolor sit amet, consectetur adipisicing elit.</span>
              </div>
              <div class="footer__contactInfo">
                <span class="footer__text footer__text--fullWidth">T.</span>
                <span class="footer__text">+62-812-7313-4321</span>
              </div>
              <div class="footer__contactInfo">
                <span class="footer__text footer__text--fullWidth">E</span>
                <span class="footer__text">hello.afrian@gmail.com</span>
              </div>
            </div>
            <ul class="footer__column">
              ${Title({ text: "About US", extraClasses: ["title--footer"] })}
              <li><a class="footer__text" href="#!">About</a></li>
              <li><a class="footer__text" href="#!">What We Do</a></li>
              <li><a class="footer__text" href="#!">Project</a></li>
              <li><a class="footer__text" href="#!">How It Work With Us</a></li>
            </ul>
            <ul class="footer__column">
              ${Title({ text: "Follow US", extraClasses: ["title--footer"] })}
              <li><a class="footer__text" href="#!">Instagram</a></li>
              <li><a class="footer__text" href="#!">Facebook</a></li>
              <li><a class="footer__text" href="#!">LinkedIn</a></li>
              <li><a class="footer__text" href="#!">Youtube</a></li>
            </ul>
          </div>
          <span class="copyright footer__text">2019 © Afrianska. All rights reserved.</span>
        </div>
      </div>
    </footer>
  `;
};
