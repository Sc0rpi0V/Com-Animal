import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import axios from 'axios';
import '../i18n';
import ContactMe, { validateContact } from '../components/ContactMe/ContactMe';

vi.mock('axios', () => ({ default: { post: vi.fn() } }));

describe('validateContact', () => {
  it('signale chaque champ invalide', () => {
    expect(validateContact({ name: '', firstName: ' ', email: 'x', message: 'court' })).toEqual({
      name: 'contactErrorName',
      firstName: 'contactErrorFirstName',
      email: 'contactErrorEmail',
      message: 'contactErrorMessage',
    });
  });

  it('accepte un message complet', () => {
    expect(validateContact({ name: 'Martin', firstName: 'Camille', email: 'c@example.com', message: 'Bonjour, une question.' })).toEqual({});
  });
});

describe('ContactMe', () => {
  const fill = () => {
    fireEvent.change(screen.getByLabelText('Nom'), { target: { value: 'Martin' } });
    fireEvent.change(screen.getByLabelText('Prénom'), { target: { value: 'Camille' } });
    fireEvent.change(screen.getByLabelText('Adresse Mail'), { target: { value: 'camille@example.com' } });
    fireEvent.change(screen.getByLabelText('Indiquez votre message'), { target: { value: 'Bonjour, je souhaite un rendez-vous.' } });
  };

  it('n’envoie rien si le formulaire est invalide', () => {
    render(<ContactMe />);
    fireEvent.click(screen.getByRole('button', { name: 'Envoyez votre message' }));

    expect(screen.getByText('Adresse e-mail invalide.')).toBeInTheDocument();
    expect(axios.post).not.toHaveBeenCalled();
  });

  it('envoie le message et confirme', async () => {
    axios.post.mockResolvedValueOnce({ data: { ok: true } });
    render(<ContactMe />);
    fill();
    fireEvent.click(screen.getByRole('button', { name: 'Envoyez votre message' }));

    await waitFor(() => expect(screen.getByRole('status')).toHaveTextContent('Merci, votre message a bien été envoyé !'));
    expect(axios.post).toHaveBeenCalledWith(expect.stringMatching(/\/send-email$/), {
      name: 'Camille Martin',
      email: 'camille@example.com',
      message: 'Bonjour, je souhaite un rendez-vous.',
    });
  });

  it('affiche une erreur si le serveur échoue', async () => {
    axios.post.mockRejectedValueOnce(new Error('down'));
    render(<ContactMe />);
    fill();
    fireEvent.click(screen.getByRole('button', { name: 'Envoyez votre message' }));

    await waitFor(() => expect(screen.getByRole('alert')).toHaveTextContent('L’envoi a échoué'));
  });
});
