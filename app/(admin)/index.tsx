import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  RefreshControl,
  ActivityIndicator,
  Alert,
} from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { adminService } from '../../services/api';

export default function AdminDashboardScreen() {
  const [stats, setStats] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const loadStats = async () => {
    try {
      const response = await adminService.getDashboardStats();
      // Map backend response to expected format
      const { overview, userDistribution, ticketDistribution } = response.data;
      setStats({
        totalUsers: overview?.totalUsers || 0,
        activeQueues: overview?.totalQueues || 0,
        activeTickets: overview?.activeTickets || 0,
        completedToday: ticketDistribution?.completed || 0,
        usersByRole: {
          student: userDistribution?.student || 0,
          teacher: userDistribution?.teacher || 0,
          parent: userDistribution?.parent || 0,
          staff: userDistribution?.staff || 0,
          admin: userDistribution?.admin || 0,
        },
        queuesByDepartment: {},
      });
    } catch (error: any) {
      Alert.alert('Error', error?.message ?? 'Failed to load dashboard stats');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    loadStats();
  }, []);

  const handleRefresh = () => {
    setRefreshing(true);
    loadStats();
  };

  if (loading) {
    return (
      <View style={styles.centerContainer}>
        <ActivityIndicator size="large" color="#2196F3" />
      </View>
    );
  }

  return (
    <ScrollView
      style={styles.container}
      refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={handleRefresh} />
      }
    >
      <View style={styles.content}>
        <Text style={styles.sectionTitle}>System Overview</Text>

        <View style={styles.statsGrid}>
          <View style={[styles.statCard, styles.primaryCard]}>
            <MaterialIcons name="people" size={32} color="#2196F3" />
            <Text style={styles.statNumber}>{stats?.totalUsers || 0}</Text>
            <Text style={styles.statLabel}>Total Users</Text>
          </View>

          <View style={[styles.statCard, styles.successCard]}>
            <MaterialIcons name="list" size={32} color="#4CAF50" />
            <Text style={styles.statNumber}>{stats?.activeQueues || 0}</Text>
            <Text style={styles.statLabel}>Active Queues</Text>
          </View>

          <View style={[styles.statCard, styles.warningCard]}>
            <MaterialIcons name="confirmation-number" size={32} color="#FF9800" />
            <Text style={styles.statNumber}>{stats?.activeTickets || 0}</Text>
            <Text style={styles.statLabel}>Active Tickets</Text>
          </View>

          <View style={[styles.statCard, styles.infoCard]}>
            <MaterialIcons name="check-circle" size={32} color="#9C27B0" />
            <Text style={styles.statNumber}>{stats?.completedToday || 0}</Text>
            <Text style={styles.statLabel}>Completed Today</Text>
          </View>
        </View>

        <Text style={styles.sectionTitle}>User Breakdown</Text>
        <View style={styles.breakdownCard}>
          <View style={styles.breakdownRow}>
            <View style={styles.breakdownItem}>
              <MaterialIcons name="school" size={20} color="#666" />
              <Text style={styles.breakdownLabel}>Students</Text>
            </View>
            <Text style={styles.breakdownValue}>{stats?.usersByRole?.student || 0}</Text>
          </View>

          <View style={styles.breakdownRow}>
            <View style={styles.breakdownItem}>
              <MaterialIcons name="person" size={20} color="#666" />
              <Text style={styles.breakdownLabel}>Teachers</Text>
            </View>
            <Text style={styles.breakdownValue}>{stats?.usersByRole?.teacher || 0}</Text>
          </View>

          <View style={styles.breakdownRow}>
            <View style={styles.breakdownItem}>
              <MaterialIcons name="family-restroom" size={20} color="#666" />
              <Text style={styles.breakdownLabel}>Parents</Text>
            </View>
            <Text style={styles.breakdownValue}>{stats?.usersByRole?.parent || 0}</Text>
          </View>

          <View style={styles.breakdownRow}>
            <View style={styles.breakdownItem}>
              <MaterialIcons name="work" size={20} color="#666" />
              <Text style={styles.breakdownLabel}>Staff</Text>
            </View>
            <Text style={styles.breakdownValue}>{stats?.usersByRole?.staff || 0}</Text>
          </View>

          <View style={styles.breakdownRow}>
            <View style={styles.breakdownItem}>
              <MaterialIcons name="admin-panel-settings" size={20} color="#666" />
              <Text style={styles.breakdownLabel}>Admins</Text>
            </View>
            <Text style={styles.breakdownValue}>{stats?.usersByRole?.admin || 0}</Text>
          </View>
        </View>

        <Text style={styles.sectionTitle}>Department Activity</Text>
        <View style={styles.breakdownCard}>
          {stats?.queuesByDepartment && Object.entries(stats.queuesByDepartment).map(([dept, count]: [string, any]) => (
            <View key={dept} style={styles.breakdownRow}>
              <View style={styles.breakdownItem}>
                <MaterialIcons name="business" size={20} color="#666" />
                <Text style={styles.breakdownLabel}>{dept}</Text>
              </View>
              <Text style={styles.breakdownValue}>{count} queues</Text>
            </View>
          ))}
        </View>
      </View>
    </ScrollView>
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
  content: {
    padding: 16,
    paddingBottom: 32,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 12,
    marginTop: 8,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    marginBottom: 24,
  },
  statCard: {
    flex: 1,
    minWidth: '45%',
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 20,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  primaryCard: {
    borderLeftWidth: 4,
    borderLeftColor: '#2196F3',
  },
  successCard: {
    borderLeftWidth: 4,
    borderLeftColor: '#4CAF50',
  },
  warningCard: {
    borderLeftWidth: 4,
    borderLeftColor: '#FF9800',
  },
  infoCard: {
    borderLeftWidth: 4,
    borderLeftColor: '#9C27B0',
  },
  statNumber: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#333',
    marginTop: 8,
  },
  statLabel: {
    fontSize: 12,
    color: '#666',
    marginTop: 4,
    textAlign: 'center',
  },
  breakdownCard: {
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
  breakdownRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  breakdownItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  breakdownLabel: {
    fontSize: 16,
    color: '#333',
    textTransform: 'capitalize',
  },
  breakdownValue: {
    fontSize: 16,
    fontWeight: '600',
    color: '#666',
  },
});
