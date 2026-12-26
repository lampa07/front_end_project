import { forwardRef } from 'react';

export const SearchInput = forwardRef(function SearchInput(
  { placeholder = 'Search...', type = 'search', ...inputProps },
  ref
) {
  return (
    <input
      {...inputProps}
      ref={ref}
      type={type}
      placeholder={placeholder}
    />
  );
});
