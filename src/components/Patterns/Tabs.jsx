import { createContext, useContext, useId, useState } from 'react';
import styles from './Tabs.module.css';

const TabsContext = createContext(null);

function useTabsContext() {
  const context = useContext(TabsContext);

  if (!context) {
    throw new Error('Tabs components must be rendered inside <Tabs>.');
  }

  return context;
}

export function Tabs({ defaultValue, children }) {
  const [activeValue, setActiveValue] = useState(defaultValue);
  const idPrefix = useId();

  return (
    <TabsContext.Provider value={{ activeValue, setActiveValue, idPrefix }}>
      <div className={styles.tabs}>{children}</div>
    </TabsContext.Provider>
  );
}

function TabsList({ children, ...props }) {
  return (
    <div className={styles.list} role="tablist" {...props}>
      {children}
    </div>
  );
}

function TabsTab({ value, children }) {
  const { activeValue, setActiveValue, idPrefix } = useTabsContext();
  const isActive = activeValue === value;
  const encodedValue = encodeURIComponent(value);
  const tabId = `${idPrefix}-tab-${encodedValue}`;
  const panelId = `${idPrefix}-panel-${encodedValue}`;

  return (
    <button
      className={styles.tab}
      id={tabId}
      type="button"
      role="tab"
      aria-selected={isActive}
      aria-controls={panelId}
      tabIndex={isActive ? 0 : -1}
      onClick={() => setActiveValue(value)}
    >
      {children}
    </button>
  );
}

function TabsPanel({ value, children }) {
  const { activeValue, idPrefix } = useTabsContext();
  const encodedValue = encodeURIComponent(value);
  const isActive = activeValue === value;

  return (
    <div
      className={styles.panel}
      id={`${idPrefix}-panel-${encodedValue}`}
      role="tabpanel"
      aria-labelledby={`${idPrefix}-tab-${encodedValue}`}
      hidden={!isActive}
      tabIndex={0}
    >
      {children}
    </div>
  );
}

Tabs.List = TabsList;
Tabs.Tab = TabsTab;
Tabs.Panel = TabsPanel;
