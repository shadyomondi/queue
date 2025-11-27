import { StyleSheet, View, Text, Image, TouchableOpacity, ScrollView } from 'react-native';
import { Link } from 'expo-router';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';

const services = [
  {
    id: 'admissions',
    name: 'Admissions Office',
    icon: 'school',
    peopleAhead: 5,
    estimatedWait: '~15 mins',
    description: 'Admissions inquiries and application support',
    isAvailable: true,
    status: 'Busy',
  },
  {
    id: 'finance',
    name: 'Finance Department',
    icon: 'payments',
    peopleAhead: 0,
    estimatedWait: '~2 mins',
    description: 'Fees, payments and financial services',
    isAvailable: true,
    status: 'Available',
  },
  {
    id: 'counseling',
    name: 'Counseling Services',
    icon: 'psychology',
    peopleAhead: 2,
    estimatedWait: '~8 mins',
    description: 'Student counseling and mental health support',
    isAvailable: true,
    status: 'Available',
  },
  {
    id: 'library',
    name: 'Library Help Desk',
    icon: 'local_library',
    peopleAhead: 3,
    estimatedWait: '~10 mins',
    description: 'Book assistance and library resources',
    isAvailable: true,
    status: 'Moderate',
  },
];

export default function JoinQueueScreen() {
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme ?? 'light'];

  return (
    <ScrollView style={[styles.container, { backgroundColor: colors.background }]}>
      {/* Top App Bar */}
      <View style={[styles.header, { backgroundColor: colors.background }]}>
        <Image
          source={{ uri: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCWcHC2z60Gmkrd5T99sQZ7fGPkJKiqcaup9IVeR2Sn0-70DsIULa3EnIi8iLtJ5K5adugZNAf5mEJPTX91yjv5OP46gNZu8xNLcE_lhx1S9Zxn1qb4MEfC0Ta4iccIkg8ZbylIfgwoH-ZdrynbSBGJaS5dQsmj6pk_ueKFEbtMHPgwbYVqtF_fyjLzxnu6KgtHymQv_QO1TO_DDfoEH6unmFV9IVHcViC5imxO9zQ98eC0AzBDCGPJqtD2dbpMkj1-qhRzO6lIOHo' }}
          style={styles.logo}
        />
        <View style={styles.userContainer}>
          <TouchableOpacity style={[styles.userButton, { backgroundColor: colors.card, borderWidth: 1, borderColor: colors.cardBorder }]}>
            <MaterialIcons name="person" size={24} color={colors.icon} />
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.content}>
        {/* Greeting */}
        <View style={styles.greetingContainer}>
          <Text style={[styles.greetingLabel, { color: colors.textSecondary }]}>
            Welcome back
          </Text>
          <Text style={[styles.greeting, { color: colors.text }]}>
            Jane Doe
          </Text>
        </View>

        {/* Service Cards */}
        {services.map((service) => (
          <TouchableOpacity
            key={service.id}
            style={[styles.serviceCard, { backgroundColor: colors.card }]}
            activeOpacity={0.7}
            onPress={() => {
              // Navigate to queue or show confirmation
            }}
          >
            <View style={styles.cardContent}>
              {/* Card Header with Icon and Title */}
              <View style={styles.serviceHeader}>
                <View style={[styles.iconContainer, { backgroundColor: colors.background }]}>
                  <MaterialIcons 
                    name={service.icon as any} 
                    size={28} 
                    color={colors.icon} 
                  />
                </View>
                <View style={styles.serviceTitleContainer}>
                  <Text style={[styles.serviceName, { color: colors.text }]}>
                    {service.name}
                  </Text>
                  <View style={[
                    styles.statusBadge,
                    { 
                      backgroundColor: service.status === 'Available' 
                        ? colors.background
                        : service.status === 'Busy'
                        ? colorScheme === 'dark' ? '#2A2A2A' : '#F0F0F0'
                        : colors.background
                    }
                  ]}>
                    <View style={[
                      styles.statusDot,
                      { 
                        backgroundColor: service.status === 'Available' 
                          ? '#4CAF50'
                          : service.status === 'Busy'
                          ? '#FF5252'
                          : '#FFC107'
                      }
                    ]} />
                    <Text style={[styles.statusText, { color: colors.textSecondary }]}>
                      {service.status}
                    </Text>
                  </View>
                </View>
              </View>

              {/* Description */}
              <Text style={[styles.description, { color: colors.textSecondary }]}>
                {service.description}
              </Text>

              {/* Queue Info and Action */}
              <View style={styles.cardFooter}>
                <View style={styles.queueInfo}>
                  <View style={styles.infoRow}>
                    <MaterialIcons name="group" size={18} color={colors.iconSecondary} />
                    <Text style={[styles.infoText, { color: colors.text }]}>
                      {service.peopleAhead === 0 ? 'No wait' : `${service.peopleAhead} in queue`}
                    </Text>
                  </View>
                  <View style={styles.infoRow}>
                    <MaterialIcons name="schedule" size={18} color={colors.iconSecondary} />
                    <Text style={[styles.infoText, { color: colors.text }]}>
                      {service.estimatedWait}
                    </Text>
                  </View>
                </View>
                <TouchableOpacity
                  style={[styles.joinButton, { backgroundColor: colors.primary }]}
                  onPress={() => {
                    // Join queue logic
                  }}
                >
                  <Text style={[styles.joinButtonText, { color: colorScheme === 'dark' ? colors.background : colors.card }]}>
                    Join
                  </Text>
                  <MaterialIcons 
                    name="arrow-forward" 
                    size={18} 
                    color={colorScheme === 'dark' ? colors.background : colors.card} 
                  />
                </TouchableOpacity>
              </View>
            </View>
          </TouchableOpacity>
        ))}
      </View>

      {/* Bottom Navigation (handled by tabs) */}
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
    paddingVertical: 12,
    paddingTop: 60,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E5E5',
  },
  logo: {
    width: 48,
    height: 48,
    borderRadius: 12,
  },
  userContainer: {
    width: 48,
    alignItems: 'flex-end',
  },
  userButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
  },
  content: {
    paddingTop: 24,
    paddingBottom: 100, // Leave space for bottom nav
  },
  greetingContainer: {
    marginHorizontal: 20,
    marginBottom: 24,
  },
  greetingLabel: {
    fontSize: 14,
    fontFamily: 'Lexend-Regular',
    marginBottom: 4,
    letterSpacing: 0.5,
    textTransform: 'uppercase',
  },
  greeting: {
    fontSize: 32,
    fontFamily: 'Lexend-Bold',
    letterSpacing: -0.5,
  },
  serviceCard: {
    marginHorizontal: 20,
    marginBottom: 20,
    borderRadius: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 3,
  },
  cardContent: {
    padding: 20,
  },
  serviceHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 16,
  },
  iconContainer: {
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },
  serviceTitleContainer: {
    flex: 1,
    gap: 6,
  },
  serviceName: {
    fontSize: 18,
    fontFamily: 'Lexend-Bold',
    letterSpacing: -0.3,
    marginBottom: 2,
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
    alignSelf: 'flex-start',
  },
  statusDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    marginRight: 6,
  },
  statusText: {
    fontSize: 11,
    fontFamily: 'Lexend-Regular',
    letterSpacing: 0.3,
    textTransform: 'uppercase',
  },
  description: {
    fontSize: 13,
    fontFamily: 'Lexend-Regular',
    lineHeight: 19,
    letterSpacing: 0.1,
    marginBottom: 16,
  },
  cardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 16,
  },
  queueInfo: {
    flex: 1,
    gap: 8,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  infoText: {
    fontSize: 14,
    fontFamily: 'Lexend-Regular',
    letterSpacing: -0.1,
  },
  joinButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 14,
    borderRadius: 16,
    gap: 6,
  },
  joinButtonText: {
    fontSize: 14,
    fontFamily: 'Lexend-Bold',
    letterSpacing: 0.3,
  },
});
