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
import { ticketService } from '../../services/api';

export default function MyTicketsScreen() {
  const [tickets, setTickets] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const loadTickets = async () => {
    try {
      const response = await ticketService.getMyTickets();
      setTickets(response.data.tickets);
    } catch (error: any) {
      Alert.alert('Error', error?.message ?? 'Failed to load tickets');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    loadTickets();
  }, []);

  const handleRefresh = () => {
    setRefreshing(true);
    loadTickets();
  };

  const handleCancelTicket = (ticketId: string) => {
    Alert.alert(
      'Cancel Ticket',
      'Are you sure you want to cancel this ticket?',
      [
        { text: 'No', style: 'cancel' },
        {
          text: 'Yes',
          style: 'destructive',
          onPress: async () => {
            try {
              await ticketService.cancelTicket(ticketId);
              Alert.alert('Success', 'Ticket cancelled');
              loadTickets();
            } catch (error: any) {
              Alert.alert('Error', error?.message ?? 'Failed to cancel ticket');
            }
          },
        },
      ]
    );
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'waiting':
        return '#FF9800';
      case 'called':
        return '#2196F3';
      case 'in-progress':
        return '#4CAF50';
      case 'in-service':
        return '#4CAF50';
      case 'completed':
        return '#9E9E9E';
      case 'cancelled':
        return '#F44336';
      default:
        return '#9E9E9E';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'waiting':
        return 'schedule';
      case 'called':
        return 'notifications-active';
      case 'in-progress':
        return 'person-outline';
      case 'in-service':
        return 'person-outline';
      case 'completed':
        return 'check-circle';
      case 'cancelled':
        return 'cancel';
      default:
        return 'help';
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleString();
  };

  const renderTicketCard = ({ item }: any) => {
    const statusColor = getStatusColor(item.status);
    const statusIcon = getStatusIcon(item.status);
    const canCancel = item.status === 'waiting' || item.status === 'called' || item.status === 'in-progress';

    return (
      <View style={styles.card}>
        <View style={styles.cardHeader}>
          <View style={styles.ticketInfo}>
            <Text style={styles.ticketNumber}>#{item.ticketNumber}</Text>
            <View style={[styles.statusBadge, { backgroundColor: statusColor }]}>
              <MaterialIcons name={statusIcon as any} size={16} color="#fff" />
              <Text style={styles.statusText}>{item.status}</Text>
            </View>
          </View>
          <Text style={styles.queueName}>{item.queue?.name || 'Queue'}</Text>
        </View>

        <View style={styles.detailsContainer}>
          <View style={styles.detailRow}>
            <MaterialIcons name="access-time" size={16} color="#666" />
            <Text style={styles.detailText}>Joined: {formatDate(item.joinedAt)}</Text>
          </View>

          {item.queue?.location && (
            <View style={styles.detailRow}>
              <MaterialIcons name="place" size={16} color="#666" />
              <Text style={styles.detailText}>{item.queue.location}</Text>
            </View>
          )}

          {item.position !== undefined && item.status === 'waiting' && (
            <View style={styles.detailRow}>
              <MaterialIcons name="people" size={16} color="#666" />
              <Text style={styles.detailText}>Position: {item.position}</Text>
            </View>
          )}

          {item.estimatedWaitTime && (
            <View style={styles.detailRow}>
              <MaterialIcons name="timer" size={16} color="#666" />
              <Text style={styles.detailText}>
                Est. wait: {item.estimatedWaitTime} min
              </Text>
            </View>
          )}

          {item.notes && (
            <View style={styles.notesContainer}>
              <Text style={styles.notesLabel}>Notes:</Text>
              <Text style={styles.notesText}>{item.notes}</Text>
            </View>
          )}
        </View>

        {canCancel && (
          <TouchableOpacity
            style={styles.cancelButton}
            onPress={() => handleCancelTicket(item._id)}
          >
            <MaterialIcons name="cancel" size={20} color="#F44336" />
            <Text style={styles.cancelButtonText}>Cancel Ticket</Text>
          </TouchableOpacity>
        )}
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
        data={tickets}
        renderItem={renderTicketCard}
        keyExtractor={(item) => item._id}
        contentContainerStyle={styles.listContent}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={handleRefresh} />
        }
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <MaterialIcons name="confirmation-number" size={64} color="#ccc" />
            <Text style={styles.emptyText}>No tickets yet</Text>
            <Text style={styles.emptySubtext}>Join a queue to get started</Text>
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
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  ticketInfo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  ticketNumber: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
  },
  statusText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '600',
    textTransform: 'capitalize',
  },
  queueName: {
    fontSize: 16,
    fontWeight: '600',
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
  notesContainer: {
    marginTop: 8,
    padding: 12,
    backgroundColor: '#f9f9f9',
    borderRadius: 8,
  },
  notesLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: '#666',
    marginBottom: 4,
  },
  notesText: {
    fontSize: 14,
    color: '#333',
  },
  cancelButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    marginTop: 12,
    padding: 12,
    borderWidth: 1,
    borderColor: '#F44336',
    borderRadius: 8,
  },
  cancelButtonText: {
    color: '#F44336',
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
