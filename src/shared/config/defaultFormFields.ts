export const defaultFormFields = [
  {
    name: "fullname",
    label: "Full Name",
    type: "text",
    placeholder: "Your Name",
    validateRule: (value: string) =>
      value.length === 0 ? "Введите имя" : null,
  },
  {
    name: "email",
    label: "Email",
    type: "email",
    placeholder: "Your Email",
    validateRule: (value: string) =>
      !/^\S+@\S+\.\S+$/.test(value) ? "Введите корректный email" : null,
  },
  {
    name: "message",
    label: "Message",
    type: "textarea",
    placeholder: "Your Message",
    validateRule: (value: string) =>
      value.length < 5 ? "Длина сообщения должна быть больше 5" : null,
  },
];
