export const initialState = {
  fields: [],
  values: {},
  errors: {},
  submittedData: null,
};

const fieldProperties = ['label', 'type', 'required', 'options'];

function isSameId(firstId, secondId) {
  return String(firstId) === String(secondId);
}

function getUniqueId(id, fields) {
  const baseId = id === undefined || id === null || id === ''
    ? `field-${fields.length + 1}`
    : String(id);

  if (!fields.some((field) => isSameId(field.id, baseId))) {
    return baseId;
  }

  let suffix = 2;
  while (fields.some((field) => isSameId(field.id, `${baseId}-${suffix}`))) {
    suffix += 1;
  }

  return `${baseId}-${suffix}`;
}

function getFieldUpdates(source) {
  return fieldProperties.reduce((updates, property) => {
    if (Object.prototype.hasOwnProperty.call(source, property)) {
      updates[property] = source[property];
    }

    return updates;
  }, {});
}

function getUpdatePayload(action) {
  const payload = action.payload ?? action;
  const updates = payload.updates ?? payload.field ?? action.updates;

  return {
    id: payload.id ?? action.id,
    updates: updates ?? getFieldUpdates(payload),
  };
}

export function formReducer(state = initialState, action) {
  switch (action.type) {
    case 'ADD_FIELD': {
      const field = action.payload?.field ?? action.payload ?? action.field ?? {};
      const id = getUniqueId(field.id, state.fields);
      const newField = {
        id,
        label: field.label ?? '',
        type: field.type ?? 'text',
        required: field.required ?? false,
        options: Array.isArray(field.options) ? field.options : [],
      };

      return {
        ...state,
        fields: [...state.fields, newField],
        values: { ...state.values, [id]: '' },
      };
    }
    case 'REMOVE_FIELD': {
      const id = action.payload?.id ?? action.payload ?? action.id;
      if (id === undefined || id === null) {
        return state;
      }

      const key = String(id);
      const values = Object.fromEntries(
        Object.entries(state.values).filter(([valueId]) => valueId !== key)
      );
      const errors = Object.fromEntries(
        Object.entries(state.errors).filter(([errorId]) => errorId !== key)
      );

      return {
        ...state,
        fields: state.fields.filter((field) => !isSameId(field.id, id)),
        values,
        errors,
      };
    }
    case 'UPDATE_FIELD': {
      const { id, updates } = getUpdatePayload(action);
      if (id === undefined || id === null) {
        return state;
      }

      return {
        ...state,
        fields: state.fields.map((field) =>
          isSameId(field.id, id) ? { ...field, ...getFieldUpdates(updates) } : field
        ),
      };
    }
    case 'UPDATE_VALUE': {
      const payload = action.payload ?? action;
      const id = payload.id ?? action.id;
      if (id === undefined || id === null) {
        return state;
      }

      return {
        ...state,
        values: { ...state.values, [String(id)]: payload.value },
      };
    }
    case 'RESET_FORM':
      return {
        ...state,
        values: {},
        errors: {},
        submittedData: null,
      };
    case 'SET_ERRORS': {
      const payload = action.payload ?? action.errors;
      return {
        ...state,
        errors: payload?.errors ?? payload ?? {},
      };
    }
    case 'SET_SUBMITTED_DATA':
      return {
        ...state,
        submittedData: action.payload ?? action.data ?? null,
      };
    default:
      return state;
  }
}
