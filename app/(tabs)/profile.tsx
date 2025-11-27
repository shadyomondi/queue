import { StyleSheet, View, Text, Image } from 'react-native';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';

export default function ProfileScreen() {
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme ?? 'light'];

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      {/* Top App Bar */}
      <View style={styles.header}>
        <Image
          source={{ uri: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCWcHC2z60Gmkrd5T99sQZ7fGPkJKiqcaup9IVeR2Sn0-70DsIULa3EnIi8iLtJ5K5adugZNAf5mEJPTX91yjv5OP46gNZu8xNLcE_lhx1S9Zxn1qb4MEfC0Ta4iccIkg8ZbylIfgwoH-ZdrynbSBGJaS5dQsmj6pk_ueKFEbtMHPgwbYVqtF_fyjLzxnu6KgtHymQv_QO1TO_DDfoEH6unmFV9IVHcViC5imxO9zQ98eC0AzBDCGPJqtD2dbpMkj1-qhRzO6lIOHo' }}
          style={styles.logo}
        />
      </View>

      {/* Profile Content */}
      <View style={styles.content}>
        <View style={styles.profileCard}>
          <View style={styles.avatarContainer}>
            <View style={styles.avatar}>
              <MaterialIcons name="person" size={48} color="#666666" />
            </View>
          </View>
          <Text style={[styles.name, { color: colors.text }]}>Jane Doe</Text>
          <Text style={[styles.email, { color: colors.textSecondary }]}>
            student@kabarak.ac.ke
          </Text>
        </View>

        {/* Menu Items */}
        <View style={styles.menu}>
          <View style={[styles.menuItem, { backgroundColor: colors.card }]}>
            <MaterialIcons name="account-circle" size={24} color="#666666" />
            <Text style={[styles.menuText, { color: colors.text }]}>Personal Information</Text>
            <MaterialIcons name="chevron-right" size={20} color={colors.textSecondary} />
          </View>

          <View style={[styles.menuItem, { backgroundColor: colors.card }]}>
            <MaterialIcons name="lock" size={24} color="#666666" />
            <Text style={[styles.menuText, { color: colors.text }]}>Privacy Settings</Text>
            <MaterialIcons name="chevron-right" size={20} color={colors.textSecondary} />
          </View>

          <View style={[styles.menuItem, { backgroundColor: colors.card }]}>
            <MaterialIcons name="dark-mode" size={24} color="#666666" />
            <Text style={[styles.menuText, { color: colors.text }]}>Theme Settings</Text>
            <MaterialIcons name="chevron-right" size={20} color={colors.textSecondary} />
          </View>

          <View style={[styles.menuItem, { backgroundColor: colors.card }]}>
            <MaterialIcons name="logout" size={24} color="#666666" />
            <Text style={[styles.menuText, { color: colors.text }]}>Log Out</Text>
            <MaterialIcons name="chevron-right" size={20} color={colors.textSecondary} />
          </View>
        </View>
      </View>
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
    padding: 20,
    paddingTop: 60, // Safe area padding
  },
  logo: {
    width: 48,
    height: 48,
    borderRadius: 12,
  },
  content: {
    flex: 1,
    padding: 20,
  },
  profileCard: {
    alignItems: 'center',
    marginBottom: 40,
  },
  avatarContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: '#E5E5E5',
    marginBottom: 16,
  },
  avatar: {
    width: 80,
    height: 80,
    alignItems: 'center',
    justifyContent: 'center',
  },
  name: {
    fontSize: 28,
    fontFamily: 'Lexend-Bold',
    textAlign: 'center',
    letterSpacing: -0.5,
  },
  email: {
    fontSize: 15,
    fontFamily: 'Lexend-Regular',
    textAlign: 'center',
    marginTop: 6,
    letterSpacing: 0.1,
  },
  menu: {
    gap: 12,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 20,
    borderRadius: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
    gap: 16,
  },
  menuText: {
    flex: 1,
    fontSize: 16,
    fontFamily: 'Lexend-Regular',
    letterSpacing: -0.1,
  },
});
