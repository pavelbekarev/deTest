export interface IContactForm {
  data: {
    type: string;
    name: string;
    label: string;
    placeholder: string;
  }[];
  endpoint: string;
}
