import { createContext, useContext, useId, useState } from 'react';
import styles from './Accordion.module.css';

const AccordionContext = createContext(null);
const AccordionItemContext = createContext(null);

function useAccordionContext() {
  const context = useContext(AccordionContext);

  if (!context) {
    throw new Error('Accordion components must be rendered inside <Accordion>.');
  }

  return context;
}

function useAccordionItemContext() {
  const context = useContext(AccordionItemContext);

  if (!context) {
    throw new Error('Accordion.Trigger and Accordion.Content must be inside <Accordion.Item>.');
  }

  return context;
}

export function Accordion({ type = 'single', defaultValue, children }) {
  const [openValues, setOpenValues] = useState(() => {
    const values = Array.isArray(defaultValue)
      ? defaultValue
      : defaultValue == null
        ? []
        : [defaultValue];

    return type === 'single' ? values.slice(0, 1) : values;
  });
  const idPrefix = useId();

  const toggleValue = (value) => {
    setOpenValues((currentValues) => {
      const isOpen = currentValues.includes(value);

      if (type === 'single') {
        return isOpen ? [] : [value];
      }

      return isOpen
        ? currentValues.filter((currentValue) => currentValue !== value)
        : [...currentValues, value];
    });
  };

  return (
    <AccordionContext.Provider value={{ type, openValues, toggleValue, idPrefix }}>
      <div className={styles.accordion}>{children}</div>
    </AccordionContext.Provider>
  );
}

function AccordionItem({ value, children }) {
  const { openValues, idPrefix } = useAccordionContext();
  const encodedValue = encodeURIComponent(String(value));

  return (
    <AccordionItemContext.Provider
      value={{
        value,
        isOpen: openValues.includes(value),
        triggerId: `${idPrefix}-trigger-${encodedValue}`,
        contentId: `${idPrefix}-content-${encodedValue}`,
      }}
    >
      <div className={styles.item}>{children}</div>
    </AccordionItemContext.Provider>
  );
}

function AccordionTrigger({ children }) {
  const { toggleValue } = useAccordionContext();
  const { value, isOpen, triggerId, contentId } = useAccordionItemContext();

  return (
    <button
      className={styles.trigger}
      id={triggerId}
      type="button"
      aria-expanded={isOpen}
      aria-controls={contentId}
      onClick={() => toggleValue(value)}
    >
      <span>{children}</span>
      <span className={styles.indicator} aria-hidden="true">
        {isOpen ? '-' : '+'}
      </span>
    </button>
  );
}

function AccordionContent({ children }) {
  const { isOpen, triggerId, contentId } = useAccordionItemContext();

  return (
    <div
      className={styles.content}
      id={contentId}
      role="region"
      aria-labelledby={triggerId}
      hidden={!isOpen}
    >
      {children}
    </div>
  );
}

Accordion.Item = AccordionItem;
Accordion.Trigger = AccordionTrigger;
Accordion.Content = AccordionContent;
