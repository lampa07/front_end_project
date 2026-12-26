import { Input } from './Input';
import { useFormContext } from '../context/useFormContext';
import styles from './FormBuilder.module.css';

const fieldTypes = ['text', 'email', 'number', 'select'];

export function FieldEditor({ field }) {
  const { updateField, removeField } = useFormContext();

  const handleTypeChange = (event) => {
    const type = event.target.value;
    const updates = { type };

    if (type === 'select' && !field.options?.length) {
      updates.options = ['Option 1', 'Option 2', 'Option 3'];
    }

    updateField(field.id, updates);
  };

  const handleOptionsChange = (event) => {
    const options = event.target.value
      .split('\n')
      .map((option) => option.trim())
      .filter(Boolean);

    updateField(field.id, { options });
  };

  return (
    <div className={styles.editor}>
      <div className={styles.editorHeader}>
        <h3>Field settings</h3>
        <button
          className={styles.removeButton}
          type="button"
          aria-label={`Remove ${field.label || 'field'}`}
          onClick={() => removeField(field.id)}
        >
          Remove
        </button>
      </div>

      <div className={styles.controlGroup}>
        <label htmlFor={`field-label-${field.id}`}>Field label</label>
        <Input
          id={`field-label-${field.id}`}
          className={styles.control}
          value={field.label}
          onChange={(label) => updateField(field.id, { label })}
        />
      </div>

      <div className={styles.controlGroup}>
        <label htmlFor={`field-type-${field.id}`}>Field type</label>
        <select
          id={`field-type-${field.id}`}
          className={styles.control}
          value={field.type}
          onChange={handleTypeChange}
        >
          {fieldTypes.map((type) => (
            <option key={type} value={type}>{type}</option>
          ))}
        </select>
      </div>

      <label className={styles.requiredToggle}>
        <input
          type="checkbox"
          checked={Boolean(field.required)}
          onChange={(event) => updateField(field.id, { required: event.target.checked })}
        />
        <span>Required</span>
      </label>

      {field.type === 'select' && (
        <div className={styles.controlGroup}>
          <label htmlFor={`field-options-${field.id}`}>Options (one per line)</label>
          <textarea
            id={`field-options-${field.id}`}
            className={styles.control}
            rows={3}
            value={(field.options ?? []).join('\n')}
            onChange={handleOptionsChange}
          />
        </div>
      )}
    </div>
  );
}
