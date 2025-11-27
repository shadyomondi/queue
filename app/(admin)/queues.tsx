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
import { queueService } from '../../services/api';

export default function AdminQueuesScreen() {
  const [queues, setQueues] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const loadQueues = async () => {
    try {
      const response = await queueService.getAllQueues();
      setQueues(response.data.queues);
    } catch (error: any) {
      Alert.alert('Error', error?.message ?? 'Failed to load queues');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    loadQueues();
  }, []);

  const handleRefresh = () => {
    setRefreshing(true);
    loadQueues();
  };

  const renderQueueCard = ({ item }: any) => {
    const isActive = item.status === 'active';
    const waitingCount = item.currentWaiting || 0;

    return (
      <View style={styles.card}>
        <View style={styles.cardHeader}>
          <View style={styles.titleRow}>
            <Text style={styles.queueName}>{item.name}</Text>
            <View style={[styles.statusBadge, isActive ? styles.activeBadge : styles.inactiveBadge]}>
              <Text style={styles.statusText}>{item.status || 'active'}</Text>
            </View>
          </View>
          {item.description && (
            <Text style={styles.description}>{item.description}</Text>
          )}
        </View>

        <View style={styles.infoSection}>
          <View style={styles.infoRow}>
            <MaterialIcons name="person" size={16} color="#666" />
            <Text style={styles.infoText}>Teacher: {item.teacher?.name || item.admin?.name || 'N/A'}</Text>
          </View>

          {item.location && (
            <View style={styles.infoRow}>
              <MaterialIcons name="place" size={16} color="#666" />
              <Text style={styles.infoText}>{item.location}</Text>
            </View>
          )}

          {item.teacher?.department && (
            <View style={styles.infoRow}>
              <MaterialIcons name="business" size={16} color="#666" />
              <Text style={styles.infoText}>{item.teacher.department}</Text>
            </View>
          )}
        </View>

        <View style={styles.statsRow}>
          <View style={styles.statItem}>
            <MaterialIcons name="people" size={20} color="#2196F3" />
            <Text style={styles.statNumber}>{waitingCount}</Text>
            <Text style={styles.statLabel}>Waiting</Text>
          </View>
          <View style={styles.statItem}>
            <MaterialIcons name="done-all" size={20} color="#4CAF50" />
            <Text style={styles.statNumber}>{item.totalServed || 0}</Text>
            <Text style={styles.statLabel}>Served</Text>
          </View>
          <View style={styles.statItem}>
            <MaterialIcons name="timer" size={20} color="#FF9800" />
            <Text style={styles.statNumber}>{item.averageWaitTime || 0}</Text>
            <Text style={styles.statLabel}>Avg Wait (min)</Text>
          </View>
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
      <View style={styles.summary}>
        <Text style={styles.summaryText}>Total Queues: {queues.length}</Text>
        <Text style={styles.summaryText}>
          Active: {queues.filter(q => q.status === 'active' || q.isActive).length}
        </Text>
      </View>

      <FlatList
        data={queues}
        renderItem={renderQueueCard}
        keyExtractor={(item) => item._id}
        contentContainerStyle={styles.listContent}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={handleRefresh} />
        }
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <MaterialIcons name="list" size={64} color="#ccc" />
            <Text style={styles.emptyText}>No queues in the system</Text>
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
  summary: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    backgroundColor: '#fff',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  summaryText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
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
    marginBottom: 12,
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  titleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  queueName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    flex: 1,
  },
  statusBadge: {
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
  },
  activeBadge: {
    backgroundColor: '#4CAF50',
  },
  inactiveBadge: {
    backgroundColor: '#757575',
  },
  statusText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '600',
    textTransform: 'capitalize',
  },
  description: {
    fontSize: 14,
    color: '#666',
  },
  infoSection: {
    marginBottom: 12,
    gap: 6,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  infoText: {
    fontSize: 14,
    color: '#666',
    textTransform: 'capitalize',
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#eee',
  },
  statItem: {
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginTop: 4,
  },
  statLabel: {
    fontSize: 10,
    color: '#666',
    marginTop: 2,
  },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 64,
  },
  emptyText: {
    fontSize: 16,
    color: '#999',
    marginTop: 16,
  },
});
