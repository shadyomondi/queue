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
import { useRouter } from 'expo-router';
import { queueService, ticketService } from '../../services/api';

export default function TeacherQueuesScreen() {
  const [queues, setQueues] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const router = useRouter();

  const loadQueues = async () => {
    try {
      const response = await queueService.getMyQueues();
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

  const handleToggleStatus = async (queueId: string, currentStatus: boolean) => {
    const newStatus = !currentStatus;
    try {
      await queueService.updateQueue(queueId, { isActive: newStatus });
      Alert.alert('Success', `Queue ${newStatus ? 'activated' : 'paused'}`);
      loadQueues();
    } catch (error: any) {
      Alert.alert('Error', error?.message ?? 'Failed to update queue');
    }
  };

  const handleCallNext = async (queueId: string) => {
    try {
      const response = await ticketService.callNextTicket(queueId);
      Alert.alert(
        'Student Called',
        `Called: ${response.data.ticket.user?.name || 'Student'}\nTicket: #${response.data.ticket.ticketNumber}`,
        [{ text: 'OK' }]
      );
      loadQueues();
    } catch (error: any) {
      Alert.alert('Error', error?.message ?? 'No students waiting');
    }
  };

  const handleDeleteQueue = (queueId: string) => {
    Alert.alert(
      'Delete Queue',
      'Are you sure you want to delete this queue? This cannot be undone.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: async () => {
            try {
              await queueService.deleteQueue(queueId);
              Alert.alert('Success', 'Queue deleted');
              loadQueues();
            } catch (error: any) {
              Alert.alert('Error', error?.message ?? 'Failed to delete queue');
            }
          },
        },
      ]
    );
  };

  const renderQueueCard = ({ item }: any) => {
    const isActive = item.isActive !== false;
    const waitingCount = item.stats?.waiting || item.waitingTickets || 0;

    return (
      <View style={styles.card}>
        <View style={styles.cardHeader}>
          <View style={styles.titleRow}>
            <Text style={styles.queueName}>{item.name}</Text>
            <View style={[styles.statusBadge, isActive ? styles.activeBadge : styles.pausedBadge]}>
              <Text style={styles.statusText}>{isActive ? 'Active' : 'Paused'}</Text>
            </View>
          </View>
          {item.description && (
            <Text style={styles.description}>{item.description}</Text>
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
        </View>

        <View style={styles.actions}>
          <TouchableOpacity
            style={[styles.actionButton, styles.callButton]}
            onPress={() => handleCallNext(item._id)}
            disabled={!isActive || waitingCount === 0}
          >
            <MaterialIcons name="notifications-active" size={20} color="#fff" />
            <Text style={styles.actionButtonText}>Call Next</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.actionButton, isActive ? styles.pauseButton : styles.resumeButton]}
            onPress={() => handleToggleStatus(item._id, item.status)}
          >
            <MaterialIcons 
              name={isActive ? 'pause' : 'play-arrow'} 
              size={20} 
              color="#fff" 
            />
            <Text style={styles.actionButtonText}>
              {isActive ? 'Pause' : 'Resume'}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.actionButton, styles.deleteButton]}
            onPress={() => handleDeleteQueue(item._id)}
          >
            <MaterialIcons name="delete" size={20} color="#fff" />
          </TouchableOpacity>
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
            <Text style={styles.emptyText}>No queues yet</Text>
            <Text style={styles.emptySubtext}>Create your first queue to get started</Text>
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
    marginBottom: 16,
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
  pausedBadge: {
    backgroundColor: '#FF9800',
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
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 16,
  },
  statItem: {
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginTop: 4,
  },
  statLabel: {
    fontSize: 12,
    color: '#666',
    marginTop: 2,
  },
  actions: {
    flexDirection: 'row',
    gap: 8,
  },
  actionButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
    padding: 12,
    borderRadius: 8,
  },
  callButton: {
    backgroundColor: '#2196F3',
  },
  pauseButton: {
    backgroundColor: '#FF9800',
  },
  resumeButton: {
    backgroundColor: '#4CAF50',
  },
  deleteButton: {
    backgroundColor: '#F44336',
    flex: 0,
    paddingHorizontal: 12,
  },
  actionButtonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
  },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 64,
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
  },
});
