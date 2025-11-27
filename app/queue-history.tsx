import { StyleSheet, View, Text, TouchableOpacity, ScrollView, TextInput } from 'react-native';
import { Link } from 'expo-router';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';

const queueHistory = [
  {
    id: 'A123',
    service: 'Admissions Office',
    date: 'Oct 26, 2023',
    status: 'Served',
    serviceName: 'school',
  },
  {
    id: 'F087',
    service: 'Finance Department',
    date: 'Oct 24, 2023',
    status: 'Served',
    serviceName: 'payment',
  },
  {
    id: 'L210',
    service: 'University Library',
    date: 'Oct 22, 2023',
    status: 'Served',
    serviceName: 'local-library',
  },
  {
    id: 'C045',
    service: 'Student Counseling',
    date: 'Oct 20, 2023',
    status: 'Cancelled',
    serviceName: 'psychology',
  },
];

export default function QueueHistoryScreen() {
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme ?? 'light'];

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      {/* Header */}
      <View style={styles.header}>
        <Link href="/(tabs)/explore" asChild>
          <TouchableOpacity>
            <MaterialIcons name="arrow-back" size={24} color="#666666" />
          </TouchableOpacity>
        </Link>
        <Text style={[styles.headerTitle, { color: colors.text }]}>Queue History</Text>
      </View>

      {/* Search */}
      <View style={styles.searchContainer}>
        <View style={[styles.searchBar, { backgroundColor: colors.card, borderColor: colors.cardBorder }]}>
          <MaterialIcons name="search" size={20} color={colors.icon} />
          <TextInput
            style={[styles.searchInput, { color: colors.text }]}
            placeholder="Search by service or date"
            placeholderTextColor={colors.textSecondary}
          />
        </View>
        <TouchableOpacity style={[styles.filterButton, { backgroundColor: colors.background }]}>
          <MaterialIcons name="filter-list" size={24} color={colors.icon} />
        </TouchableOpacity>
      </View>

      {/* Filters */}
      <View style={styles.filters}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          <TouchableOpacity style={[styles.filterChip, { backgroundColor: colors.primary }]}>
            <Text style={[styles.filterChipText, { color: colorScheme === 'dark' ? colors.primary : colors.card }]}>All</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.filterChip, { backgroundColor: colors.card, borderWidth: 1, borderColor: colors.cardBorder }]}>
            <Text style={[styles.filterChipText, { color: colors.text }]}>Admissions</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.filterChip, { backgroundColor: colors.card, borderWidth: 1, borderColor: colors.cardBorder }]}>
            <Text style={[styles.filterChipText, { color: colors.text }]}>Finance</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.filterChip, { backgroundColor: colors.card, borderWidth: 1, borderColor: colors.cardBorder }]}>
            <Text style={[styles.filterChipText, { color: colors.text }]}>Counseling</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.filterChip, { backgroundColor: colors.card, borderWidth: 1, borderColor: colors.cardBorder }]}>
            <Text style={[styles.filterChipText, { color: colors.text }]}>Library</Text>
          </TouchableOpacity>
        </ScrollView>
      </View>

      {/* History List */}
      <ScrollView style={styles.historyList}>
        {queueHistory.map((item) => (
          <View key={item.id} style={[styles.historyItem, { backgroundColor: colors.card, borderColor: colors.cardBorder }]}>
            <View style={styles.historyLeft}>
              <View style={[styles.iconContainer, { backgroundColor: colors.background }]}>
                <MaterialIcons name={item.serviceName as any} size={24} color={colors.icon} />
              </View>
              <View style={styles.historyInfo}>
                <Text style={[styles.serviceTitle, { color: colors.text }]}>
                  {item.service}
                </Text>
                <Text style={[styles.dateText, { color: colors.textSecondary }]}>
                  {item.date}
                </Text>
              </View>
            </View>
            <View style={styles.historyRight}>
              <Text style={[styles.ticketText, { color: colors.textSecondary }]}>
                Ticket: #{item.id}
              </Text>
              <View style={[
                styles.statusBadge,
                {
                  backgroundColor: item.status === 'Served' ? '#E5E5E5' : '#F5F5F5'
                }
              ]}>
                <Text style={[
                  styles.statusText,
                  {
                    color: item.status === 'Served' ? '#333333' : '#666666'
                  }
                ]}>
                  {item.status}
                </Text>
              </View>
            </View>
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 16,
    paddingTop: 60,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E5E5',
  },
  headerTitle: {
    fontSize: 22,
    fontFamily: 'Lexend-Bold',
    marginLeft: 16,
    flex: 1,
    textAlign: 'left',
    letterSpacing: -0.3,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 16,
    gap: 12,
  },
  searchBar: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 25,
    borderWidth: 1,
    gap: 12,
  },
  searchInput: {
    flex: 1,
    fontFamily: 'Lexend-Regular',
    fontSize: 15,
    letterSpacing: 0.1,
  },
  filterButton: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  filters: {
    paddingHorizontal: 20,
    marginBottom: 16,
  },
  filterChip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    marginRight: 8,
  },
  filterChipText: {
    fontSize: 14,
    fontFamily: 'Lexend-Regular',
  },
  historyList: {
    paddingHorizontal: 20,
  },
  historyItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderRadius: 16,
    marginBottom: 12,
    borderWidth: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 1,
  },
  historyLeft: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  historyInfo: {
    flex: 1,
  },
  serviceTitle: {
    fontSize: 16,
    fontFamily: 'Lexend-Bold',
    marginBottom: 3,
    letterSpacing: -0.2,
  },
  dateText: {
    fontSize: 13,
    fontFamily: 'Lexend-Regular',
    letterSpacing: 0.1,
  },
  historyRight: {
    alignItems: 'flex-end',
  },
  ticketText: {
    fontSize: 12,
    fontFamily: 'Lexend-Regular',
    marginBottom: 6,
    letterSpacing: 0.3,
  },
  statusBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  statusText: {
    fontSize: 11,
    fontFamily: 'Lexend-Bold',
    letterSpacing: 0.5,
    textTransform: 'uppercase',
  },
});
