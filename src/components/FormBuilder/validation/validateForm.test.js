import { describe, expect, it } from 'vitest';
import { validateForm } from './validateForm';

describe('validateForm', () => {
  it('reports an invalid number', () => {
    const errors = validateForm(
      [{ id: 'quantity', type: 'number', required: false }],
      { quantity: '12items' }
    );

    expect(errors).toEqual({ quantity: 'Please enter a valid number.' });
  });

  it('requires a valid option for required select fields', () => {
    const field = {
      id: 'country',
      type: 'select',
      required: true,
      options: ['Canada', 'United Kingdom'],
    };

    expect(validateForm([field], { country: 'Unknown' })).toEqual({
      country: 'Please select a valid option.',
    });
    expect(validateForm([field], { country: 'Canada' })).toEqual({});
  });

  it('allows empty optional fields', () => {
    const fields = [
      { id: 'email', type: 'email', required: false },
      { id: 'quantity', type: 'number', required: false },
      { id: 'country', type: 'select', required: false, options: ['Canada'] },
    ];

    expect(validateForm(fields, {})).toEqual({});
  });
});
