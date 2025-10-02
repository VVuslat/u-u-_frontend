import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import FlightCard from '../components/FlightCard';

const mockFlight = {
  id: '1',
  airline: 'Turkish Airlines',
  flightNumber: 'TK123',
  departure: {
    airport: 'IST',
    time: '10:00',
    city: 'İstanbul'
  },
  arrival: {
    airport: 'ESB',
    time: '11:15',
    city: 'Ankara'
  },
  price: 450,
  duration: '1s 15dk',
  availableSeats: 45
};

describe('FlightCard', () => {
  it('renders flight information correctly', () => {
    const mockOnShowDetails = vi.fn();
    render(<FlightCard flight={mockFlight} onShowDetails={mockOnShowDetails} />);
    
    expect(screen.getByText('Turkish Airlines')).toBeInTheDocument();
    expect(screen.getByText('TK123')).toBeInTheDocument();
    expect(screen.getByText('10:00')).toBeInTheDocument();
    expect(screen.getByText('11:15')).toBeInTheDocument();
    expect(screen.getByText('IST')).toBeInTheDocument();
    expect(screen.getByText('ESB')).toBeInTheDocument();
    expect(screen.getByText('₺450')).toBeInTheDocument();
  });

  it('calls onShowDetails when button is clicked', () => {
    const mockOnShowDetails = vi.fn();
    render(<FlightCard flight={mockFlight} onShowDetails={mockOnShowDetails} />);
    
    const detailsButton = screen.getByRole('button', { name: /detaylar/i });
    fireEvent.click(detailsButton);

    expect(mockOnShowDetails).toHaveBeenCalledWith(mockFlight);
  });
});
