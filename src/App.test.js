import { render, screen } from '@testing-library/react';
import App from './App';

test('renders MICLEE Railway App caption', () => {
  render(<App />);
  const captionElement = screen.getByText(/MICLEE Railway App/i);
  expect(captionElement).toBeInTheDocument();
});