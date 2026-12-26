import { afterEach, describe, expect, it } from 'vitest';
import { cleanup, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { FormBuilderPage } from './FormBuilderPage';

afterEach(() => {
  cleanup();
});

async function addFieldAndOpenPreview(user, { label = 'New Field', type = 'text', required = false } = {}) {
  await user.click(screen.getByRole('button', { name: 'Add Field' }));

  if (label !== 'New Field') {
    const labelInput = screen.getByLabelText('Field label');
    await user.clear(labelInput);
    await user.type(labelInput, label);
  }

  if (type !== 'text') {
    await user.selectOptions(screen.getByLabelText('Field type'), type);
  }

  if (required) {
    await user.click(screen.getByRole('checkbox', { name: 'Required' }));
  }

  await user.click(screen.getByRole('button', { name: 'Preview Mode' }));
}

describe('FormBuilderPage preview mode', () => {
  it('switches between edit and preview modes', async () => {
    const user = userEvent.setup();
    render(<FormBuilderPage />);

    expect(screen.getByRole('button', { name: 'Edit Mode' })).toHaveAttribute('aria-pressed', 'true');
    await user.click(screen.getByRole('button', { name: 'Preview Mode' }));
    expect(screen.getByRole('heading', { name: 'Form Preview' })).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Back to Edit' }));
    expect(screen.getByRole('heading', { name: 'Dynamic Form Builder' })).toBeInTheDocument();
  });

  it('displays created fields in preview mode', async () => {
    const user = userEvent.setup();
    render(<FormBuilderPage />);

    await addFieldAndOpenPreview(user, { label: 'Display name' });

    expect(screen.getByLabelText('Display name')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Submit' })).toBeInTheDocument();
  });

  it('shows an error when a required field is empty', async () => {
    const user = userEvent.setup();
    render(<FormBuilderPage />);

    await addFieldAndOpenPreview(user, { label: 'Full name', required: true });
    await user.click(screen.getByRole('button', { name: 'Submit' }));

    expect(screen.getByRole('alert')).toHaveTextContent('This field is required.');
  });

  it('shows an error for an invalid email address', async () => {
    const user = userEvent.setup();
    render(<FormBuilderPage />);

    await addFieldAndOpenPreview(user, { label: 'Email', type: 'email' });
    await user.type(screen.getByLabelText('Email'), 'not-an-email');
    await user.click(screen.getByRole('button', { name: 'Submit' }));

    expect(screen.getByRole('alert')).toHaveTextContent('Please enter a valid email address.');
  });

  it('submits valid values successfully', async () => {
    const user = userEvent.setup();
    render(<FormBuilderPage />);

    await addFieldAndOpenPreview(user, { label: 'Display name' });
    await user.type(screen.getByLabelText('Display name'), 'Ada');
    await user.click(screen.getByRole('button', { name: 'Submit' }));

    expect(screen.getByRole('region', { name: 'Submitted Data' }))
      .toHaveTextContent('"field-1": "Ada"');
  });

  it('renders submitted data as formatted JSON', async () => {
    const user = userEvent.setup();
    render(<FormBuilderPage />);

    await addFieldAndOpenPreview(user, { label: 'City' });
    await user.type(screen.getByLabelText('City'), 'London');
    await user.click(screen.getByRole('button', { name: 'Submit' }));

    const jsonBlock = screen.getByRole('region', { name: 'Submitted Data' }).querySelector('pre');

    expect(jsonBlock).not.toBeNull();
    expect(jsonBlock.textContent).toBe('{\n  "field-1": "London"\n}');
  });
});
