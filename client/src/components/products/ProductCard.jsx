import { motion } from 'framer-motion';
import { IndianRupee } from 'lucide-react';

const ProductCard = ({ product, onClick }) => {
  const firstImage = product.images && product.images[0] ? product.images[0].url : 'https://via.placeholder.com/400';

  return (
    <motion.div
      whileHover={{ y: -8, boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1)' }}
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      className="bg-white rounded-xl overflow-hidden shadow-lg cursor-pointer transition-all duration-300 group"
    >
      {/* Product Image */}
      <div className="relative h-64 overflow-hidden bg-gray-100">
        <img
          src={firstImage}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      </div>

      {/* Product Info */}
      <div className="p-5">
        <h3 className="text-xl font-bold text-gray-900 mb-2 truncate group-hover:text-primary transition-colors">
          {product.name}
        </h3>
        
        <div className="flex items-center space-x-1 text-2xl font-bold text-primary">
          <IndianRupee className="w-6 h-6" />
          <span>{parseFloat(product.price).toLocaleString('en-IN')}</span>
        </div>

        {product.seller && (
          <p className="mt-3 text-sm text-gray-600">
            Seller: <span className="font-medium text-gray-900">{product.seller.name}</span>
          </p>
        )}

        <motion.div
          whileHover={{ scale: 1.05 }}
          className="mt-4 text-center bg-gradient-to-r from-primary to-secondary text-white py-2 px-4 rounded-lg font-semibold opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        >
          View Details
        </motion.div>
      </div>
    </motion.div>
  );
};

export default ProductCard;