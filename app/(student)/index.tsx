import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  RefreshControl,
  ActivityIndicator,
  Alert,
} from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { queueService, ticketService } from '../../services/api';

export default function StudentQueuesScreen() {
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

  const handleJoinQueue = async (queueId: string) => {
    try {
      Alert.alert(
        'Join Queue',
        'Are you sure you want to join this queue?',
        [
          { text: 'Cancel', style: 'cancel' },
          {
            text: 'Join',
            onPress: async () => {
              try {
                await ticketService.joinQueue({ queue: queueId });
                Alert.alert('Success', 'You have joined the queue!');
                loadQueues();
              } catch (error: any) {
                Alert.alert('Error', error.message || 'Failed to join queue');
              }
            },
          },
        ]
      );
    } catch (error: any) {
      Alert.alert('Error', error.message);
    }
  };

  const renderQueueCard = ({ item }: any) => {
    const isActive = item.isActive !== false;
    const waitingCount = item.waitingTickets || item.currentWaiting || 0;

    return (
      <View style={styles.card}>
        <View style={styles.cardHeader}>
          <View style={styles.titleRow}>
            <Text style={styles.queueName}>{item.name}</Text>
            <View style={[styles.statusBadge, isActive ? styles.activeBadge : styles.inactiveBadge]}>
              <Text style={styles.statusText}>{isActive ? 'Active' : 'Inactive'}</Text>
            </View>
          </View>
          {item.description && (
            <Text style={styles.description}>{item.description}</Text>
          )}
        </View>

        <View style={styles.infoRow}>
          <View style={styles.infoItem}>
            <MaterialIcons name="person" size={16} color="#666" />
            <Text style={styles.infoText}>{item.admin?.name || item.teacher?.name || 'No manager'}</Text>
          </View>
          <View style={styles.infoItem}>
            <MaterialIcons name="people" size={16} color="#666" />
            <Text style={styles.infoText}>{waitingCount} waiting</Text>
          </View>
        </View>

        {item.location && (
          <View style={styles.locationRow}>
            <MaterialIcons name="place" size={16} color="#666" />
            <Text style={styles.locationText}>{item.location}</Text>
          </View>
        )}

        <TouchableOpacity
          style={[styles.joinButton, !isActive && styles.joinButtonDisabled]}
          onPress={() => handleJoinQueue(item._id)}
          disabled={!isActive}
        >
          <Text style={styles.joinButtonText}>
            {isActive ? 'Join Queue' : 'Queue Inactive'}
          </Text>
        </TouchableOpacity>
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
            <Text style={styles.emptyText}>No queues available</Text>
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
    marginBottom: 12,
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
  infoRow: {
    flexDirection: 'row',
    gap: 16,
    marginBottom: 8,
  },
  infoItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  infoText: {
    fontSize: 14,
    color: '#666',
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginBottom: 12,
  },
  locationText: {
    fontSize: 14,
    color: '#666',
  },
  joinButton: {
    backgroundColor: '#2196F3',
    borderRadius: 8,
    padding: 12,
    alignItems: 'center',
  },
  joinButtonDisabled: {
    backgroundColor: '#ccc',
  },
  joinButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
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
