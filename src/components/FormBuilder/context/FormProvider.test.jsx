import { afterEach, describe, expect, it } from 'vitest';
import { cleanup, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useFormContext } from './useFormContext';
import { FormProvider } from './FormProvider';

afterEach(() => {
  cleanup();
});

function HistoryProbe() {
  const {
    fields,
    values,
    errors,
    submittedData,
    addField,
    removeField,
    updateField,
    updateValue,
    dispatch,
    undo,
    redo,
    canUndo,
    canRedo,
  } = useFormContext();
  const firstField = fields[0];

  return (
    <>
      <button
        type="button"
        onClick={() => addField({ label: 'New Field', type: 'text', required: false })}
      >
        Add field
      </button>
      <button
        type="button"
        disabled={!firstField}
        onClick={() => updateField(firstField.id, { label: 'Renamed Field' })}
      >
        Rename field
      </button>
      <button
        type="button"
        disabled={!firstField}
        onClick={() => updateValue(firstField.id, 'Typed value')}
      >
        Set field value
      </button>
      <button
        type="button"
        disabled={!firstField}
        onClick={() => removeField(firstField.id)}
      >
        Remove field
      </button>
      <button
        type="button"
        disabled={!firstField}
        onClick={() => dispatch({
          type: 'SET_ERRORS',
          payload: { [firstField?.id ?? 'field-1']: 'Invalid value' },
        })}
      >
        Set errors
      </button>
      <button
        type="button"
        onClick={() => dispatch({
          type: 'SET_SUBMITTED_DATA',
          payload: { previousSubmission: true },
        })}
      >
        Set submitted data
      </button>
      <button type="button" onClick={undo} disabled={!canUndo}>Undo</button>
      <button type="button" onClick={redo} disabled={!canRedo}>Redo</button>
      <p>Fields: {fields.map((field) => field.label).join(', ') || 'none'}</p>
      <p>Values: {JSON.stringify(values)}</p>
      <p>Errors: {JSON.stringify(errors)}</p>
      <p>Submitted: {JSON.stringify(submittedData)}</p>
    </>
  );
}

function renderHistoryProbe() {
  render(
    <FormProvider>
      <HistoryProbe />
    </FormProvider>
  );
}

describe('FormProvider history', () => {
  it('undoes adding a field', async () => {
    const user = userEvent.setup();
    renderHistoryProbe();

    await user.click(screen.getByRole('button', { name: 'Add field' }));
    expect(screen.getByText('Fields: New Field')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Undo' }));
    expect(screen.getByText('Fields: none')).toBeInTheDocument();
  });

  it('redoes an action after undo', async () => {
    const user = userEvent.setup();
    renderHistoryProbe();

    await user.click(screen.getByRole('button', { name: 'Add field' }));
    await user.click(screen.getByRole('button', { name: 'Undo' }));
    await user.click(screen.getByRole('button', { name: 'Redo' }));

    expect(screen.getByText('Fields: New Field')).toBeInTheDocument();
  });

  it('undoes a field label change', async () => {
    const user = userEvent.setup();
    renderHistoryProbe();

    await user.click(screen.getByRole('button', { name: 'Add field' }));
    await user.click(screen.getByRole('button', { name: 'Rename field' }));
    expect(screen.getByText('Fields: Renamed Field')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Undo' }));
    expect(screen.getByText('Fields: New Field')).toBeInTheDocument();
  });

  it('undoes field removal and restores its value', async () => {
    const user = userEvent.setup();
    renderHistoryProbe();

    await user.click(screen.getByRole('button', { name: 'Add field' }));
    await user.click(screen.getByRole('button', { name: 'Set field value' }));
    await user.click(screen.getByRole('button', { name: 'Remove field' }));
    expect(screen.getByText('Fields: none')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Undo' }));
    expect(screen.getByText('Fields: New Field')).toBeInTheDocument();
    expect(screen.getByText('Values: {"field-1":"Typed value"}')).toBeInTheDocument();
  });

  it('clears the redo future after a new change', async () => {
    const user = userEvent.setup();
    renderHistoryProbe();

    await user.click(screen.getByRole('button', { name: 'Add field' }));
    await user.click(screen.getByRole('button', { name: 'Add field' }));
    await user.click(screen.getByRole('button', { name: 'Undo' }));
    expect(screen.getByRole('button', { name: 'Redo' })).toBeEnabled();

    await user.click(screen.getByRole('button', { name: 'Add field' }));
    expect(screen.getByRole('button', { name: 'Redo' })).toBeDisabled();
  });

  it('exposes canUndo and canRedo through disabled controls', async () => {
    const user = userEvent.setup();
    renderHistoryProbe();

    const undoButton = screen.getByRole('button', { name: 'Undo' });
    const redoButton = screen.getByRole('button', { name: 'Redo' });
    expect(undoButton).toBeDisabled();
    expect(redoButton).toBeDisabled();

    await user.click(screen.getByRole('button', { name: 'Add field' }));
    expect(undoButton).toBeEnabled();
    expect(redoButton).toBeDisabled();

    await user.click(undoButton);
    expect(undoButton).toBeDisabled();
    expect(redoButton).toBeEnabled();
  });

  it('does not create history entries for errors or submitted data', async () => {
    const user = userEvent.setup();
    renderHistoryProbe();

    await user.click(screen.getByRole('button', { name: 'Add field' }));
    await user.click(screen.getByRole('button', { name: 'Set errors' }));
    await user.click(screen.getByRole('button', { name: 'Set submitted data' }));
    expect(screen.getByRole('button', { name: 'Undo' })).toBeEnabled();

    await user.click(screen.getByRole('button', { name: 'Undo' }));
    expect(screen.getByText('Fields: none')).toBeInTheDocument();
  });
});
