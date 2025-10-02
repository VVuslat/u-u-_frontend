// Mock flight data
const mockFlights = [
  {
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
  },
  {
    id: '2',
    airline: 'Pegasus Airlines',
    flightNumber: 'PC456',
    departure: {
      airport: 'IST',
      time: '14:30',
      city: 'İstanbul'
    },
    arrival: {
      airport: 'ESB',
      time: '15:45',
      city: 'Ankara'
    },
    price: 380,
    duration: '1s 15dk',
    availableSeats: 32
  },
  {
    id: '3',
    airline: 'Turkish Airlines',
    flightNumber: 'TK789',
    departure: {
      airport: 'IST',
      time: '18:00',
      city: 'İstanbul'
    },
    arrival: {
      airport: 'ESB',
      time: '19:15',
      city: 'Ankara'
    },
    price: 520,
    duration: '1s 15dk',
    availableSeats: 12
  },
  {
    id: '4',
    airline: 'AnadoluJet',
    flightNumber: 'AJ234',
    departure: {
      airport: 'IST',
      time: '08:30',
      city: 'İstanbul'
    },
    arrival: {
      airport: 'ESB',
      time: '09:45',
      city: 'Ankara'
    },
    price: 320,
    duration: '1s 15dk',
    availableSeats: 58
  }
];

// Mock API function to search flights
export const searchFlights = async (searchParams) => {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 800));

  // Filter flights based on search params
  let results = mockFlights;
  
  if (searchParams.from) {
    results = results.filter(flight => 
      flight.departure.city.toLowerCase().includes(searchParams.from.toLowerCase()) ||
      flight.departure.airport.toLowerCase().includes(searchParams.from.toLowerCase())
    );
  }
  
  if (searchParams.to) {
    results = results.filter(flight => 
      flight.arrival.city.toLowerCase().includes(searchParams.to.toLowerCase()) ||
      flight.arrival.airport.toLowerCase().includes(searchParams.to.toLowerCase())
    );
  }
  
  // Sort by price (cheapest first)
  return results.sort((a, b) => a.price - b.price);
};
