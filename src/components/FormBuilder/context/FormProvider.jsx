import { useCallback, useMemo, useReducer } from 'react';
import { formReducer, initialState } from '../reducer/formReducer';
import { createHistoryState, historyReducer } from '../reducer/historyReducer';
import { FormContext } from './FormContext';

const nonHistoryActions = new Set(['SET_ERRORS', 'SET_SUBMITTED_DATA']);

export function FormProvider({ children, reducer }) {
  const formReducerWithCustom = useMemo(() => {
    if (!reducer) {
      return formReducer;
    }

    return (state, action) => {
      const standardState = formReducer(state, action);
      const customState = reducer(state, action);

      if (
        customState === undefined ||
        (customState === state && standardState !== state)
      ) {
        return standardState;
      }

      return customState;
    };
  }, [reducer]);
  const historyAwareReducer = useMemo(() => (history, action) => {
    if (action.type === 'UNDO' || action.type === 'REDO') {
      return historyReducer(history, action);
    }

    const present = formReducerWithCustom(history.present, action);
    if (present === history.present) {
      return history;
    }

    if (nonHistoryActions.has(action.type)) {
      return { ...history, present };
    }

    return historyReducer(history, { type: 'UPDATE', payload: present });
  }, [formReducerWithCustom]);
  const [history, dispatch] = useReducer(historyAwareReducer, initialState, createHistoryState);
  const state = history.present;
  const canUndo = history.past.length > 0;
  const canRedo = history.future.length > 0;

  const addField = useCallback((field) => {
    dispatch({ type: 'ADD_FIELD', payload: field });
  }, []);
  const removeField = useCallback((id) => {
    dispatch({ type: 'REMOVE_FIELD', payload: { id } });
  }, []);
  const updateField = useCallback((id, updates) => {
    dispatch({ type: 'UPDATE_FIELD', payload: { id, updates } });
  }, []);
  const updateValue = useCallback((id, value) => {
    dispatch({ type: 'UPDATE_VALUE', payload: { id, value } });
  }, []);
  const resetForm = useCallback(() => {
    dispatch({ type: 'RESET_FORM' });
  }, []);
  const setErrors = useCallback((errors) => {
    dispatch({ type: 'SET_ERRORS', payload: errors });
  }, []);
  const undo = useCallback(() => {
    dispatch({ type: 'UNDO' });
  }, []);
  const redo = useCallback(() => {
    dispatch({ type: 'REDO' });
  }, []);

  const contextValue = useMemo(() => ({
    state,
    fields: state.fields,
    values: state.values,
    errors: state.errors,
    submittedData: state.submittedData,
    dispatch,
    addField,
    removeField,
    updateField,
    updateValue,
    resetForm,
    setErrors,
    undo,
    redo,
    canUndo,
    canRedo,
  }), [
    state,
    dispatch,
    addField,
    removeField,
    updateField,
    updateValue,
    resetForm,
    setErrors,
    undo,
    redo,
    canUndo,
    canRedo,
  ]);

  return (
    <FormContext.Provider value={contextValue}>
      {children}
    </FormContext.Provider>
  );
}
