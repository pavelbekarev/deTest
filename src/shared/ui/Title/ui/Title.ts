/**
 * Компонент Заголовок
 * @returns String
 */
export const Title = ({
  text,
  extraClasses,
}: {
  text: string;
  extraClasses?: string[];
}) => `
  <h2 class="title ${extraClasses ? extraClasses.join(" ") : ""}">${text}</h2>
`;
