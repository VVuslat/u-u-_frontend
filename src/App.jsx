import { useState } from 'react';
import SearchForm from './components/SearchForm';
import FlightCard from './components/FlightCard';
import FlightDetails from './components/FlightDetails';
import { searchFlights } from './services/flightApi';

function App() {
  const [flights, setFlights] = useState([]);
  const [loading, setLoading] = useState(false);
  const [selectedFlight, setSelectedFlight] = useState(null);
  const [searched, setSearched] = useState(false);

  const handleSearch = async (searchParams) => {
    setLoading(true);
    setSearched(true);
    try {
      const results = await searchFlights(searchParams);
      setFlights(results);
    } catch (error) {
      console.error('Error searching flights:', error);
      setFlights([]);
    } finally {
      setLoading(false);
    }
  };

  const handleShowDetails = (flight) => {
    setSelectedFlight(flight);
  };

  const handleCloseDetails = () => {
    setSelectedFlight(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <header className="text-center mb-8">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-2">
            ✈️ Uçak Bileti Ara
          </h1>
          <p className="text-gray-600">En uygun fiyatlı uçak biletlerini bulun</p>
        </header>

        {/* Search Form */}
        <SearchForm onSearch={handleSearch} loading={loading} />

        {/* Loading State */}
        {loading && (
          <div className="text-center py-12">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
            <p className="mt-4 text-gray-600">Uçuşlar aranıyor...</p>
          </div>
        )}

        {/* Results */}
        {!loading && searched && (
          <div>
            {flights.length > 0 ? (
              <>
                <div className="mb-4">
                  <p className="text-gray-700 font-medium">
                    {flights.length} uçuş bulundu
                  </p>
                </div>
                <div className="space-y-4">
                  {flights.map((flight) => (
                    <FlightCard
                      key={flight.id}
                      flight={flight}
                      onShowDetails={handleShowDetails}
                    />
                  ))}
                </div>
              </>
            ) : (
              <div className="text-center py-12 bg-white rounded-lg shadow-md">
                <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <p className="mt-4 text-gray-600 text-lg">
                  Üzgünüz, bu kriterlere uygun uçuş bulunamadı.
                </p>
                <p className="mt-2 text-gray-500 text-sm">
                  Lütfen farklı tarih veya lokasyon deneyiniz.
                </p>
              </div>
            )}
          </div>
        )}

        {/* Welcome Message */}
        {!loading && !searched && (
          <div className="text-center py-12 bg-white rounded-lg shadow-md">
            <svg className="mx-auto h-16 w-16 text-blue-600 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
            </svg>
            <p className="text-gray-600 text-lg">
              Uçuş aramak için yukarıdaki formu doldurun
            </p>
          </div>
        )}
      </div>

      {/* Flight Details Modal */}
      {selectedFlight && (
        <FlightDetails
          flight={selectedFlight}
          onClose={handleCloseDetails}
        />
      )}
    </div>
  );
}

export default App;
