import { useFormContext } from '../context/useFormContext';
import { validateForm } from '../validation/validateForm';
import { DynamicField } from './DynamicField';
import styles from './FormBuilder.module.css';

export function FormPreview({ onBackToEdit }) {
  const { fields, values, errors, submittedData, dispatch } = useFormContext();

  const handleSubmit = (event) => {
    event.preventDefault();

    const validationErrors = validateForm(fields, values);
    dispatch({ type: 'SET_ERRORS', payload: validationErrors });

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    const data = fields.reduce((result, field) => {
      result[field.id] = values[field.id] ?? '';
      return result;
    }, {});

    dispatch({ type: 'SET_SUBMITTED_DATA', payload: data });
  };

  return (
    <section className={styles.preview} aria-labelledby="form-preview-heading">
      <header className={styles.previewHeader}>
        <div>
          <p className={styles.eyebrow}>END-USER VIEW</p>
          <h2 id="form-preview-heading">Form Preview</h2>
          <p className={styles.description}>
            Complete the form below to preview its submitted data.
          </p>
        </div>
        <button
          className={styles.backButton}
          type="button"
          onClick={onBackToEdit}
        >
          Back to Edit
        </button>
      </header>

      {fields.length === 0 ? (
        <p className={styles.emptyState} role="status">
          No fields to preview. Return to edit mode and add a field.
        </p>
      ) : (
        <form className={styles.previewForm} onSubmit={handleSubmit} noValidate>
          <div className={styles.previewFields}>
            {fields.map((field) => (
              <DynamicField key={field.id} field={field} showError />
            ))}
          </div>
          <button className={styles.submitButton} type="submit">
            Submit
          </button>
        </form>
      )}

      {submittedData !== null && (
        <section className={styles.submittedSection} aria-labelledby="submitted-data-heading">
          <h3 id="submitted-data-heading">Submitted Data</h3>
          <pre className={styles.submittedJson}>{JSON.stringify(submittedData, null, 2)}</pre>
        </section>
      )}

      {Object.keys(errors).length > 0 && (
        <p className={styles.errorSummary} role="status">
          Please correct the highlighted fields before submitting.
        </p>
      )}
    </section>
  );
}
