import { StyleSheet, View, Text, TouchableOpacity, Image } from 'react-native';
import { Link } from 'expo-router';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';

export default function LeaveQueueModal() {
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme ?? 'light'];

  return (
    <View style={[styles.overlay, { backgroundColor: colors.overlay }]}>
      <View style={[styles.modalContainer, { backgroundColor: colors.card }]}>
        <View style={styles.modalContent}>
          <View style={[styles.iconContainer, { backgroundColor: colors.background }]}>
            <MaterialIcons name="help-outline" size={36} color={colors.icon} />
          </View>

          <Text style={[styles.title, { color: colors.text, fontFamily: 'Lexend-Bold' }]}>
            Are you sure you want to leave?
          </Text>

          <Text style={[styles.message, { color: colors.textSecondary, fontFamily: 'Lexend-Regular' }]}>
            You will lose your current position in the Finance queue.
          </Text>
        </View>

        <View style={styles.buttonContainer}>
          <TouchableOpacity
            style={[styles.cancelButton, { backgroundColor: colors.background }]}
            onPress={() => {
              // Dismiss modal
            }}
          >
            <Text style={[styles.cancelButtonText, { color: colors.text, fontFamily: 'Lexend-Regular' }]}>
              No, Stay
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.leaveButton, { backgroundColor: colors.primary }]}
            onPress={() => {
              // Leave queue logic and dismiss
            }}
          >
            <Text style={[styles.leaveButtonText, { color: colorScheme === 'dark' ? colors.primary : colors.card, fontFamily: 'Lexend-Regular' }]}>
              Yes, Leave
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  modalContainer: {
    width: '100%',
    maxWidth: 320,
    borderRadius: 20,
    overflow: 'hidden',
  },
  modalContent: {
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingTop: 32,
    paddingBottom: 20,
  },
  iconContainer: {
    width: 64,
    height: 64,
    borderRadius: 32,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  title: {
    fontSize: 22,
    textAlign: 'center',
    marginBottom: 12,
    letterSpacing: -0.3,
  },
  message: {
    fontSize: 15,
    textAlign: 'center',
    lineHeight: 23,
    letterSpacing: 0.1,
  },
  buttonContainer: {
    flexDirection: 'row',
    gap: 12,
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderTopWidth: 1,
    borderTopColor: '#E5E5E5',
  },
  cancelButton: {
    flex: 1,
    paddingVertical: 12,
    alignItems: 'center',
    borderRadius: 16,
  },
  cancelButtonText: {
    fontSize: 15,
    fontWeight: '600',
    letterSpacing: 0.2,
  },
  leaveButton: {
    flex: 1,
    paddingVertical: 12,
    alignItems: 'center',
    borderRadius: 16,
  },
  leaveButtonText: {
    fontSize: 15,
    fontWeight: '600',
    letterSpacing: 0.2,
  },
});
