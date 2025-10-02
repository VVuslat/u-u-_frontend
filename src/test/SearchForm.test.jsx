import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import SearchForm from '../components/SearchForm';

describe('SearchForm', () => {
  it('renders all input fields', () => {
    const mockOnSearch = vi.fn();
    render(<SearchForm onSearch={mockOnSearch} loading={false} />);
    
    expect(screen.getByLabelText(/nereden/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/nereye/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/tarih/i)).toBeInTheDocument();
  });

  it('calls onSearch with correct params when form is submitted', () => {
    const mockOnSearch = vi.fn();
    render(<SearchForm onSearch={mockOnSearch} loading={false} />);
    
    const fromInput = screen.getByLabelText(/nereden/i);
    const toInput = screen.getByLabelText(/nereye/i);
    const dateInput = screen.getByLabelText(/tarih/i);

    fireEvent.change(fromInput, { target: { value: 'İstanbul' } });
    fireEvent.change(toInput, { target: { value: 'Ankara' } });
    fireEvent.change(dateInput, { target: { value: '2025-12-31' } });
    
    const form = screen.getByRole('button', { name: /ara/i }).closest('form');
    fireEvent.submit(form);

    expect(mockOnSearch).toHaveBeenCalledWith({
      from: 'İstanbul',
      to: 'Ankara',
      date: '2025-12-31'
    });
  });

  it('disables button when loading', () => {
    const mockOnSearch = vi.fn();
    render(<SearchForm onSearch={mockOnSearch} loading={true} />);
    
    const submitButton = screen.getByRole('button', { name: /aranıyor/i });
    expect(submitButton).toBeDisabled();
  });
});
