export function createHistoryState(present) {
  return {
    past: [],
    present,
    future: [],
  };
}

export function historyReducer(state, action) {
  switch (action.type) {
    case 'UPDATE': {
      const present = action.payload ?? action.present;
      if (present === undefined || present === state.present) {
        return state;
      }

      return {
        past: [...state.past, state.present],
        present,
        future: [],
      };
    }
    case 'UNDO': {
      if (state.past.length === 0) {
        return state;
      }

      const present = state.past[state.past.length - 1];
      return {
        past: state.past.slice(0, -1),
        present,
        future: [state.present, ...state.future],
      };
    }
    case 'REDO': {
      if (state.future.length === 0) {
        return state;
      }

      const [present, ...future] = state.future;
      return {
        past: [...state.past, state.present],
        present,
        future,
      };
    }
    default:
      return state;
  }
}
