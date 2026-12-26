import { forwardRef, useImperativeHandle, useRef } from 'react';

export const CustomInput = forwardRef(function CustomInput(inputProps, ref) {
  const inputRef = useRef(null);

  useImperativeHandle(ref, () => ({
    focus() {
      inputRef.current?.focus();
    },
    clear() {
      if (inputRef.current) {
        inputRef.current.value = '';
      }
    },
    getValue() {
      return inputRef.current?.value ?? '';
    },
  }), []);

  return <input {...inputProps} ref={inputRef} />;
});
