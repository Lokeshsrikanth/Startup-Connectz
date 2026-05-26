import { render, screen } from '@testing-library/react';
import AppAdmin from './AppAdmin';

test('renders learn react link', () => {
  render(<AppAdmin/>);
  const linkElement = screen.getByText(/learn react/i);
  expect(linkElement).toBeInTheDocument();
});
