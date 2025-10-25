import React, { useState, useEffect, useContext } from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
  Image,
  Dimensions,
} from 'react-native';
import {
  Text,
  Button,
  ActivityIndicator,
  Snackbar,
  Chip,
  Divider,
  Card,
} from 'react-native-paper';
import { Ionicons } from '@expo/vector-icons';
import { productAPI } from '../services/api';
import { CartContext } from '../context/CartContext';

const { width } = Dimensions.get('window');

const ProductDetailsScreen = ({ route, navigation }) => {
  const { productId } = route.params;
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const [snackbarVisible, setSnackbarVisible] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState('');

  const { addToCart } = useContext(CartContext);

  useEffect(() => {
    fetchProduct();
  }, [productId]);

  const fetchProduct = async () => {
    try {
      setLoading(true);
      const response = await productAPI.getById(productId);
      setProduct(response.data);
    } catch (error) {
      console.error('Error fetching product:', error);
      setSnackbarMessage('Failed to load product details');
      setSnackbarVisible(true);
    } finally {
      setLoading(false);
    }
  };

  const handleAddToCart = async () => {
    const result = await addToCart(productId, quantity);
    if (result.success) {
      setSnackbarMessage(`Added ${quantity} item(s) to cart!`);
      setSnackbarVisible(true);
    } else {
      setSnackbarMessage(result.message);
      setSnackbarVisible(true);
    }
  };

  const incrementQuantity = () => {
    if (quantity < product.stock) {
      setQuantity(quantity + 1);
    }
  };

  const decrementQuantity = () => {
    if (quantity > 1) {
      setQuantity(quantity - 1);
    }
  };

  if (loading) {
    return (
      <View style={styles.centerContainer}>
        <ActivityIndicator size="large" color="#6200ee" />
      </View>
    );
  }

  if (!product) {
    return (
      <View style={styles.centerContainer}>
        <Text>Product not found</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <ScrollView>
        <Image source={{ uri: product.image_url }} style={styles.productImage} />

        <View style={styles.content}>
          <Text style={styles.productName}>{product.name}</Text>

          <View style={styles.ratingContainer}>
            <Chip icon="star" style={styles.ratingChip}>
              {product.rating.toFixed(1)}
            </Chip>
            <Text style={styles.reviewCount}>
              ({product.reviews?.length || 0} reviews)
            </Text>
          </View>

          <Text style={styles.price}>${product.price.toFixed(2)}</Text>

          <Chip
            style={[
              styles.stockChip,
              product.stock > 0 ? styles.inStock : styles.outOfStock,
            ]}
          >
            {product.stock > 0 ? `${product.stock} in stock` : 'Out of stock'}
          </Chip>

          <Divider style={styles.divider} />

          <Text style={styles.sectionTitle}>Description</Text>
          <Text style={styles.description}>{product.description}</Text>

          <Divider style={styles.divider} />

          <Text style={styles.sectionTitle}>Category</Text>
          <Chip icon="tag" style={styles.categoryChip}>
            {product.category}
          </Chip>

          {product.reviews && product.reviews.length > 0 && (
            <>
              <Divider style={styles.divider} />
              <Text style={styles.sectionTitle}>Customer Reviews</Text>
              {product.reviews.slice(0, 3).map((review, index) => (
                <Card key={index} style={styles.reviewCard}>
                  <Card.Content>
                    <View style={styles.reviewHeader}>
                      <Text style={styles.reviewUser}>{review.user}</Text>
                      <View style={styles.reviewRating}>
                        <Ionicons name="star" size={16} color="#FFD700" />
                        <Text style={styles.reviewRatingText}>
                          {review.rating}
                        </Text>
                      </View>
                    </View>
                    <Text style={styles.reviewComment}>{review.comment}</Text>
                  </Card.Content>
                </Card>
              ))}
            </>
          )}
        </View>
      </ScrollView>

      {product.stock > 0 && (
        <View style={styles.footer}>
          <View style={styles.quantityContainer}>
            <Button
              mode="outlined"
              onPress={decrementQuantity}
              disabled={quantity <= 1}
              compact
            >
              -
            </Button>
            <Text style={styles.quantityText}>{quantity}</Text>
            <Button
              mode="outlined"
              onPress={incrementQuantity}
              disabled={quantity >= product.stock}
              compact
            >
              +
            </Button>
          </View>
          <Button
            mode="contained"
            onPress={handleAddToCart}
            style={styles.addToCartButton}
            icon="cart"
          >
            Add to Cart
          </Button>
        </View>
      )}

      <Snackbar
        visible={snackbarVisible}
        onDismiss={() => setSnackbarVisible(false)}
        duration={2000}
      >
        {snackbarMessage}
      </Snackbar>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  productImage: {
    width: width,
    height: width,
    resizeMode: 'cover',
  },
  content: {
    padding: 16,
  },
  productName: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  ratingChip: {
    marginRight: 10,
  },
  reviewCount: {
    color: '#666',
  },
  price: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#6200ee',
    marginBottom: 10,
  },
  stockChip: {
    alignSelf: 'flex-start',
    marginBottom: 10,
  },
  inStock: {
    backgroundColor: '#e8f5e9',
  },
  outOfStock: {
    backgroundColor: '#ffebee',
  },
  divider: {
    marginVertical: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  description: {
    fontSize: 16,
    lineHeight: 24,
    color: '#333',
  },
  categoryChip: {
    alignSelf: 'flex-start',
  },
  reviewCard: {
    marginBottom: 10,
  },
  reviewHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 5,
  },
  reviewUser: {
    fontWeight: 'bold',
  },
  reviewRating: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  reviewRatingText: {
    marginLeft: 5,
    fontWeight: 'bold',
  },
  reviewComment: {
    color: '#666',
  },
  footer: {
    flexDirection: 'row',
    padding: 16,
    backgroundColor: '#fff',
    borderTopWidth: 1,
    borderTopColor: '#e0e0e0',
    alignItems: 'center',
  },
  quantityContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 16,
  },
  quantityText: {
    fontSize: 18,
    fontWeight: 'bold',
    marginHorizontal: 16,
    minWidth: 30,
    textAlign: 'center',
  },
  addToCartButton: {
    flex: 1,
  },
});

export default ProductDetailsScreen;

