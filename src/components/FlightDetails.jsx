import { useEffect } from 'react';

const FlightDetails = ({ flight, onClose }) => {
  // Close modal on Escape key
  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, [onClose]);

  if (!flight) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto" aria-labelledby="modal-title" role="dialog" aria-modal="true">
      {/* Background overlay */}
      <div className="flex items-center justify-center min-h-screen px-4 pt-4 pb-20 text-center sm:block sm:p-0">
        <div 
          className="fixed inset-0 bg-gray-500 bg-opacity-75 transition-opacity" 
          aria-hidden="true"
          onClick={onClose}
        ></div>

        {/* Center modal */}
        <span className="hidden sm:inline-block sm:align-middle sm:h-screen" aria-hidden="true">&#8203;</span>

        <div className="inline-block align-bottom bg-white rounded-lg text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-2xl sm:w-full">
          {/* Header */}
          <div className="bg-blue-600 px-6 py-4 flex justify-between items-center">
            <h3 className="text-xl font-bold text-white" id="modal-title">
              Uçuş Detayları
            </h3>
            <button
              onClick={onClose}
              className="text-white hover:text-gray-200 transition-colors"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* Content */}
          <div className="bg-white px-6 py-6">
            <div className="space-y-6">
              {/* Flight Info */}
              <div>
                <h4 className="text-lg font-semibold text-gray-800 mb-3">Uçuş Bilgileri</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-gray-600">Havayolu</p>
                    <p className="text-base font-medium text-gray-900">{flight.airline}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Uçuş Numarası</p>
                    <p className="text-base font-medium text-gray-900">{flight.flightNumber}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Süre</p>
                    <p className="text-base font-medium text-gray-900">{flight.duration}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Müsait Koltuk</p>
                    <p className="text-base font-medium text-gray-900">{flight.availableSeats} koltuk</p>
                  </div>
                </div>
              </div>

              {/* Departure Info */}
              <div>
                <h4 className="text-lg font-semibold text-gray-800 mb-3">Kalkış</h4>
                <div className="bg-gray-50 p-4 rounded-lg">
                  <div className="flex justify-between items-start">
                    <div>
                      <p className="text-sm text-gray-600">Şehir</p>
                      <p className="text-base font-medium text-gray-900">{flight.departure.city}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Havalimanı</p>
                      <p className="text-base font-medium text-gray-900">{flight.departure.airport}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Saat</p>
                      <p className="text-2xl font-bold text-blue-600">{flight.departure.time}</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Arrival Info */}
              <div>
                <h4 className="text-lg font-semibold text-gray-800 mb-3">Varış</h4>
                <div className="bg-gray-50 p-4 rounded-lg">
                  <div className="flex justify-between items-start">
                    <div>
                      <p className="text-sm text-gray-600">Şehir</p>
                      <p className="text-base font-medium text-gray-900">{flight.arrival.city}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Havalimanı</p>
                      <p className="text-base font-medium text-gray-900">{flight.arrival.airport}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Saat</p>
                      <p className="text-2xl font-bold text-blue-600">{flight.arrival.time}</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Price */}
              <div className="border-t pt-4">
                <div className="flex justify-between items-center">
                  <span className="text-lg font-semibold text-gray-800">Toplam Fiyat</span>
                  <span className="text-3xl font-bold text-blue-600">₺{flight.price}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="bg-gray-50 px-6 py-4 flex justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-6 py-2 border border-gray-300 rounded-md text-gray-700 font-medium hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2 transition-colors"
            >
              Kapat
            </button>
            <button
              type="button"
              className="px-6 py-2 bg-blue-600 text-white font-medium rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors"
            >
              Rezervasyon Yap
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FlightDetails;
