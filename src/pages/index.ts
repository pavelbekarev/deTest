import { Header } from "#shared/ui/Header";
import { Clients } from "#widgets/Clients";
import { Footer } from "#widgets/Footer";
import { Hero } from "#widgets/Hero";
import { Works } from "#widgets/Works";
import logo from "../../public/assets/logo.svg";

/**
 *
 */
const IndexPage = (): string => `
  <!DOCTYPE html>
    <html lang="en">
      <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Home Page</title>
      </head>
      <body>
        ${Header(logo)}
        <main class="main">
          <section class="main__hero">
            ${Hero()}
          </section>
          <section class="main__works">
            ${Works()}
          </section>
          <section class="main__clients">
            ${Clients()}
          </section>
        </main>
        ${Footer()}
      </body>
    </html>
`;

export default IndexPage;
