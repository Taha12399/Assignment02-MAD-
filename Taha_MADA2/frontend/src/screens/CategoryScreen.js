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
  Card,
  Button,
  ActivityIndicator,
  Snackbar,
  Chip,
  SegmentedButtons,
} from 'react-native-paper';
import { productAPI } from '../services/api';
import { CartContext } from '../context/CartContext';

const CategoryScreen = ({ navigation }) => {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [priceFilter, setPriceFilter] = useState('all');
  const [ratingFilter, setRatingFilter] = useState(0);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [snackbarVisible, setSnackbarVisible] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState('');

  const { addToCart } = useContext(CartContext);

  useEffect(() => {
    fetchData();
  }, []);

  useEffect(() => {
    applyFilters();
  }, [selectedCategory, priceFilter, ratingFilter, products]);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [productsRes, categoriesRes] = await Promise.all([
        productAPI.getAll(),
        productAPI.getCategories(),
      ]);
      setProducts(productsRes.data);
      setCategories(['all', ...categoriesRes.data]);
    } catch (error) {
      console.error('Error fetching data:', error);
      setSnackbarMessage('Failed to load data');
      setSnackbarVisible(true);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  const applyFilters = () => {
    let filtered = [...products];

    // Filter by category
    if (selectedCategory !== 'all') {
      filtered = filtered.filter(
        (product) => product.category === selectedCategory
      );
    }

    // Filter by price
    if (priceFilter === 'low') {
      filtered = filtered.filter((product) => product.price < 100);
    } else if (priceFilter === 'medium') {
      filtered = filtered.filter(
        (product) => product.price >= 100 && product.price <= 500
      );
    } else if (priceFilter === 'high') {
      filtered = filtered.filter((product) => product.price > 500);
    }

    // Filter by rating
    if (ratingFilter > 0) {
      filtered = filtered.filter((product) => product.rating >= ratingFilter);
    }

    // Sort by price
    filtered.sort((a, b) => a.price - b.price);

    setFilteredProducts(filtered);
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
        onPress={() =>
          navigation.navigate('ProductDetails', { productId: item._id })
        }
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
      <View style={styles.filtersContainer}>
        {/* Category Filter */}
        <Text style={styles.filterTitle}>Categories</Text>
        <View style={styles.categoryChips}>
          {categories.map((category) => (
            <Chip
              key={category}
              selected={selectedCategory === category}
              onPress={() => setSelectedCategory(category)}
              style={styles.categoryChip}
            >
              {category.charAt(0).toUpperCase() + category.slice(1)}
            </Chip>
          ))}
        </View>

        {/* Price Filter */}
        <Text style={styles.filterTitle}>Price Range</Text>
        <SegmentedButtons
          value={priceFilter}
          onValueChange={setPriceFilter}
          buttons={[
            { value: 'all', label: 'All' },
            { value: 'low', label: '< $100' },
            { value: 'medium', label: '$100-500' },
            { value: 'high', label: '> $500' },
          ]}
          style={styles.segmentedButtons}
        />

        {/* Rating Filter */}
        <Text style={styles.filterTitle}>Minimum Rating</Text>
        <View style={styles.ratingChips}>
          {[0, 3, 4, 4.5].map((rating) => (
            <Chip
              key={rating}
              selected={ratingFilter === rating}
              onPress={() => setRatingFilter(rating)}
              icon="star"
              style={styles.ratingFilterChip}
            >
              {rating === 0 ? 'All' : `${rating}+`}
            </Chip>
          ))}
        </View>
      </View>

      <Text style={styles.resultCount}>
        {filteredProducts.length} products found
      </Text>

      <FlatList
        data={filteredProducts}
        renderItem={renderProduct}
        keyExtractor={(item) => item._id}
        numColumns={2}
        contentContainerStyle={styles.productList}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={fetchData} />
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
  filtersContainer: {
    backgroundColor: '#fff',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  filterTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    marginTop: 8,
    marginBottom: 8,
    color: '#333',
  },
  categoryChips: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 8,
  },
  categoryChip: {
    marginRight: 8,
    marginBottom: 8,
  },
  segmentedButtons: {
    marginBottom: 8,
  },
  ratingChips: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  ratingFilterChip: {
    marginRight: 8,
    marginBottom: 8,
  },
  resultCount: {
    padding: 12,
    fontSize: 14,
    color: '#666',
    backgroundColor: '#fff',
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

export default CategoryScreen;

