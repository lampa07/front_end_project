import { createContext, useContext, useState } from 'react';
import styles from './Toggle.module.css';

const ToggleContext = createContext(null);

function useToggleContext() {
  const context = useContext(ToggleContext);

  if (!context) {
    throw new Error('Toggle components must be rendered inside <Toggle>.');
  }

  return context;
}

export function Toggle({ defaultOn = false, children }) {
  const [on, setOn] = useState(defaultOn);
  const toggle = () => setOn((currentOn) => !currentOn);

  return (
    <ToggleContext.Provider value={{ on, toggle }}>
      <div className={styles.toggle}>{children}</div>
    </ToggleContext.Provider>
  );
}

function ToggleButton({ children }) {
  const { on, toggle } = useToggleContext();

  return (
    <button
      className={styles.button}
      type="button"
      aria-pressed={on}
      onClick={toggle}
    >
      {children}
    </button>
  );
}

function ToggleOn({ children }) {
  const { on } = useToggleContext();
  return on ? <span className={styles.state}>{children}</span> : null;
}

function ToggleOff({ children }) {
  const { on } = useToggleContext();
  return on ? null : <span className={styles.state}>{children}</span>;
}

Toggle.Button = ToggleButton;
Toggle.On = ToggleOn;
Toggle.Off = ToggleOff;
