import React, { useState, useEffect, useContext } from 'react';
import {
  View,
  StyleSheet,
  FlatList,
  Image,
  TouchableOpacity,
  RefreshControl,
} from 'react-native';
import {
  Text,
  Searchbar,
  Card,
  Button,
  ActivityIndicator,
  Snackbar,
  Chip,
} from 'react-native-paper';
import { productAPI } from '../services/api';
import { CartContext } from '../context/CartContext';

const HomeScreen = ({ navigation }) => {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [snackbarVisible, setSnackbarVisible] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState('');

  const { addToCart } = useContext(CartContext);

  useEffect(() => {
    fetchProducts();
  }, []);

  useEffect(() => {
    if (searchQuery) {
      const filtered = products.filter(
        (product) =>
          product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          product.description.toLowerCase().includes(searchQuery.toLowerCase())
      );
      setFilteredProducts(filtered);
    } else {
      setFilteredProducts(products);
    }
  }, [searchQuery, products]);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const response = await productAPI.getAll();
      setProducts(response.data);
      setFilteredProducts(response.data);
    } catch (error) {
      console.error('Error fetching products:', error);
      setSnackbarMessage('Failed to load products');
      setSnackbarVisible(true);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  const handleAddToCart = async (productId) => {
    const result = await addToCart(productId, 1);
    if (result.success) {
      setSnackbarMessage('Added to cart successfully!');
    } else {
      setSnackbarMessage(result.message);
    }
    setSnackbarVisible(true);
  };

  const renderProduct = ({ item }) => (
    <Card style={styles.productCard}>
      <TouchableOpacity
        onPress={() => navigation.navigate('ProductDetails', { productId: item._id })}
      >
        <Card.Cover source={{ uri: item.image_url }} style={styles.productImage} />
        <Card.Content style={styles.productContent}>
          <Text style={styles.productName} numberOfLines={2}>
            {item.name}
          </Text>
          <View style={styles.productInfo}>
            <Chip icon="star" style={styles.ratingChip} compact>
              {item.rating.toFixed(1)}
            </Chip>
            <Text style={styles.category}>{item.category}</Text>
          </View>
          <Text style={styles.price}>${item.price.toFixed(2)}</Text>
          <Text style={styles.stock}>
            {item.stock > 0 ? `${item.stock} in stock` : 'Out of stock'}
          </Text>
        </Card.Content>
      </TouchableOpacity>
      <Card.Actions>
        <Button
          mode="contained"
          onPress={() => handleAddToCart(item._id)}
          disabled={item.stock === 0}
          style={styles.addButton}
          compact
        >
          Add to Cart
        </Button>
      </Card.Actions>
    </Card>
  );

  if (loading) {
    return (
      <View style={styles.centerContainer}>
        <ActivityIndicator size="large" color="#6200ee" />
        <Text style={styles.loadingText}>Loading products...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Searchbar
        placeholder="Search products..."
        onChangeText={setSearchQuery}
        value={searchQuery}
        style={styles.searchbar}
      />

      <FlatList
        data={filteredProducts}
        renderItem={renderProduct}
        keyExtractor={(item) => item._id}
        numColumns={2}
        contentContainerStyle={styles.productList}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={fetchProducts} />
        }
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>No products found</Text>
          </View>
        }
      />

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
    backgroundColor: '#f5f5f5',
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    marginTop: 10,
    fontSize: 16,
    color: '#666',
  },
  searchbar: {
    margin: 10,
    elevation: 2,
  },
  productList: {
    padding: 5,
  },
  productCard: {
    flex: 1,
    margin: 5,
    maxWidth: '48%',
  },
  productImage: {
    height: 150,
  },
  productContent: {
    paddingTop: 10,
  },
  productName: {
    fontSize: 14,
    fontWeight: 'bold',
    marginBottom: 5,
    height: 40,
  },
  productInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 5,
  },
  ratingChip: {
    height: 24,
    marginRight: 5,
  },
  category: {
    fontSize: 11,
    color: '#666',
  },
  price: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#6200ee',
    marginBottom: 2,
  },
  stock: {
    fontSize: 11,
    color: '#666',
  },
  addButton: {
    flex: 1,
    marginHorizontal: 5,
  },
  emptyContainer: {
    padding: 20,
    alignItems: 'center',
  },
  emptyText: {
    fontSize: 16,
    color: '#666',
  },
});

export default HomeScreen;

