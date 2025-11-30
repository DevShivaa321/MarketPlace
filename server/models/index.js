const User = require('./User');
const Product = require('./Product');

// Define relationships
User.hasMany(Product, { 
  foreignKey: 'sellerId',
  as: 'products',
  onDelete: 'CASCADE'
});

Product.belongsTo(User, { 
  foreignKey: 'sellerId',
  as: 'seller'
});

module.exports = { User, Product };