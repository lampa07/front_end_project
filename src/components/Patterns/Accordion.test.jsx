import { afterEach, describe, expect, it } from 'vitest';
import { cleanup, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Accordion } from './Accordion';

afterEach(() => {
  cleanup();
});

function ExampleAccordion({ type, defaultValue }) {
  return (
    <Accordion type={type} defaultValue={defaultValue}>
      <Accordion.Item value="gearrent">
        <Accordion.Trigger>What is GearRent?</Accordion.Trigger>
        <Accordion.Content>Gaming equipment rentals.</Accordion.Content>
      </Accordion.Item>
      <Accordion.Item value="equipment">
        <Accordion.Trigger>What equipment is available?</Accordion.Trigger>
        <Accordion.Content>Headsets, keyboards, and mice.</Accordion.Content>
      </Accordion.Item>
      <Accordion.Item value="booking">
        <Accordion.Trigger>How does booking work?</Accordion.Trigger>
        <Accordion.Content>Select equipment and rental dates.</Accordion.Content>
      </Accordion.Item>
    </Accordion>
  );
}

describe('Accordion', () => {
  it('keeps only one item open and supports keyboard activation in single mode', async () => {
    const user = userEvent.setup();
    render(<ExampleAccordion type="single" defaultValue="gearrent" />);

    const gearRentTrigger = screen.getByRole('button', { name: 'What is GearRent?' });
    const equipmentTrigger = screen.getByRole('button', {
      name: 'What equipment is available?',
    });

    expect(gearRentTrigger).toHaveAttribute('aria-expanded', 'true');
    expect(gearRentTrigger).toHaveAttribute('aria-controls');
    expect(screen.getByRole('region', { name: 'What is GearRent?' })).toBeVisible();
    expect(equipmentTrigger).toHaveAttribute('aria-expanded', 'false');

    equipmentTrigger.focus();
    await user.keyboard('{Enter}');

    expect(equipmentTrigger).toHaveAttribute('aria-expanded', 'true');
    expect(gearRentTrigger).toHaveAttribute('aria-expanded', 'false');
    expect(screen.getByRole('region', { name: 'What equipment is available?' })).toBeVisible();
    expect(screen.queryByRole('region', { name: 'What is GearRent?' })).not.toBeInTheDocument();
  });

  it('allows multiple items to remain open and closes them independently', async () => {
    const user = userEvent.setup();
    render(<ExampleAccordion type="multiple" />);

    const gearRentTrigger = screen.getByRole('button', { name: 'What is GearRent?' });
    const equipmentTrigger = screen.getByRole('button', {
      name: 'What equipment is available?',
    });

    await user.click(gearRentTrigger);
    await user.click(equipmentTrigger);

    expect(gearRentTrigger).toHaveAttribute('aria-expanded', 'true');
    expect(equipmentTrigger).toHaveAttribute('aria-expanded', 'true');
    expect(screen.getByRole('region', { name: 'What is GearRent?' })).toBeVisible();
    expect(screen.getByRole('region', { name: 'What equipment is available?' })).toBeVisible();

    await user.click(gearRentTrigger);
    expect(gearRentTrigger).toHaveAttribute('aria-expanded', 'false');
    expect(equipmentTrigger).toHaveAttribute('aria-expanded', 'true');
  });
});
