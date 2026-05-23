export const normalizeFieldValue = (field, rawValue) => {
  if (field.kind === 'number') {
    if (rawValue === '' || rawValue === null || rawValue === undefined) return '';
    const parsed = Number(rawValue);
    return Number.isNaN(parsed) ? '' : parsed;
  }

  if (field.kind === 'checkbox') {
    return Boolean(rawValue);
  }

  if (typeof rawValue === 'string') {
    return rawValue;
  }

  return rawValue ?? '';
};

export const validateFieldValue = (field, value) => {
  if (field.required) {
    const isEmptyString = typeof value === 'string' && value.trim() === '';
    const isEmptyValue = value === null || value === undefined || isEmptyString;
    if (isEmptyValue) {
      return `${field.label || field.id} is required`;
    }
  }

  if (field.kind === 'number' && value !== '' && value !== null && value !== undefined) {
    if (typeof value !== 'number' || Number.isNaN(value)) {
      return `${field.label || field.id} must be a number`;
    }
  }

  if (typeof field.validate === 'function') {
    const result = field.validate(value);
    if (result === false) return `${field.label || field.id} is invalid`;
    if (typeof result === 'string') return result;
  }

  return null;
};

