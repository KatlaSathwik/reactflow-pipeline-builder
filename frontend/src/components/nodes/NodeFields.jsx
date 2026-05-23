import React from 'react';
import { normalizeFieldValue, validateFieldValue } from '../../utils/fieldValidation';

const renderField = (field, value, onChange) => {
  if (field.kind === 'textarea') {
    return (
      <textarea
        value={value ?? ''}
        onChange={(e) => {
          onChange(field, e.target.value);
          e.target.style.height = 'auto';
          e.target.style.height = `${e.target.scrollHeight}px`;
        }}
        className="vs-node__input vs-node__textarea"
        rows={field.rows || 3}
        placeholder={field.placeholder || ''}
      />
    );
  }

  if (field.kind === 'select') {
    return (
      <select
        value={value ?? field.defaultValue ?? ''}
        onChange={(e) => onChange(field, e.target.value)}
        className="vs-node__input"
      >
        {(field.options || []).map((option) => {
          const optValue = typeof option === 'string' ? option : option.value;
          const optLabel = typeof option === 'string' ? option : option.label;
          return (
            <option key={optValue} value={optValue}>
              {optLabel}
            </option>
          );
        })}
      </select>
    );
  }

  if (field.kind === 'number') {
    return (
      <input
        type="number"
        value={value ?? field.defaultValue ?? 0}
        onChange={(e) => onChange(field, e.target.value)}
        className="vs-node__input"
        placeholder={field.placeholder || ''}
      />
    );
  }

  if (field.kind === 'checkbox') {
    return (
      <input
        type="checkbox"
        checked={Boolean(value)}
        onChange={(e) => onChange(field, e.target.checked)}
      />
    );
  }

  return (
    <input
      type="text"
      value={value ?? ''}
      onChange={(e) => onChange(field, e.target.value)}
      className="vs-node__input"
      placeholder={field.placeholder || ''}
    />
  );
};

export const NodeFields = ({ fields = [], values = {}, onFieldChange }) => {
  const [errors, setErrors] = React.useState({});

  const handleChange = (field, rawValue) => {
    const normalized = normalizeFieldValue(field, rawValue);
    const error = validateFieldValue(field, normalized);

    setErrors((prev) => {
      if (!error) {
        const { [field.id]: _ignored, ...rest } = prev;
        return rest;
      }
      return { ...prev, [field.id]: error };
    });

    onFieldChange(field.id, normalized);
  };

  return (
    <div className="vs-node__fields">
      {fields.map((field) => {
        const value = values[field.id] ?? field.defaultValue;
        const error = errors[field.id];
        return (
          <label key={field.id} className="vs-node__field">
            <span className="vs-node__label">{field.label}</span>
            {renderField(field, value, handleChange)}
            {error ? <span className="vs-node__error">{error}</span> : null}
          </label>
        );
      })}
    </div>
  );
};

