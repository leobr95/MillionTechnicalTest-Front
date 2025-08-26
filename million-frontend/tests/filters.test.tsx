import { render, screen, fireEvent } from '@testing-library/react';
import Filters from '@/components/Filters';

it('calls onApply with typed values', () => {
  const onApply = vi.fn();
  render(<Filters onApply={onApply} />);
  fireEvent.change(screen.getByPlaceholderText(/Search by name/i), { target: { value: 'sunny' } });
  fireEvent.change(screen.getByPlaceholderText(/Search by address/i), { target: { value: 'cali' } });
  fireEvent.click(screen.getByRole('button', { name: /apply/i }));
  expect(onApply).toHaveBeenCalledWith(expect.objectContaining({ name: 'sunny', address: 'cali' }));
});
