/**
 *  Функция валидации форм
 */
export function formValidator(formFields, form: HTMLFormElement) {
  const errors: Record<string, string | null> = {};
  const formData = new FormData(form);

  formFields.forEach((field) => {
    const value = String(formData.get(field.name) ?? "");

    if (field.validateRule) {
      const error = field.validateRule(value);
      errors[field.name] = error;
    }
  });

  return errors;
}
