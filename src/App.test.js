import { render, screen } from '@testing-library/react';
import App from './App';

test('renders portfolio navigation', () => {
  render(<App />);
  expect(screen.getByRole('link', { name: /marcos/i })).toBeInTheDocument();
  expect(screen.getAllByRole('link', { name: /projetos/i }).length).toBeGreaterThan(0);
});
