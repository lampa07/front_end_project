import { afterEach, describe, expect, it } from 'vitest';
import { cleanup, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { FormContext } from '../context/FormContext';
import { FormProvider } from '../context/FormProvider';
import { useFormContext } from '../context/useFormContext';
import { formReducer, initialState } from './formReducer';

afterEach(() => {
  cleanup();
});

describe('formReducer', () => {
  it('adds fields with an empty initial value and a unique id', () => {
    const firstState = formReducer(initialState, {
      type: 'ADD_FIELD',
      payload: { id: 'name', label: 'Name', type: 'text', required: true },
    });
    const secondState = formReducer(firstState, {
      type: 'ADD_FIELD',
      payload: { id: 'name', label: 'Email', type: 'email' },
    });

    expect(secondState.fields).toEqual([
      { id: 'name', label: 'Name', type: 'text', required: true, options: [] },
      { id: 'name-2', label: 'Email', type: 'email', required: false, options: [] },
    ]);
    expect(secondState.values).toEqual({ name: '', 'name-2': '' });
  });

  it('removes a field, its value, and its error', () => {
    const state = {
      ...initialState,
      fields: [{ id: 'name', label: 'Name', type: 'text', required: false, options: [] }],
      values: { name: 'Alex' },
      errors: { name: 'Required' },
    };

    expect(formReducer(state, {
      type: 'REMOVE_FIELD',
      payload: { id: 'name' },
    })).toEqual(initialState);
  });

  it('updates allowed properties of an existing field', () => {
    const state = {
      ...initialState,
      fields: [{ id: 'country', label: 'Country', type: 'text', required: false, options: [] }],
    };

    expect(formReducer(state, {
      type: 'UPDATE_FIELD',
      payload: {
        id: 'country',
        updates: { label: 'Location', type: 'select', required: true, options: ['US', 'UK'] },
      },
    }).fields[0]).toEqual({
      id: 'country',
      label: 'Location',
      type: 'select',
      required: true,
      options: ['US', 'UK'],
    });
  });

  it('updates a field value', () => {
    expect(formReducer(initialState, {
      type: 'UPDATE_VALUE',
      payload: { id: 'name', value: 'Alex' },
    }).values).toEqual({ name: 'Alex' });
  });

  it('resets values and errors while preserving fields', () => {
    const fields = [{ id: 'name', label: 'Name', type: 'text', required: false, options: [] }];
    const state = {
      ...initialState,
      fields,
      values: { name: 'Alex' },
      errors: { name: 'Invalid' },
      submittedData: { name: 'Alex' },
    };

    expect(formReducer(state, { type: 'RESET_FORM' })).toEqual({
      fields,
      values: {},
      errors: {},
      submittedData: null,
    });
  });

  it('sets the errors object', () => {
    const errors = { email: 'Enter a valid email address' };

    expect(formReducer(initialState, {
      type: 'SET_ERRORS',
      payload: errors,
    }).errors).toBe(errors);
  });

  it('uses custom reducer behavior and falls back to standard actions', async () => {
    const user = userEvent.setup();
    const customReducer = (state, action) => {
      if (action.type === 'CUSTOM_ACTION') {
        return { ...state, submittedData: { source: 'custom' } };
      }

      return state;
    };

    function ContextProbe() {
      const { addField, dispatch, fields, submittedData } = useFormContext();

      return (
        <>
          <button
            type="button"
            onClick={() => addField({ id: 'name', label: 'Name' })}
          >
            Add field
          </button>
          <button
            type="button"
            onClick={() => dispatch({ type: 'CUSTOM_ACTION' })}
          >
            Custom action
          </button>
          <p>Field count: {fields.length}</p>
          <p>Submitted by: {submittedData?.source ?? 'none'}</p>
        </>
      );
    }

    render(
      <FormProvider reducer={customReducer}>
        <ContextProbe />
      </FormProvider>
    );

    await user.click(screen.getByRole('button', { name: 'Add field' }));
    expect(screen.getByText('Field count: 1')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Custom action' }));
    expect(screen.getByText('Submitted by: custom')).toBeInTheDocument();
  });

  it('throws a clear error when used outside FormProvider', () => {
    function ContextProbe() {
      useFormContext();
      return null;
    }

    expect(() => render(
      <FormContext.Provider value={null}>
        <ContextProbe />
      </FormContext.Provider>
    )).toThrow('useFormContext must be used within a FormProvider');
  });
});
