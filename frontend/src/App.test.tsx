import React from 'react';
import { render, screen } from '@testing-library/react';
import App from './App';

test('renders the application heading', () => {
  render(<App />);
  const heading = screen.getByRole('heading', {
    name: /solubility predictor/i,
  });

  expect(heading).toBeInTheDocument();
});
