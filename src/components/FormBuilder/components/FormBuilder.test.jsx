import { afterEach, describe, expect, it } from 'vitest';
import { cleanup, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { FormProvider } from '../context/FormProvider';
import { FormBuilder } from './FormBuilder';

afterEach(() => {
  cleanup();
});

function renderFormBuilder() {
  render(
    <FormProvider>
      <FormBuilder />
    </FormProvider>
  );
}

describe('FormBuilder', () => {
  it('renders the builder and empty state', () => {
    renderFormBuilder();

    expect(screen.getByRole('heading', { name: 'Dynamic Form Builder' })).toBeInTheDocument();
    expect(screen.getByText('0 fields')).toBeInTheDocument();
    expect(screen.getByText('No fields yet. Add a field to start building.')).toBeInTheDocument();
  });

  it('adds a field with the default settings', async () => {
    const user = userEvent.setup();
    renderFormBuilder();

    await user.click(screen.getByRole('button', { name: 'Add Field' }));

    expect(screen.getByLabelText('Field label')).toHaveValue('New Field');
    expect(screen.getByLabelText('Field type')).toHaveValue('text');
    expect(screen.getByRole('checkbox', { name: 'Required' })).not.toBeChecked();
    expect(screen.getByText('1 field')).toBeInTheDocument();
  });

  it('removes a field', async () => {
    const user = userEvent.setup();
    renderFormBuilder();

    await user.click(screen.getByRole('button', { name: 'Add Field' }));
    await user.click(screen.getByRole('button', { name: 'Remove New Field' }));

    expect(screen.getByText('No fields yet. Add a field to start building.')).toBeInTheDocument();
    expect(screen.getByText('0 fields')).toBeInTheDocument();
  });

  it('updates the field label', async () => {
    const user = userEvent.setup();
    renderFormBuilder();

    await user.click(screen.getByRole('button', { name: 'Add Field' }));
    await user.clear(screen.getByLabelText('Field label'));
    await user.type(screen.getByLabelText('Field label'), 'Contact email');

    expect(screen.getByLabelText('Contact email')).toBeInTheDocument();
  });

  it('updates the field type and the rendered control', async () => {
    const user = userEvent.setup();
    renderFormBuilder();

    await user.click(screen.getByRole('button', { name: 'Add Field' }));
    await user.selectOptions(screen.getByLabelText('Field type'), 'email');

    expect(screen.getByLabelText('New Field')).toHaveAttribute('type', 'email');
  });

  it('updates the required setting', async () => {
    const user = userEvent.setup();
    renderFormBuilder();

    await user.click(screen.getByRole('button', { name: 'Add Field' }));
    await user.click(screen.getByRole('checkbox', { name: 'Required' }));

    expect(screen.getByRole('textbox', { name: /New Field/ })).toBeRequired();
  });

  it('stores values entered into dynamic fields', async () => {
    const user = userEvent.setup();
    renderFormBuilder();

    await user.click(screen.getByRole('button', { name: 'Add Field' }));
    const dynamicField = screen.getByLabelText('New Field');
    await user.type(dynamicField, 'hello@example.com');

    expect(dynamicField).toHaveValue('hello@example.com');
  });
});
