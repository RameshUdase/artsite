import React, { useState, useEffect } from 'react';
import { useQuery } from 'react-query';
import axios from 'axios';
import ArtworkCard from '../components/artwork/ArtworkCard';
import LoadingSpinner from '../components/ui/LoadingSpinner';

const Gallery = () => {
  const [page, setPage] = useState(0);
  const [size] = useState(12);
  const [searchKeyword, setSearchKeyword] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [selectedMedium, setSelectedMedium] = useState('');
  const [priceRange, setPriceRange] = useState({ min: '', max: '' });

  const { data: artworks, isLoading, error } = useQuery(
    ['artworks', page, size, searchKeyword, selectedCategory, selectedMedium, priceRange],
    async () => {
      let url = `/api/artworks?page=${page}&size=${size}`;
      
      if (searchKeyword) {
        url = `/api/artworks/search?keyword=${encodeURIComponent(searchKeyword)}&page=${page}&size=${size}`;
      } else if (selectedCategory) {
        url = `/api/artworks/category/${selectedCategory}?page=${page}&size=${size}`;
      } else if (selectedMedium) {
        url = `/api/artworks/medium/${selectedMedium}?page=${page}&size=${size}`;
      } else if (priceRange.min || priceRange.max) {
        url = `/api/artworks/price-range?minPrice=${priceRange.min || 0}&maxPrice=${priceRange.max || 999999}&page=${page}&size=${size}`;
      }
      
      const response = await axios.get(url);
      return response.data;
    },
    {
      keepPreviousData: true,
    }
  );

  const { data: categories } = useQuery('categories', async () => {
    const response = await axios.get('/api/artworks/categories');
    return response.data;
  });

  const { data: mediums } = useQuery('mediums', async () => {
    const response = await axios.get('/api/artworks/mediums');
    return response.data;
  });

  const handleSearch = (e) => {
    e.preventDefault();
    setPage(0);
  };

  const handleFilterChange = () => {
    setPage(0);
  };

  const clearFilters = () => {
    setSearchKeyword('');
    setSelectedCategory('');
    setSelectedMedium('');
    setPriceRange({ min: '', max: '' });
    setPage(0);
  };

  if (error) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center text-red-600">
          Error loading artworks: {error.message}
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-6">Art Gallery</h1>
        
        {/* Search and Filters */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <form onSubmit={handleSearch} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <input
                type="text"
                placeholder="Search artworks..."
                value={searchKeyword}
                onChange={(e) => setSearchKeyword(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              
              <select
                value={selectedCategory}
                onChange={(e) => {
                  setSelectedCategory(e.target.value);
                  handleFilterChange();
                }}
                className="px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="">All Categories</option>
                {categories?.map((category) => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>
              
              <select
                value={selectedMedium}
                onChange={(e) => {
                  setSelectedMedium(e.target.value);
                  handleFilterChange();
                }}
                className="px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="">All Mediums</option>
                {mediums?.map((medium) => (
                  <option key={medium} value={medium}>
                    {medium}
                  </option>
                ))}
              </select>
              
              <button
                type="submit"
                className="px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
              >
                Search
              </button>
            </div>
            
            {/* Price Range */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <input
                type="number"
                placeholder="Min Price"
                value={priceRange.min}
                onChange={(e) => {
                  setPriceRange(prev => ({ ...prev, min: e.target.value }));
                  handleFilterChange();
                }}
                className="px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              <input
                type="number"
                placeholder="Max Price"
                value={priceRange.max}
                onChange={(e) => {
                  setPriceRange(prev => ({ ...prev, max: e.target.value }));
                  handleFilterChange();
                }}
                className="px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              <button
                type="button"
                onClick={clearFilters}
                className="px-6 py-2 bg-gray-500 text-white rounded-md hover:bg-gray-600 focus:ring-2 focus:ring-gray-500 focus:ring-offset-2"
              >
                Clear Filters
              </button>
            </div>
          </form>
        </div>
      </div>

      {/* Artworks Grid */}
      {isLoading ? (
        <LoadingSpinner />
      ) : (
        <>
          {artworks?.content && artworks.content.length > 0 ? (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {artworks.content.map((artwork) => (
                  <ArtworkCard key={artwork.id} artwork={artwork} />
                ))}
              </div>
              
              {/* Pagination */}
              {artworks.totalPages > 1 && (
                <div className="flex justify-center mt-8">
                  <nav className="flex space-x-2">
                    <button
                      onClick={() => setPage(Math.max(0, page - 1))}
                      disabled={page === 0}
                      className="px-4 py-2 text-sm font-medium text-gray-500 bg-white border border-gray-300 rounded-md hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      Previous
                    </button>
                    
                    {Array.from({ length: Math.min(5, artworks.totalPages) }, (_, i) => {
                      const pageNum = Math.max(0, Math.min(artworks.totalPages - 1, page - 2 + i));
                      return (
                        <button
                          key={pageNum}
                          onClick={() => setPage(pageNum)}
                          className={`px-4 py-2 text-sm font-medium rounded-md ${
                            pageNum === page
                              ? 'bg-blue-600 text-white'
                              : 'text-gray-500 bg-white border border-gray-300 hover:bg-gray-50'
                          }`}
                        >
                          {pageNum + 1}
                        </button>
                      );
                    })}
                    
                    <button
                      onClick={() => setPage(Math.min(artworks.totalPages - 1, page + 1))}
                      disabled={page === artworks.totalPages - 1}
                      className="px-4 py-2 text-sm font-medium text-gray-500 bg-white border border-gray-300 rounded-md hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      Next
                    </button>
                  </nav>
                </div>
              )}
            </>
          ) : (
            <div className="text-center py-12">
              <p className="text-gray-500 text-lg">No artworks found matching your criteria.</p>
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default Gallery;
