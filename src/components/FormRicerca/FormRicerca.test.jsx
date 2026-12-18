import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router';
import FormRicerca from './FormRicerca';

describe('FormRicerca', () => {
  it('il bottone si attiva solo con almeno 3 caratteri', async () => {
    const utente = userEvent.setup();
    render(
      <MemoryRouter>
        <FormRicerca />
      </MemoryRouter>,
    );

    const bottone = screen.getByRole('button', { name: 'GO' });
    expect(bottone).toBeDisabled();

    await utente.type(screen.getByRole('searchbox', { name: 'Cerca un brano' }), 'qu');
    expect(bottone).toBeDisabled();

    await utente.type(screen.getByRole('searchbox', { name: 'Cerca un brano' }), 'een');
    expect(bottone).toBeEnabled();
  });
});
