import { render, screen } from '@testing-library/react';
import PropertyCard from '@/components/PropertyCard';
import { PropertyDto } from '@/lib/types';

const p: PropertyDto = {
  id: 'PRO-1', idOwner:'OWN-1', name:'Sunny Apartment',
  addressProperty:'Cali', priceProperty:185000, imageUrl:'https://picsum.photos/seed/apt1/640/360'
};

it('renders price and name', () => {
  render(<PropertyCard p={p} />);
  expect(screen.getByText(/Sunny Apartment/)).toBeInTheDocument();
  expect(screen.getByText(/\$?185,?000/i)).toBeInTheDocument();
});
