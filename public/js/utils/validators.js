/**
 * Validadores para formularios
 * @module utils/validators
 */

export function required(value) {
  if (!value || value.trim() === "") {
    return "Este campo es requerido";
  }
  return null;
}

export function minLength(min) {
  return function (value) {
    if (value && value.length < min) {
      return `Debe tener al menos ${min} caracteres`;
    }
    return null;
  };
}

export function maxLength(max) {
  return function (value) {
    if (value && value.length > max) {
      return `No puede exceder los ${max} caracteres`;
    }
    return null;
  };
}

export function email(value) {
  if (!value) return null;
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!re.test(value)) {
    return "Ingresa un email válido";
  }
  return null;
}

export function number(value) {
  if (value === undefined || value === null || value === "") return null;
  if (isNaN(Number(value))) {
    return "Debe ser un número válido";
  }
  return null;
}

export function min(min) {
  return function (value) {
    if (value !== undefined && value !== null && value !== "") {
      const num = Number(value);
      if (!isNaN(num) && num < min) {
        return `El valor mínimo es ${min}`;
      }
    }
    return null;
  };
}

export function max(max) {
  return function (value) {
    if (value !== undefined && value !== null && value !== "") {
      const num = Number(value);
      if (!isNaN(num) && num > max) {
        return `El valor máximo es ${max}`;
      }
    }
    return null;
  };
}

export function url(value) {
  if (!value) return null;
  try {
    new URL(value);
    return null;
  } catch {
    return "Ingresa una URL válida";
  }
}

export function match(field, message) {
  return function (value, formData) {
    if (value !== formData[field]) {
      return message || `Debe coincidir con ${field}`;
    }
    return null;
  };
}

export function oneOf(allowed, message) {
  return function (value) {
    if (value && !allowed.includes(value)) {
      return message || `Valor no permitido: ${value}`;
    }
    return null;
  };
}

export function validate(value, validators, formData = {}) {
  for (const validator of validators) {
    const error = validator(value, formData);
    if (error) return error;
  }
  return null;
}

export function validateObject(data, schema) {
  const errors = {};

  for (const [field, validators] of Object.entries(schema)) {
    const value = data[field];
    const error = validate(value, validators, data);
    if (error) {
      errors[field] = error;
    }
  }

  return errors;
}
