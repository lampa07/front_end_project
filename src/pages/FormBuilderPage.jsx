import { useRef, useState } from 'react';
import { CustomInput } from '../components/FormBuilder/components/CustomInput';
import { FormBuilder } from '../components/FormBuilder/components/FormBuilder';
import { FormPreview } from '../components/FormBuilder/components/FormPreview';
import { Input } from '../components/FormBuilder/components/Input';
import { SearchInput } from '../components/FormBuilder/components/SearchInput';
import { FormProvider } from '../components/FormBuilder/context/FormProvider';
import styles from './FormBuilderPage.module.css';

export function FormBuilderPage() {
  const [name, setName] = useState('');
  const [customInputValue, setCustomInputValue] = useState('');
  const [builderMode, setBuilderMode] = useState('edit');
  const searchInputRef = useRef(null);
  const customInputRef = useRef(null);

  return (
    <main className={styles.page}>
      <div className={styles.content}>
        <header className={styles.header}>
          <p className={styles.eyebrow}>REACT COMPONENT DESIGN</p>
          <h1>Advanced Form Builder</h1>
          <p className={styles.intro}>
            Explore controlled inputs, forwarded refs, and imperative input methods.
          </p>
        </header>

        <div className={styles.sections}>
          <section className={styles.section} aria-labelledby="input-modes-heading">
            <h2 id="input-modes-heading">Controlled and Uncontrolled Input</h2>
            <p className={styles.sectionIntro}>
              Compare a value managed by React state with a value managed by the DOM.
            </p>

            <div className={styles.field}>
              <label htmlFor="controlled-name">Controlled input</label>
              <Input
                id="controlled-name"
                value={name}
                onChange={setName}
                placeholder="Enter your name"
              />
              <p className={styles.valueDisplay} role="status" aria-live="polite">
                Current value: {name || '—'}
              </p>
            </div>

            <div className={styles.field}>
              <label htmlFor="uncontrolled-name">Uncontrolled input</label>
              <Input
                id="uncontrolled-name"
                defaultValue="John"
                placeholder="Enter your name"
              />
            </div>
          </section>

          <section className={styles.section} aria-labelledby="forward-ref-heading">
            <h2 id="forward-ref-heading">Forward Ref</h2>
            <p className={styles.sectionIntro}>
              Pass a ref through SearchInput to focus its underlying input element.
            </p>

            <div className={styles.field}>
              <label htmlFor="search-input">Search</label>
              <SearchInput
                id="search-input"
                ref={searchInputRef}
                placeholder="Search equipment"
                className={styles.input}
              />
            </div>
            <button
              className={styles.button}
              type="button"
              onClick={() => searchInputRef.current?.focus()}
            >
              Focus search
            </button>
          </section>

          <section className={styles.section} aria-labelledby="imperative-handle-heading">
            <h2 id="imperative-handle-heading">Imperative Handle</h2>
            <p className={styles.sectionIntro}>
              Use the exposed methods to focus, clear, or read the custom input.
            </p>

            <div className={styles.field}>
              <label htmlFor="custom-input">Custom input</label>
              <CustomInput
                id="custom-input"
                ref={customInputRef}
                className={styles.input}
                placeholder="Type something"
              />
            </div>
            <div className={styles.actions}>
              <button
                className={styles.button}
                type="button"
                onClick={() => customInputRef.current?.focus()}
              >
                Focus
              </button>
              <button
                className={styles.secondaryButton}
                type="button"
                onClick={() => customInputRef.current?.clear()}
              >
                Clear
              </button>
              <button
                className={styles.secondaryButton}
                type="button"
                onClick={() => setCustomInputValue(customInputRef.current?.getValue() ?? '')}
              >
                Get value
              </button>
            </div>
            <p className={styles.valueDisplay} role="status" aria-live="polite">
              Retrieved value: {customInputValue || '—'}
            </p>
          </section>
        </div>

        <FormProvider>
          <div className={styles.builderWorkspace}>
            <div className={styles.modeSwitch} role="group" aria-label="Form builder mode">
              <button
                className={`${styles.modeButton} ${builderMode === 'edit' ? styles.activeMode : ''}`}
                type="button"
                aria-pressed={builderMode === 'edit'}
                onClick={() => setBuilderMode('edit')}
              >
                Edit Mode
              </button>
              <button
                className={`${styles.modeButton} ${builderMode === 'preview' ? styles.activeMode : ''}`}
                type="button"
                aria-pressed={builderMode === 'preview'}
                onClick={() => setBuilderMode('preview')}
              >
                Preview Mode
              </button>
            </div>
            {builderMode === 'edit' ? (
              <FormBuilder />
            ) : (
              <FormPreview onBackToEdit={() => setBuilderMode('edit')} />
            )}
          </div>
        </FormProvider>
      </div>
    </main>
  );
}
