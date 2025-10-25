import React, { useState, useContext, useEffect } from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
  RefreshControl,
} from 'react-native';
import {
  Text,
  Button,
  Card,
  Avatar,
  List,
  Divider,
  Dialog,
  Portal,
  TextInput,
  Snackbar,
  ActivityIndicator,
} from 'react-native-paper';
import { AuthContext } from '../context/AuthContext';
import { orderAPI, profileAPI } from '../services/api';

const ProfileScreen = ({ navigation }) => {
  const { user, logout, updateUser } = useContext(AuthContext);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [editDialogVisible, setEditDialogVisible] = useState(false);
  const [name, setName] = useState(user?.name || '');
  const [address, setAddress] = useState(user?.address || '');
  const [phone, setPhone] = useState(user?.phone || '');
  const [snackbarVisible, setSnackbarVisible] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState('');

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      setLoading(true);
      const response = await orderAPI.getAll();
      setOrders(response.data);
    } catch (error) {
      console.error('Error fetching orders:', error);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  const handleUpdateProfile = async () => {
    try {
      const response = await profileAPI.update({ name, address, phone });
      updateUser(response.data.user);
      setEditDialogVisible(false);
      setSnackbarMessage('Profile updated successfully');
      setSnackbarVisible(true);
    } catch (error) {
      console.error('Error updating profile:', error);
      setSnackbarMessage('Failed to update profile');
      setSnackbarVisible(true);
    }
  };

  const handleLogout = () => {
    logout();
  };

  const getInitials = () => {
    if (!user?.name) return 'U';
    return user.name
      .split(' ')
      .map((n) => n[0])
      .join('')
      .toUpperCase()
      .substring(0, 2);
  };

  return (
    <View style={styles.container}>
      <ScrollView
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={fetchOrders} />
        }
      >
        <Card style={styles.profileCard}>
          <Card.Content style={styles.profileContent}>
            <Avatar.Text size={80} label={getInitials()} />
            <Text style={styles.userName}>{user?.name}</Text>
            <Text style={styles.userEmail}>{user?.email}</Text>
            <Button
              mode="outlined"
              onPress={() => {
                setName(user?.name || '');
                setAddress(user?.address || '');
                setPhone(user?.phone || '');
                setEditDialogVisible(true);
              }}
              style={styles.editButton}
            >
              Edit Profile
            </Button>
          </Card.Content>
        </Card>

        <Card style={styles.card}>
          <Card.Title title="Personal Information" />
          <Card.Content>
            <List.Item
              title="Phone"
              description={user?.phone || 'Not provided'}
              left={(props) => <List.Icon {...props} icon="phone" />}
            />
            <Divider />
            <List.Item
              title="Address"
              description={user?.address || 'Not provided'}
              left={(props) => <List.Icon {...props} icon="map-marker" />}
            />
          </Card.Content>
        </Card>

        <Card style={styles.card}>
          <Card.Title
            title="Order History"
            subtitle={`${orders.length} orders`}
          />
          <Card.Content>
            {loading ? (
              <ActivityIndicator />
            ) : orders.length === 0 ? (
              <Text style={styles.noOrders}>No orders yet</Text>
            ) : (
              orders.slice(0, 5).map((order) => (
                <React.Fragment key={order._id}>
                  <List.Item
                    title={`Order #${order._id.substring(0, 8)}`}
                    description={`$${order.total_amount.toFixed(2)} - ${
                      order.status
                    }`}
                    left={(props) => <List.Icon {...props} icon="package-variant" />}
                    right={(props) => <List.Icon {...props} icon="chevron-right" />}
                    onPress={() => {
                      // Navigate to order details if needed
                    }}
                  />
                  <Divider />
                </React.Fragment>
              ))
            )}
          </Card.Content>
        </Card>

        <Button
          mode="contained"
          onPress={handleLogout}
          style={styles.logoutButton}
          icon="logout"
          buttonColor="#f44336"
        >
          Logout
        </Button>
      </ScrollView>

      <Portal>
        <Dialog
          visible={editDialogVisible}
          onDismiss={() => setEditDialogVisible(false)}
        >
          <Dialog.Title>Edit Profile</Dialog.Title>
          <Dialog.Content>
            <TextInput
              label="Name"
              value={name}
              onChangeText={setName}
              mode="outlined"
              style={styles.dialogInput}
            />
            <TextInput
              label="Phone"
              value={phone}
              onChangeText={setPhone}
              mode="outlined"
              keyboardType="phone-pad"
              style={styles.dialogInput}
            />
            <TextInput
              label="Address"
              value={address}
              onChangeText={setAddress}
              mode="outlined"
              multiline
              numberOfLines={3}
              style={styles.dialogInput}
            />
          </Dialog.Content>
          <Dialog.Actions>
            <Button onPress={() => setEditDialogVisible(false)}>Cancel</Button>
            <Button onPress={handleUpdateProfile}>Save</Button>
          </Dialog.Actions>
        </Dialog>
      </Portal>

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
  profileCard: {
    margin: 10,
  },
  profileContent: {
    alignItems: 'center',
    paddingVertical: 20,
  },
  userName: {
    fontSize: 24,
    fontWeight: 'bold',
    marginTop: 16,
  },
  userEmail: {
    fontSize: 16,
    color: '#666',
    marginBottom: 16,
  },
  editButton: {
    marginTop: 8,
  },
  card: {
    margin: 10,
  },
  noOrders: {
    textAlign: 'center',
    color: '#666',
    paddingVertical: 20,
  },
  logoutButton: {
    margin: 16,
    paddingVertical: 8,
  },
  dialogInput: {
    marginBottom: 12,
  },
});

export default ProfileScreen;

