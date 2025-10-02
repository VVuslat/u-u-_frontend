export interface Flight {
  id: string;
  airline: string;
  flightNumber: string;
  departure: {
    airport: string;
    time: string;
    city: string;
  };
  arrival: {
    airport: string;
    time: string;
    city: string;
  };
  price: number;
  duration: string;
  availableSeats: number;
}

export interface SearchParams {
  from: string;
  to: string;
  date: string;
}
