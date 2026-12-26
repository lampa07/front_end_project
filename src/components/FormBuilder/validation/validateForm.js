const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const numberPattern = /^[+-]?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?$/i;

export function validateForm(fields, values) {
  return fields.reduce((errors, field) => {
    const rawValue = values[field.id];
    const value = rawValue === undefined || rawValue === null
      ? ''
      : String(rawValue).trim();

    if (field.required && value === '') {
      errors[field.id] = 'This field is required.';
      return errors;
    }

    if (field.type === 'email' && value !== '' && !emailPattern.test(value)) {
      errors[field.id] = 'Please enter a valid email address.';
      return errors;
    }

    if (
      field.type === 'number' &&
      value !== '' &&
      (!numberPattern.test(value) || !Number.isFinite(Number(value)))
    ) {
      errors[field.id] = 'Please enter a valid number.';
      return errors;
    }

    if (
      field.type === 'select' &&
      field.required &&
      !(field.options ?? []).some((option) => String(option) === value)
    ) {
      errors[field.id] = 'Please select a valid option.';
    }

    return errors;
  }, {});
}
