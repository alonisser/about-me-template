import { describe, it, expect } from 'vitest';
import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { renderWithRouter } from './test-utils';

describe('App', () => {
  it('renders the app title', () => {
    renderWithRouter();
    expect(screen.getByText('Alon Nisser')).toBeTruthy();
  });

  it('renders navigation links', () => {
    renderWithRouter();
    expect(screen.getByRole('link', { name: /home/i })).toBeTruthy();
    expect(screen.getByRole('link', { name: /resume/i })).toBeTruthy();
    expect(screen.getByRole('link', { name: /contact info/i })).toBeTruthy();
  });

  it('navigation links have correct href attributes', () => {
    renderWithRouter();
    expect(screen.getByRole('link', { name: /home/i }).getAttribute('href')).toBe('/');
    expect(screen.getByRole('link', { name: /resume/i }).getAttribute('href')).toBe('/resume');
    expect(screen.getByRole('link', { name: /contact info/i }).getAttribute('href')).toBe('/contact-info');
  });

  it('navigates to the resume page', async () => {
    renderWithRouter();
    await userEvent.click(screen.getByRole('link', { name: /resume/i }));
    expect(screen.getByRole('heading', { name: /resume/i })).toBeTruthy();
  });

  it('navigates to the contact info page', async () => {
    renderWithRouter();
    await userEvent.click(screen.getByRole('link', { name: /contact info/i }));
    expect(screen.getByRole('heading', { name: /contact info/i })).toBeTruthy();
  });

  it('navigates back to the home page', async () => {
    renderWithRouter();
    await userEvent.click(screen.getByRole('link', { name: /resume/i }));
    await userEvent.click(screen.getByRole('link', { name: /home/i }));
    expect(screen.getByRole('heading', { name: /about me/i })).toBeTruthy();
  });
});
