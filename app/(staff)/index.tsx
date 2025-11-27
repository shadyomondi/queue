import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  RefreshControl,
  Alert,
} from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import * as queueService from '../../services/api/queues';
import * as ticketService from '../../services/api/tickets';

export default function StaffQueuesScreen() {
  const [queues, setQueues] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    loadQueues();
  }, []);

  const loadQueues = async () => {
    try {
      setLoading(true);
      const response = await queueService.getMyQueues();
      setQueues(response.data.queues);
    } catch (error: any) {
      Alert.alert('Error', error?.message ?? 'Failed to load queues');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  const handleCallNext = async (queueId: string) => {
    try {
      const response = await ticketService.callNextTicket(queueId);
      Alert.alert('Success', response.message || 'Next student called');
      loadQueues();
    } catch (error: any) {
      Alert.alert('Error', error?.message ?? 'No students waiting');
    }
  };

  const handleToggleStatus = async (queueId: string, currentStatus: boolean) => {
    try {
      const newStatus = !currentStatus;
      await queueService.updateQueue(queueId, { isActive: newStatus });
      Alert.alert('Success', `Queue ${newStatus ? 'resumed' : 'paused'}`);
      loadQueues();
    } catch (error: any) {
      Alert.alert('Error', error?.message ?? 'Failed to update queue');
    }
  };

  const renderQueue = ({ item }: any) => {
    const isActive = item.isActive !== false;
    const waitingCount = item.stats?.waiting || item.waitingTickets || 0;
    
    return (
    <View style={styles.queueCard}>
      <View style={styles.queueHeader}>
        <Text style={styles.queueName}>{item.name}</Text>
        <View style={[
          styles.statusBadge,
          { backgroundColor: isActive ? '#4CAF50' : '#FF9800' }
        ]}>
          <Text style={styles.statusText}>{isActive ? 'Active' : 'Paused'}</Text>
        </View>
      </View>
      
      <Text style={styles.queueLocation}>
        <MaterialIcons name="location-on" size={16} /> {item.location}
      </Text>
      
      <View style={styles.statsRow}>
        <View style={styles.stat}>
          <Text style={styles.statValue}>{waitingCount}</Text>
          <Text style={styles.statLabel}>Waiting</Text>
        </View>
        <View style={styles.stat}>
          <Text style={styles.statValue}>{item.currentTicket || 0}</Text>
          <Text style={styles.statLabel}>Current Ticket</Text>
        </View>
        <View style={styles.stat}>
          <Text style={styles.statValue}>{item.settings?.maxQueueLength || 50}</Text>
          <Text style={styles.statLabel}>Capacity</Text>
        </View>
      </View>

      <View style={styles.actions}>
        <TouchableOpacity
          style={[styles.button, styles.callButton]}
          onPress={() => handleCallNext(item._id)}
          disabled={!isActive}
        >
          <MaterialIcons name="person-add" size={20} color="#fff" />
          <Text style={styles.buttonText}>Call Next</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.button, styles.toggleButton]}
          onPress={() => handleToggleStatus(item._id, isActive)}
        >
          <MaterialIcons 
            name={isActive ? 'pause' : 'play-arrow'} 
            size={20} 
            color="#fff" 
          />
          <Text style={styles.buttonText}>
            {isActive ? 'Pause' : 'Resume'}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );}

  return (
    <View style={styles.container}>
      <FlatList
        data={queues}
        renderItem={renderQueue}
        keyExtractor={(item) => item._id}
        contentContainerStyle={styles.listContent}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={loadQueues} />
        }
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <MaterialIcons name="queue" size={64} color="#ccc" />
            <Text style={styles.emptyText}>No queues assigned</Text>
            <Text style={styles.emptySubtext}>Contact your administrator to get assigned to queues</Text>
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
  listContent: {
    padding: 16,
  },
  queueCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  queueHeader: {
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
  statusText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '600',
    textTransform: 'uppercase',
  },
  queueLocation: {
    fontSize: 14,
    color: '#666',
    marginBottom: 12,
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingVertical: 12,
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: '#eee',
    marginBottom: 12,
  },
  stat: {
    alignItems: 'center',
  },
  statValue: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#007AFF',
  },
  statLabel: {
    fontSize: 12,
    color: '#666',
    marginTop: 4,
  },
  actions: {
    flexDirection: 'row',
    gap: 8,
  },
  button: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 12,
    borderRadius: 8,
    gap: 4,
  },
  callButton: {
    backgroundColor: '#4CAF50',
  },
  toggleButton: {
    backgroundColor: '#FF9800',
  },
  buttonText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 14,
  },
  emptyContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 60,
  },
  emptyText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#666',
    marginTop: 16,
  },
  emptySubtext: {
    fontSize: 14,
    color: '#999',
    marginTop: 8,
    textAlign: 'center',
    paddingHorizontal: 32,
  },
});
