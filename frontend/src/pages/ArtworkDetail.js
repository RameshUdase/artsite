import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useQuery, useMutation, useQueryClient } from 'react-query';
import { useAuth } from '../contexts/AuthContext';
import { useCart } from '../contexts/CartContext';
import axios from 'axios';
import LoadingSpinner from '../components/ui/LoadingSpinner';
import toast from 'react-hot-toast';

const ArtworkDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [reviewText, setReviewText] = useState('');
  const [rating, setRating] = useState(5);
  const queryClient = useQueryClient();

  const { data: artwork, isLoading, error } = useQuery(
    ['artwork', id],
    async () => {
      const response = await axios.get(`/api/artworks/${id}`);
      return response.data;
    }
  );

  const { data: reviews } = useQuery(
    ['reviews', id],
    async () => {
      const response = await axios.get(`/api/artworks/${id}/reviews`);
      return response.data;
    }
  );

  const addToCartMutation = useMutation(
    async () => {
      await addToCart(artwork, quantity);
    },
    {
      onSuccess: () => {
        toast.success('Added to cart successfully!');
      },
      onError: (error) => {
        toast.error('Failed to add to cart');
      },
    }
  );

  const submitReviewMutation = useMutation(
    async (reviewData) => {
      const response = await axios.post(`/api/artworks/${id}/reviews`, reviewData, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem('token')}`,
        },
      });
      return response.data;
    },
    {
      onSuccess: () => {
        toast.success('Review submitted successfully!');
        setReviewText('');
        setRating(5);
        queryClient.invalidateQueries(['reviews', id]);
      },
      onError: (error) => {
        toast.error('Failed to submit review');
      },
    }
  );

  const handleAddToCart = () => {
    if (!user) {
      toast.error('Please login to add items to cart');
      navigate('/login');
      return;
    }
    addToCartMutation.mutate();
  };

  const handleSubmitReview = (e) => {
    e.preventDefault();
    if (!user) {
      toast.error('Please login to submit a review');
      navigate('/login');
      return;
    }
    submitReviewMutation.mutate({
      rating,
      comment: reviewText,
    });
  };

  if (isLoading) return <LoadingSpinner />;
  if (error) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center text-red-600">
          Error loading artwork: {error.message}
        </div>
      </div>
    );
  }
  if (!artwork) return null;

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Artwork Image */}
        <div className="space-y-4">
          <div className="aspect-square bg-gray-100 rounded-lg overflow-hidden">
            {artwork.imageUrl ? (
              <img
                src={artwork.imageUrl}
                alt={artwork.title}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-gray-400">
                <span>No image available</span>
              </div>
            )}
          </div>
          
          {/* Additional Images */}
          {artwork.additionalImages && artwork.additionalImages.length > 0 && (
            <div className="grid grid-cols-4 gap-2">
              {artwork.additionalImages.map((image, index) => (
                <div key={index} className="aspect-square bg-gray-100 rounded-lg overflow-hidden">
                  <img
                    src={image}
                    alt={`${artwork.title} ${index + 1}`}
                    className="w-full h-full object-cover cursor-pointer hover:opacity-80"
                  />
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Artwork Details */}
        <div className="space-y-6">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">{artwork.title}</h1>
            <p className="text-lg text-gray-600 mb-4">by {artwork.artistName}</p>
            
            <div className="flex items-center space-x-4 mb-4">
              <span className="text-2xl font-bold text-blue-600">${artwork.price}</span>
              {artwork.originalPrice && artwork.originalPrice > artwork.price && (
                <span className="text-lg text-gray-500 line-through">${artwork.originalPrice}</span>
              )}
            </div>

            <div className="flex items-center space-x-4 mb-4">
              <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm">
                {artwork.category}
              </span>
              <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm">
                {artwork.medium}
              </span>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-2">Description</h3>
            <p className="text-gray-700 leading-relaxed">{artwork.description}</p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <h4 className="font-semibold text-gray-700">Dimensions</h4>
              <p className="text-gray-600">{artwork.dimensions}</p>
            </div>
            <div>
              <h4 className="font-semibold text-gray-700">Year Created</h4>
              <p className="text-gray-600">{artwork.yearCreated}</p>
            </div>
            <div>
              <h4 className="font-semibold text-gray-700">Condition</h4>
              <p className="text-gray-600">{artwork.condition}</p>
            </div>
            <div>
              <h4 className="font-semibold text-gray-700">Availability</h4>
              <p className="text-gray-600">
                {artwork.inStock ? 'In Stock' : 'Out of Stock'}
              </p>
            </div>
          </div>

          {/* Add to Cart */}
          {artwork.inStock && (
            <div className="space-y-4">
              <div className="flex items-center space-x-4">
                <label htmlFor="quantity" className="font-semibold">Quantity:</label>
                <select
                  id="quantity"
                  value={quantity}
                  onChange={(e) => setQuantity(parseInt(e.target.value))}
                  className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  {[1, 2, 3, 4, 5].map((num) => (
                    <option key={num} value={num}>
                      {num}
                    </option>
                  ))}
                </select>
              </div>
              
              <button
                onClick={handleAddToCart}
                disabled={addToCartMutation.isLoading}
                className="w-full bg-blue-600 text-white py-3 px-6 rounded-lg hover:bg-blue-700 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {addToCartMutation.isLoading ? 'Adding...' : 'Add to Cart'}
              </button>
            </div>
          )}

          {/* Reviews Section */}
          <div className="border-t pt-6">
            <h3 className="text-lg font-semibold mb-4">Reviews</h3>
            
            {user && (
              <form onSubmit={handleSubmitReview} className="mb-6">
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Rating
                    </label>
                    <select
                      value={rating}
                      onChange={(e) => setRating(parseInt(e.target.value))}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      {[5, 4, 3, 2, 1].map((num) => (
                        <option key={num} value={num}>
                          {num} Star{num !== 1 ? 's' : ''}
                        </option>
                      ))}
                    </select>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Comment
                    </label>
                    <textarea
                      value={reviewText}
                      onChange={(e) => setReviewText(e.target.value)}
                      rows={3}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="Share your thoughts about this artwork..."
                    />
                  </div>
                  
                  <button
                    type="submit"
                    disabled={submitReviewMutation.isLoading}
                    className="bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700 focus:ring-2 focus:ring-green-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {submitReviewMutation.isLoading ? 'Submitting...' : 'Submit Review'}
                  </button>
                </div>
              </form>
            )}

            {/* Display Reviews */}
            <div className="space-y-4">
              {reviews && reviews.length > 0 ? (
                reviews.map((review) => (
                  <div key={review.id} className="border-b pb-4">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center space-x-2">
                        <span className="font-medium">{review.userName}</span>
                        <div className="flex text-yellow-400">
                          {[...Array(5)].map((_, i) => (
                            <span key={i}>
                              {i < review.rating ? '★' : '☆'}
                            </span>
                          ))}
                        </div>
                      </div>
                      <span className="text-sm text-gray-500">
                        {new Date(review.createdAt).toLocaleDateString()}
                      </span>
                    </div>
                    <p className="text-gray-700">{review.comment}</p>
                  </div>
                ))
              ) : (
                <p className="text-gray-500">No reviews yet. Be the first to review this artwork!</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ArtworkDetail;
