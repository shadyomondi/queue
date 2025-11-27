import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  RefreshControl,
  ActivityIndicator,
  Alert,
} from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { parentService } from '../../services/api';

export default function ParentChildrenScreen() {
  const [children, setChildren] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const loadChildren = async () => {
    try {
      const response = await parentService.getMyChildren();
      setChildren(response.data.children);
    } catch (error: any) {
      Alert.alert('Error', error?.message ?? 'Failed to load children');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    loadChildren();
  }, []);

  const handleRefresh = () => {
    setRefreshing(true);
    loadChildren();
  };

  const renderChildCard = ({ item }: any) => {
    return (
      <View style={styles.card}>
        <View style={styles.cardHeader}>
          <MaterialIcons name="person" size={40} color="#2196F3" />
          <View style={styles.childInfo}>
            <Text style={styles.childName}>{item.name}</Text>
            <Text style={styles.childEmail}>{item.email}</Text>
          </View>
        </View>

        <View style={styles.detailsContainer}>
          {item.studentId && (
            <View style={styles.detailRow}>
              <MaterialIcons name="badge" size={16} color="#666" />
              <Text style={styles.detailText}>ID: {item.studentId}</Text>
            </View>
          )}
          {item.grade && (
            <View style={styles.detailRow}>
              <MaterialIcons name="school" size={16} color="#666" />
              <Text style={styles.detailText}>Grade: {item.grade}</Text>
            </View>
          )}
          {item.phone && (
            <View style={styles.detailRow}>
              <MaterialIcons name="phone" size={16} color="#666" />
              <Text style={styles.detailText}>{item.phone}</Text>
            </View>
          )}
        </View>
      </View>
    );
  };

  if (loading) {
    return (
      <View style={styles.centerContainer}>
        <ActivityIndicator size="large" color="#2196F3" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={children}
        renderItem={renderChildCard}
        keyExtractor={(item) => item._id}
        contentContainerStyle={styles.listContent}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={handleRefresh} />
        }
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <MaterialIcons name="family-restroom" size={64} color="#ccc" />
            <Text style={styles.emptyText}>No children registered</Text>
            <Text style={styles.emptySubtext}>
              Children will appear here once they register with your account
            </Text>
          </View>
        }
      />
    </View>
  );
}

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
  listContent: {
    padding: 16,
    paddingBottom: 32,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  childInfo: {
    marginLeft: 16,
    flex: 1,
  },
  childName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 4,
  },
  childEmail: {
    fontSize: 14,
    color: '#666',
  },
  detailsContainer: {
    gap: 8,
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  detailText: {
    fontSize: 14,
    color: '#666',
  },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 64,
    paddingHorizontal: 32,
  },
  emptyText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#999',
    marginTop: 16,
  },
  emptySubtext: {
    fontSize: 14,
    color: '#ccc',
    marginTop: 8,
    textAlign: 'center',
  },
});
