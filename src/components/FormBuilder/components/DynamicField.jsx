import { useFormContext } from '../context/useFormContext';
import styles from './FormBuilder.module.css';

export function DynamicField({ field, showError = false }) {
  const { values, errors, updateValue } = useFormContext();
  const id = `dynamic-field-${field.id}`;
  const errorId = `${id}-error`;
  const value = values[field.id] ?? '';
  const error = errors[field.id];

  const handleChange = (event) => {
    updateValue(field.id, event.target.value);
  };

  return (
    <div className={styles.dynamicField}>
      <label htmlFor={id}>
        {field.label || 'Untitled field'}
        {field.required && <span className={styles.requiredMark} aria-hidden="true"> *</span>}
      </label>

      {field.type === 'select' ? (
        <select
          id={id}
          className={styles.control}
          value={value}
          onChange={handleChange}
          required={field.required}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? errorId : undefined}
        >
          <option value="">Select an option</option>
          {(field.options ?? []).map((option) => (
            <option key={option} value={option}>{option}</option>
          ))}
        </select>
      ) : (
        <input
          id={id}
          className={styles.control}
          type={['text', 'email', 'number'].includes(field.type) ? field.type : 'text'}
          value={value}
          onChange={handleChange}
          required={field.required}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? errorId : undefined}
        />
      )}
      {showError && error && (
        <p className={styles.fieldError} id={errorId} role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
