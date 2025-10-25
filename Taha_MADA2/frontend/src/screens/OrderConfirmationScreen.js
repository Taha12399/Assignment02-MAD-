import React from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { Text, Button, Card } from 'react-native-paper';
import { Ionicons } from '@expo/vector-icons';
import * as Animatable from 'react-native-animatable';

const OrderConfirmationScreen = ({ route, navigation }) => {
  const { order } = route.params;

  const getEstimatedDelivery = () => {
    const date = new Date();
    date.setDate(date.getDate() + 5); // Add 5 days
    return date.toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Animatable.View animation="bounceIn" style={styles.iconContainer}>
        <Ionicons name="checkmark-circle" size={100} color="#4CAF50" />
      </Animatable.View>

      <Animatable.View animation="fadeInUp" delay={300}>
        <Text style={styles.title}>Order Confirmed!</Text>
        <Text style={styles.subtitle}>
          Thank you for your purchase
        </Text>

        <Card style={styles.card}>
          <Card.Title title="Order Details" />
          <Card.Content>
            <View style={styles.detailRow}>
              <Text style={styles.label}>Order ID:</Text>
              <Text style={styles.value}>{order._id}</Text>
            </View>
            <View style={styles.detailRow}>
              <Text style={styles.label}>Status:</Text>
              <Text style={[styles.value, styles.status]}>
                {order.status.toUpperCase()}
              </Text>
            </View>
            <View style={styles.detailRow}>
              <Text style={styles.label}>Total Amount:</Text>
              <Text style={[styles.value, styles.amount]}>
                ${order.total_amount.toFixed(2)}
              </Text>
            </View>
            <View style={styles.detailRow}>
              <Text style={styles.label}>Payment Method:</Text>
              <Text style={styles.value}>
                {order.payment_method.replace('_', ' ').toUpperCase()}
              </Text>
            </View>
            <View style={styles.detailRow}>
              <Text style={styles.label}>Estimated Delivery:</Text>
              <Text style={styles.value}>{getEstimatedDelivery()}</Text>
            </View>
          </Card.Content>
        </Card>

        <Card style={styles.card}>
          <Card.Title title="Shipping Address" />
          <Card.Content>
            <Text style={styles.address}>{order.shipping_address}</Text>
          </Card.Content>
        </Card>

        <Card style={styles.card}>
          <Card.Title title="Order Items" />
          <Card.Content>
            {order.items.map((item, index) => (
              <View key={index} style={styles.orderItem}>
                <Text style={styles.itemName}>
                  {item.name} x {item.quantity}
                </Text>
                <Text style={styles.itemPrice}>
                  ${(item.price * item.quantity).toFixed(2)}
                </Text>
              </View>
            ))}
          </Card.Content>
        </Card>

        <View style={styles.buttonContainer}>
          <Button
            mode="contained"
            onPress={() => navigation.navigate('Home', { screen: 'HomeMain' })}
            style={styles.button}
            icon="home"
          >
            Continue Shopping
          </Button>
          <Button
            mode="outlined"
            onPress={() =>
              navigation.navigate('Profile', { screen: 'ProfileMain' })
            }
            style={styles.button}
          >
            View Orders
          </Button>
        </View>
      </Animatable.View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  content: {
    padding: 20,
    alignItems: 'center',
  },
  iconContainer: {
    marginVertical: 30,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    color: '#333',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    textAlign: 'center',
    color: '#666',
    marginBottom: 30,
  },
  card: {
    width: '100%',
    marginBottom: 16,
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 8,
  },
  label: {
    fontSize: 14,
    color: '#666',
  },
  value: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#333',
  },
  status: {
    color: '#4CAF50',
  },
  amount: {
    color: '#6200ee',
    fontSize: 16,
  },
  address: {
    fontSize: 14,
    lineHeight: 20,
    color: '#333',
  },
  orderItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  itemName: {
    flex: 1,
    fontSize: 14,
  },
  itemPrice: {
    fontSize: 14,
    fontWeight: 'bold',
  },
  buttonContainer: {
    width: '100%',
    marginTop: 20,
  },
  button: {
    marginBottom: 12,
  },
});

export default OrderConfirmationScreen;

