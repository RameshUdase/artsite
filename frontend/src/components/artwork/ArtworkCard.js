import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ShoppingCart, Heart, Star, Eye } from 'lucide-react';
import { useCart } from '../../contexts/CartContext';
import { useAuth } from '../../contexts/AuthContext';

const ArtworkCard = ({ artwork, showActions = true }) => {
  const { addToCart, isInCart } = useCart();
  const { isAuthenticated } = useAuth();

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    
    if (!isAuthenticated()) {
      // Redirect to login if not authenticated
      window.location.href = '/login';
      return;
    }
    
    addToCart(artwork);
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(price);
  };

  const getRatingStars = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;

    for (let i = 0; i < fullStars; i++) {
      stars.push(
        <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
      );
    }

    if (hasHalfStar) {
      stars.push(
        <Star key="half" className="w-4 h-4 fill-yellow-400 text-yellow-400" />
      );
    }

    const emptyStars = 5 - Math.ceil(rating);
    for (let i = 0; i < emptyStars; i++) {
      stars.push(
        <Star key={`empty-${i}`} className="w-4 h-4 text-gray-300" />
      );
    }

    return stars;
  };

  return (
    <motion.div
      whileHover={{ y: -5 }}
      transition={{ duration: 0.2 }}
      className="card group cursor-pointer"
    >
      <Link to={`/artwork/${artwork.id}`}>
        {/* Image Container */}
        <div className="relative overflow-hidden">
          <img
            src={artwork.imageUrl || '/placeholder-artwork.jpg'}
            alt={artwork.title}
            className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
            onError={(e) => {
              e.target.src = '/placeholder-artwork.jpg';
            }}
          />
          
          {/* Overlay with quick actions */}
          {showActions && (
            <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-30 transition-all duration-300 flex items-center justify-center">
              <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex space-x-2">
                <button
                  onClick={handleAddToCart}
                  className={`p-2 rounded-full ${
                    isInCart(artwork.id)
                      ? 'bg-green-500 text-white'
                      : 'bg-white text-gray-800 hover:bg-primary-600 hover:text-white'
                  } transition-colors duration-200`}
                  title={isInCart(artwork.id) ? 'Already in cart' : 'Add to cart'}
                >
                  <ShoppingCart className="w-5 h-5" />
                </button>
                <button className="p-2 rounded-full bg-white text-gray-800 hover:bg-accent-500 hover:text-white transition-colors duration-200">
                  <Heart className="w-5 h-5" />
                </button>
                <button className="p-2 rounded-full bg-white text-gray-800 hover:bg-blue-500 hover:text-white transition-colors duration-200">
                  <Eye className="w-5 h-5" />
                </button>
              </div>
            </div>
          )}

          {/* Featured Badge */}
          {artwork.featured && (
            <div className="absolute top-3 left-3 bg-primary-600 text-white px-2 py-1 rounded-full text-xs font-medium">
              Featured
            </div>
          )}

          {/* Category Badge */}
          <div className="absolute top-3 right-3 bg-white bg-opacity-90 text-gray-800 px-2 py-1 rounded-full text-xs font-medium">
            {artwork.category}
          </div>
        </div>

        {/* Content */}
        <div className="p-4">
          {/* Title and Artist */}
          <h3 className="text-lg font-semibold text-gray-900 mb-2 group-hover:text-primary-600 transition-colors duration-200">
            {artwork.title}
          </h3>
          <p className="text-sm text-gray-600 mb-3">
            by {artwork.artist?.firstName} {artwork.artist?.lastName}
          </p>

          {/* Rating */}
          <div className="flex items-center mb-3">
            <div className="flex items-center mr-2">
              {getRatingStars(artwork.averageRating || 0)}
            </div>
            <span className="text-sm text-gray-600">
              ({artwork.reviewCount || 0} reviews)
            </span>
          </div>

          {/* Medium and Year */}
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm text-gray-500 bg-gray-100 px-2 py-1 rounded">
              {artwork.medium}
            </span>
            {artwork.yearCreated && (
              <span className="text-sm text-gray-500">
                {artwork.yearCreated}
              </span>
            )}
          </div>

          {/* Price and Stock */}
          <div className="flex items-center justify-between">
            <div className="text-xl font-bold text-primary-600">
              {formatPrice(artwork.price)}
            </div>
            <div className="text-sm text-gray-500">
              {artwork.stockQuantity > 0 ? (
                <span className="text-green-600">In Stock</span>
              ) : (
                <span className="text-red-600">Out of Stock</span>
              )}
            </div>
          </div>
        </div>
      </Link>

      {/* Quick Add to Cart Button (Mobile) */}
      {showActions && (
        <div className="px-4 pb-4">
          <button
            onClick={handleAddToCart}
            disabled={artwork.stockQuantity <= 0}
            className={`w-full py-2 px-4 rounded-lg font-medium transition-colors duration-200 ${
              isInCart(artwork.id)
                ? 'bg-green-500 text-white cursor-not-allowed'
                : artwork.stockQuantity > 0
                ? 'bg-primary-600 hover:bg-primary-700 text-white'
                : 'bg-gray-300 text-gray-500 cursor-not-allowed'
            }`}
          >
            {isInCart(artwork.id)
              ? 'Added to Cart'
              : artwork.stockQuantity > 0
              ? 'Add to Cart'
              : 'Out of Stock'}
          </button>
        </div>
      )}
    </motion.div>
  );
};

export default ArtworkCard;
