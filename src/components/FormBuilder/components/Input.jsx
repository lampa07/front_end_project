export function Input({ value, defaultValue, onChange, ...inputProps }) {
  const isControlled = value !== undefined;
  const valueProps = isControlled
    ? { value: value ?? '' }
    : { defaultValue };

  const handleChange = (event) => {
    onChange?.(event.target.value);
  };

  return (
    <input
      {...inputProps}
      {...valueProps}
      onChange={handleChange}
    />
  );
}
