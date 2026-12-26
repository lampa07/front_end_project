import { useFormContext } from '../context/useFormContext';
import { DynamicField } from './DynamicField';
import { FieldEditor } from './FieldEditor';
import styles from './FormBuilder.module.css';

export function FormBuilder() {
  const { fields, addField, undo, redo, canUndo, canRedo } = useFormContext();

  const handleAddField = () => {
    addField({
      label: 'New Field',
      type: 'text',
      required: false,
    });
  };

  return (
    <section className={styles.builder} aria-labelledby="dynamic-form-builder-heading">
      <header className={styles.builderHeader}>
        <div>
          <p className={styles.eyebrow}>FORM COMPOSITION</p>
          <h2 id="dynamic-form-builder-heading">Dynamic Form Builder</h2>
          <p className={styles.description}>
            Add fields, configure them, and try the generated form controls.
          </p>
        </div>
        <div className={styles.builderActions}>
          <p className={styles.fieldCount} role="status" aria-live="polite">
            {fields.length} {fields.length === 1 ? 'field' : 'fields'}
          </p>
          <button
            className={styles.historyButton}
            type="button"
            onClick={undo}
            disabled={!canUndo}
          >
            Undo
          </button>
          <button
            className={styles.historyButton}
            type="button"
            onClick={redo}
            disabled={!canRedo}
          >
            Redo
          </button>
          <button className={styles.addButton} type="button" onClick={handleAddField}>
            Add Field
          </button>
        </div>
      </header>

      {fields.length === 0 ? (
        <p className={styles.emptyState} role="status">
          No fields yet. Add a field to start building.
        </p>
      ) : (
        <ul className={styles.fieldList}>
          {fields.map((field) => (
            <li className={styles.fieldCard} key={field.id}>
              <FieldEditor field={field} />
              <DynamicField field={field} />
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
