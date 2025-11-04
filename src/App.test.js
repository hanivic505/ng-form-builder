import { render, screen } from '@testing-library/react';
import App from './App';

test('renders form builder heading', () => {
  render(<App />);
  const headingElement = screen.getByText(/Form Builder/i);
  expect(headingElement).toBeInTheDocument();
});
