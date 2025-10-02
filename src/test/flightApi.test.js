import { describe, it, expect } from 'vitest';
import { searchFlights } from '../services/flightApi';

describe('flightApi', () => {
  it('returns flight results', async () => {
    const searchParams = {
      from: 'İstanbul',
      to: 'Ankara',
      date: '2024-12-31'
    };

    const results = await searchFlights(searchParams);
    
    expect(results).toBeDefined();
    expect(Array.isArray(results)).toBe(true);
    expect(results.length).toBeGreaterThan(0);
  });

  it('filters flights by departure city', async () => {
    const searchParams = {
      from: 'İstanbul',
      to: '',
      date: '2024-12-31'
    };

    const results = await searchFlights(searchParams);
    
    results.forEach(flight => {
      expect(
        flight.departure.city.toLowerCase().includes('istanbul') ||
        flight.departure.airport.toLowerCase().includes('ist')
      ).toBe(true);
    });
  });

  it('returns results sorted by price', async () => {
    const searchParams = {
      from: 'İstanbul',
      to: 'Ankara',
      date: '2024-12-31'
    };

    const results = await searchFlights(searchParams);
    
    for (let i = 0; i < results.length - 1; i++) {
      expect(results[i].price).toBeLessThanOrEqual(results[i + 1].price);
    }
  });
});
