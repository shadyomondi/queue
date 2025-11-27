import { StyleSheet, View, Text, TouchableOpacity, ScrollView } from 'react-native';
import { Link } from 'expo-router';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';

const activeQueues = [
  {
    id: 'A124',
    service: 'Finance Office',
    position: 5,
    totalAhead: 5,
    estimatedTime: '~12 mins',
    progress: 0.3,
  },
];

export default function MyQueuesScreen() {
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme ?? 'light'];

  return (
    <ScrollView style={[styles.container, { backgroundColor: colors.background }]}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={[styles.title, { color: colors.text }]}>My Queues</Text>
        <TouchableOpacity style={[styles.addButton, { backgroundColor: colors.background }]}>
          <MaterialIcons name="add" size={24} color={colors.icon} />
        </TouchableOpacity>
      </View>

      {/* Active Queues */}
      {activeQueues.length > 0 ? (
        activeQueues.map((queue) => (
          <View key={queue.id} style={[styles.queueCard, { backgroundColor: colors.card }]}>
            <View style={styles.queueHeader}>
              <Text style={[styles.queueStatus, { backgroundColor: colors.background, color: colors.text }]}>
                IN QUEUE
              </Text>
              <TouchableOpacity>
                <MaterialIcons name="more-vert" size={24} color={colors.textSecondary} />
              </TouchableOpacity>
            </View>

            <View style={styles.serviceInfo}>
              <MaterialIcons name="school" size={32} color={colors.icon} />
              <Text style={[styles.serviceTitle, { color: colors.text }]}>{queue.service}</Text>
            </View>

            <View style={styles.ticketInfo}>
              <Text style={[styles.ticketLabel, { color: colors.textSecondary }]}>Your Ticket</Text>
              <Text style={[styles.ticketNumber, { color: colors.primary }]}>
                {queue.id}
              </Text>
            </View>

            <View style={styles.queueStats}>
              <View style={styles.stat}>
                <Text style={[styles.statLabel, { color: colors.textSecondary }]}>People Ahead</Text>
                <Text style={[styles.statValue, { color: colors.text }]}>{queue.totalAhead}</Text>
              </View>
              <View style={styles.stat}>
                <Text style={[styles.statLabel, { color: colors.textSecondary }]}>Estimated Wait</Text>
                <Text style={[styles.statValue, { color: colors.text }]}>{queue.estimatedTime}</Text>
              </View>
            </View>

            <View style={styles.progressContainer}>
              <MaterialIcons name="person" size={20} color={colors.icon} />
              <View style={[styles.progressBar, { backgroundColor: colors.background }]}>
                <View style={[styles.progressFill, { backgroundColor: colors.primary, width: `${queue.progress * 100}%` }]} />
              </View>
              <MaterialIcons name="meeting-room" size={20} color={colors.icon} />
            </View>

            <TouchableOpacity
              style={[styles.leaveButton, { backgroundColor: colors.background }]}
              onPress={() => {
                // Navigate to leave queue modal
              }}
            >
              <Text style={[styles.leaveButtonText, { color: colors.text }]}>
                Leave Queue
              </Text>
            </TouchableOpacity>
          </View>
        ))
      ) : (
        <View style={styles.emptyState}>
          <MaterialIcons name="queue-music" size={72} color={colors.iconSecondary} />
          <Text style={[styles.emptyTitle, { color: colors.text }]}>No Active Queues</Text>
          <Text style={[styles.emptyText, { color: colors.textSecondary }]}>
            Join a queue to get started
          </Text>
        </View>
      )}

      {/* View History Button */}
      <TouchableOpacity style={styles.historyButton}>
        <Link href="/queue-history" asChild>
          <Text style={[styles.historyButtonText, { color: colors.primary }]}>
            View Queue History
          </Text>
        </Link>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 16,
    paddingTop: 60, // Safe area
    borderBottomWidth: 1,
    borderBottomColor: '#E5E5E5',
  },
  title: {
    fontSize: 24,
    fontFamily: 'Lexend-Bold',
    letterSpacing: -0.5,
  },
  addButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
  },
  queueCard: {
    margin: 20,
    borderRadius: 20,
    padding: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 3,
  },
  queueHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  queueStatus: {
    fontSize: 12,
    fontFamily: 'Lexend-Regular',
    fontWeight: 'bold',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
  },
  serviceInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
    gap: 16,
  },
  serviceTitle: {
    fontSize: 20,
    fontFamily: 'Lexend-Bold',
    letterSpacing: -0.3,
  },
  ticketInfo: {
    alignItems: 'center',
    marginBottom: 20,
    paddingVertical: 12,
  },
  ticketLabel: {
    fontSize: 13,
    fontFamily: 'Lexend-Regular',
    letterSpacing: 0.5,
    textTransform: 'uppercase',
    marginBottom: 4,
  },
  ticketNumber: {
    fontSize: 42,
    fontFamily: 'Lexend-Bold',
    letterSpacing: 2,
  },
  queueStats: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  stat: {
    flex: 1,
    alignItems: 'center',
  },
  statLabel: {
    fontSize: 11,
    fontFamily: 'Lexend-Regular',
    letterSpacing: 0.5,
    textTransform: 'uppercase',
    marginBottom: 4,
  },
  statValue: {
    fontSize: 26,
    fontFamily: 'Lexend-Bold',
    letterSpacing: -0.5,
  },
  progressContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  progressBar: {
    flex: 1,
    height: 4,
    borderRadius: 2,
    marginHorizontal: 8,
  },
  progressFill: {
    height: '100%',
    borderRadius: 2,
  },
  leaveButton: {
    borderRadius: 16,
    padding: 16,
    alignItems: 'center',
  },
  leaveButtonText: {
    fontSize: 15,
    fontFamily: 'Lexend-Bold',
    letterSpacing: 0.3,
  },
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 60,
    paddingHorizontal: 20,
    gap: 16,
  },
  emptyTitle: {
    fontSize: 22,
    fontFamily: 'Lexend-Bold',
    marginBottom: 8,
    letterSpacing: -0.3,
  },
  emptyText: {
    fontSize: 15,
    fontFamily: 'Lexend-Regular',
    textAlign: 'center',
    lineHeight: 22,
  },
  historyButton: {
    alignItems: 'center',
    padding: 20,
  },
  historyButtonText: {
    fontSize: 16,
    fontFamily: 'Lexend-Bold',
  },
});
