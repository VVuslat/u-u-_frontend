import { useState } from 'react';

const SearchForm = ({ onSearch, loading }) => {
  const [searchParams, setSearchParams] = useState({
    from: '',
    to: '',
    date: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (searchParams.from && searchParams.to && searchParams.date) {
      onSearch(searchParams);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setSearchParams(prev => ({
      ...prev,
      [name]: value
    }));
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6 mb-8">
      <h2 className="text-2xl font-bold mb-6 text-gray-800">Uçuş Ara</h2>
      <form onSubmit={handleSubmit} className="space-y-4 md:space-y-0 md:flex md:gap-4 md:items-end">
        <div className="flex-1">
          <label htmlFor="from" className="block text-sm font-medium text-gray-700 mb-2">
            Nereden
          </label>
          <input
            type="text"
            id="from"
            name="from"
            value={searchParams.from}
            onChange={handleChange}
            placeholder="Örn: İstanbul"
            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            required
          />
        </div>
        
        <div className="flex-1">
          <label htmlFor="to" className="block text-sm font-medium text-gray-700 mb-2">
            Nereye
          </label>
          <input
            type="text"
            id="to"
            name="to"
            value={searchParams.to}
            onChange={handleChange}
            placeholder="Örn: Ankara"
            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            required
          />
        </div>
        
        <div className="flex-1">
          <label htmlFor="date" className="block text-sm font-medium text-gray-700 mb-2">
            Tarih
          </label>
          <input
            type="date"
            id="date"
            name="date"
            value={searchParams.date}
            onChange={handleChange}
            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            required
            min={new Date().toISOString().split('T')[0]}
          />
        </div>
        
        <div>
          <button
            type="submit"
            disabled={loading}
            className="w-full md:w-auto px-8 py-2 bg-blue-600 text-white font-medium rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
          >
            {loading ? 'Aranıyor...' : 'Ara'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default SearchForm;
