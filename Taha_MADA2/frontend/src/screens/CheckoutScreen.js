import React, { useState, useContext } from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import {
  Text,
  TextInput,
  Button,
  RadioButton,
  Card,
  Snackbar,
} from 'react-native-paper';
import { CartContext } from '../context/CartContext';
import { AuthContext } from '../context/AuthContext';
import { orderAPI } from '../services/api';

const CheckoutScreen = ({ navigation }) => {
  const { cartItems, getCartTotal, clearCart } = useContext(CartContext);
  const { user } = useContext(AuthContext);

  const [shippingAddress, setShippingAddress] = useState(user?.address || '');
  const [paymentMethod, setPaymentMethod] = useState('credit_card');
  const [loading, setLoading] = useState(false);
  const [snackbarVisible, setSnackbarVisible] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState('');

  const handlePlaceOrder = async () => {
    if (!shippingAddress.trim()) {
      setSnackbarMessage('Please enter shipping address');
      setSnackbarVisible(true);
      return;
    }

    setLoading(true);

    try {
      const orderItems = cartItems.map((item) => ({
        product_id: item.product_id._id,
        quantity: item.quantity,
        price: item.product_id.price,
        name: item.product_id.name,
        image_url: item.product_id.image_url,
      }));

      const orderData = {
        items: orderItems,
        total_amount: getCartTotal(),
        shipping_address: shippingAddress,
        payment_method: paymentMethod,
      };

      const response = await orderAPI.create(orderData);

      if (response.data) {
        await clearCart();
        navigation.replace('OrderConfirmation', { order: response.data.order });
      }
    } catch (error) {
      console.error('Order error:', error);
      setSnackbarMessage(
        error.response?.data?.message || 'Failed to place order'
      );
      setSnackbarVisible(true);
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <Card style={styles.card}>
          <Card.Title title="Order Summary" />
          <Card.Content>
            {cartItems.map((item) => (
              <View key={item._id} style={styles.orderItem}>
                <Text style={styles.itemName}>
                  {item.product_id.name} x {item.quantity}
                </Text>
                <Text style={styles.itemPrice}>
                  ${(item.product_id.price * item.quantity).toFixed(2)}
                </Text>
              </View>
            ))}
            <View style={styles.divider} />
            <View style={styles.totalRow}>
              <Text style={styles.totalLabel}>Total Amount:</Text>
              <Text style={styles.totalAmount}>
                ${getCartTotal().toFixed(2)}
              </Text>
            </View>
          </Card.Content>
        </Card>

        <Card style={styles.card}>
          <Card.Title title="Shipping Address" />
          <Card.Content>
            <TextInput
              label="Address"
              value={shippingAddress}
              onChangeText={setShippingAddress}
              mode="outlined"
              multiline
              numberOfLines={4}
              style={styles.input}
            />
          </Card.Content>
        </Card>

        <Card style={styles.card}>
          <Card.Title title="Payment Method" />
          <Card.Content>
            <RadioButton.Group
              onValueChange={(value) => setPaymentMethod(value)}
              value={paymentMethod}
            >
              <View style={styles.radioItem}>
                <RadioButton value="credit_card" />
                <Text style={styles.radioLabel}>Credit Card</Text>
              </View>
              <View style={styles.radioItem}>
                <RadioButton value="debit_card" />
                <Text style={styles.radioLabel}>Debit Card</Text>
              </View>
              <View style={styles.radioItem}>
                <RadioButton value="cash_on_delivery" />
                <Text style={styles.radioLabel}>Cash on Delivery</Text>
              </View>
              <View style={styles.radioItem}>
                <RadioButton value="paypal" />
                <Text style={styles.radioLabel}>PayPal</Text>
              </View>
            </RadioButton.Group>
          </Card.Content>
        </Card>

        <Button
          mode="contained"
          onPress={handlePlaceOrder}
          loading={loading}
          disabled={loading}
          style={styles.placeOrderButton}
          icon="check-circle"
        >
          Place Order
        </Button>
      </ScrollView>

      <Snackbar
        visible={snackbarVisible}
        onDismiss={() => setSnackbarVisible(false)}
        duration={3000}
      >
        {snackbarMessage}
      </Snackbar>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  scrollContent: {
    padding: 10,
  },
  card: {
    marginBottom: 16,
  },
  orderItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 8,
  },
  itemName: {
    flex: 1,
    fontSize: 14,
  },
  itemPrice: {
    fontSize: 14,
    fontWeight: 'bold',
  },
  divider: {
    height: 1,
    backgroundColor: '#e0e0e0',
    marginVertical: 10,
  },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingTop: 10,
  },
  totalLabel: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  totalAmount: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#6200ee',
  },
  input: {
    backgroundColor: 'white',
  },
  radioItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
  },
  radioLabel: {
    fontSize: 16,
    marginLeft: 8,
  },
  placeOrderButton: {
    marginVertical: 16,
    paddingVertical: 8,
  },
});

export default CheckoutScreen;

