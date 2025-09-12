import { getGeneratedAttrs } from "#shared/lib/utils/getGeneratedAttrs";
import type { ButtonProps } from "../types/ButtonProps";

/**
 * Компонент кнопки
 * @returns String
 */
export const Button = (props: ButtonProps) => `
  <a ${getGeneratedAttrs(props.extraAttrs)} class="button ${props.extraClasses?.join(" ")}" href="#!">${props.buttonText}</a>
`;
