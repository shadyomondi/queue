import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  RefreshControl,
  Alert,
  Modal,
  TextInput,
  ScrollView,
} from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import * as adminService from '../../services/api/admin';

export default function UserManagementScreen() {
  const [users, setUsers] = useState<any[]>([]);
  const [selectedUsers, setSelectedUsers] = useState<Set<string>>(new Set());
  const [loading, setLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [filterRole, setFilterRole] = useState('all');
  const [modalVisible, setModalVisible] = useState(false);
  const [modalType, setModalType] = useState<'password' | 'activate' | 'deactivate' | 'delete'>('password');
  const [newPassword, setNewPassword] = useState('');

  useEffect(() => {
    loadUsers();
  }, [filterRole]);

  const loadUsers = async () => {
    try {
      setLoading(true);
      const params = filterRole !== 'all' ? { role: filterRole } : {};
      const response = await adminService.getUsers(params);
      setUsers(response.data.users);
    } catch (error: any) {
      Alert.alert('Error', error?.message ?? 'Failed to load users');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  const toggleUserSelection = (userId: string) => {
    const newSelection = new Set(selectedUsers);
    if (newSelection.has(userId)) {
      newSelection.delete(userId);
    } else {
      newSelection.add(userId);
    }
    setSelectedUsers(newSelection);
  };

  const selectAll = () => {
    if (selectedUsers.size === users.length) {
      setSelectedUsers(new Set());
    } else {
      setSelectedUsers(new Set(users.map(u => u._id)));
    }
  };

  const handleResetPassword = async (userId?: string) => {
    if (!newPassword || newPassword.length < 6) {
      Alert.alert('Error', 'Password must be at least 6 characters');
      return;
    }

    try {
      if (userId) {
        await adminService.resetUserPassword(userId, newPassword);
        Alert.alert('Success', 'Password reset successfully');
      } else if (selectedUsers.size > 0) {
        const result = await adminService.bulkResetPasswords(Array.from(selectedUsers), newPassword);
        Alert.alert('Success', result.message);
        setSelectedUsers(new Set());
      }
      setModalVisible(false);
      setNewPassword('');
    } catch (error: any) {
      Alert.alert('Error', error?.message ?? 'Failed to reset password');
    }
  };

  const handleBulkAction = async (action: 'activate' | 'deactivate' | 'delete') => {
    if (selectedUsers.size === 0) {
      Alert.alert('Error', 'Please select users first');
      return;
    }

    const userIds = Array.from(selectedUsers);
    
    try {
      let result;
      switch (action) {
        case 'activate':
          result = await adminService.bulkActivateUsers(userIds);
          break;
        case 'deactivate':
          result = await adminService.bulkDeactivateUsers(userIds);
          break;
        case 'delete':
          result = await adminService.bulkDeleteUsers(userIds);
          break;
      }
      
      Alert.alert('Success', result.message);
      setSelectedUsers(new Set());
      loadUsers();
      setModalVisible(false);
    } catch (error: any) {
      Alert.alert('Error', error?.message ?? `Failed to ${action} users`);
    }
  };

  const showBulkActionModal = (type: 'password' | 'activate' | 'deactivate' | 'delete') => {
    if (selectedUsers.size === 0) {
      Alert.alert('Error', 'Please select users first');
      return;
    }
    setModalType(type);
    setModalVisible(true);
  };

  const renderUser = ({ item }: any) => {
    const isSelected = selectedUsers.has(item._id);
    
    return (
      <TouchableOpacity
        style={[styles.userCard, isSelected && styles.userCardSelected]}
        onPress={() => toggleUserSelection(item._id)}
      >
        <View style={styles.checkbox}>
          {isSelected && <MaterialIcons name="check" size={20} color="#007AFF" />}
        </View>

        <View style={styles.userInfo}>
          <View style={styles.userHeader}>
            <Text style={styles.userName}>{item.name}</Text>
            <View style={[
              styles.statusBadge,
              { backgroundColor: item.isActive ? '#4CAF50' : '#F44336' }
            ]}>
              <Text style={styles.statusText}>
                {item.isActive ? 'Active' : 'Inactive'}
              </Text>
            </View>
          </View>

          <Text style={styles.userEmail}>{item.email}</Text>
          
          <View style={styles.userMeta}>
            <View style={styles.roleBadge}>
              <Text style={styles.roleText}>{item.role}</Text>
            </View>
            {item.department && (
              <Text style={styles.department}>• {item.department}</Text>
            )}
          </View>
        </View>

        <TouchableOpacity
          style={styles.resetButton}
          onPress={() => {
            setModalType('password');
            setModalVisible(true);
          }}
        >
          <MaterialIcons name="lock-reset" size={24} color="#FF9800" />
        </TouchableOpacity>
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          <View style={styles.filterContainer}>
            {['all', 'student', 'teacher', 'staff', 'parent', 'admin'].map((role) => (
              <TouchableOpacity
                key={role}
                style={[
                  styles.filterButton,
                  filterRole === role && styles.filterButtonActive
                ]}
                onPress={() => setFilterRole(role)}
              >
                <Text style={[
                  styles.filterText,
                  filterRole === role && styles.filterTextActive
                ]}>
                  {role.charAt(0).toUpperCase() + role.slice(1)}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </ScrollView>
      </View>

      {selectedUsers.size > 0 && (
        <View style={styles.bulkActions}>
          <TouchableOpacity style={styles.selectAllButton} onPress={selectAll}>
            <MaterialIcons 
              name={selectedUsers.size === users.length ? "check-box" : "check-box-outline-blank"} 
              size={24} 
              color="#007AFF" 
            />
            <Text style={styles.selectAllText}>
              {selectedUsers.size} selected
            </Text>
          </TouchableOpacity>

          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            <TouchableOpacity
              style={[styles.bulkButton, { backgroundColor: '#FF9800' }]}
              onPress={() => showBulkActionModal('password')}
            >
              <MaterialIcons name="lock-reset" size={20} color="#fff" />
              <Text style={styles.bulkButtonText}>Reset PWD</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.bulkButton, { backgroundColor: '#4CAF50' }]}
              onPress={() => showBulkActionModal('activate')}
            >
              <MaterialIcons name="check-circle" size={20} color="#fff" />
              <Text style={styles.bulkButtonText}>Activate</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.bulkButton, { backgroundColor: '#FF9800' }]}
              onPress={() => showBulkActionModal('deactivate')}
            >
              <MaterialIcons name="cancel" size={20} color="#fff" />
              <Text style={styles.bulkButtonText}>Deactivate</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.bulkButton, { backgroundColor: '#F44336' }]}
              onPress={() => showBulkActionModal('delete')}
            >
              <MaterialIcons name="delete" size={20} color="#fff" />
              <Text style={styles.bulkButtonText}>Delete</Text>
            </TouchableOpacity>
          </ScrollView>
        </View>
      )}

      <FlatList
        data={users}
        renderItem={renderUser}
        keyExtractor={(item) => item._id}
        contentContainerStyle={styles.listContent}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={loadUsers} />
        }
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <MaterialIcons name="people" size={64} color="#ccc" />
            <Text style={styles.emptyText}>No users found</Text>
          </View>
        }
      />

      <Modal
        visible={modalVisible}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>
                {modalType === 'password' && 'Reset Password'}
                {modalType === 'activate' && 'Activate Users'}
                {modalType === 'deactivate' && 'Deactivate Users'}
                {modalType === 'delete' && 'Delete Users'}
              </Text>
              <TouchableOpacity onPress={() => setModalVisible(false)}>
                <MaterialIcons name="close" size={24} color="#666" />
              </TouchableOpacity>
            </View>

            {modalType === 'password' ? (
              <>
                <Text style={styles.modalDescription}>
                  Enter new password for {selectedUsers.size} selected user(s)
                </Text>
                <TextInput
                  style={styles.passwordInput}
                  placeholder="New password (min 6 characters)"
                  value={newPassword}
                  onChangeText={setNewPassword}
                  secureTextEntry
                  autoCapitalize="none"
                />
                <View style={styles.modalActions}>
                  <TouchableOpacity
                    style={[styles.modalButton, styles.cancelButton]}
                    onPress={() => setModalVisible(false)}
                  >
                    <Text style={styles.cancelButtonText}>Cancel</Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={[styles.modalButton, styles.confirmButton]}
                    onPress={() => handleResetPassword()}
                  >
                    <Text style={styles.confirmButtonText}>Reset</Text>
                  </TouchableOpacity>
                </View>
              </>
            ) : (
              <>
                <Text style={styles.modalDescription}>
                  Are you sure you want to {modalType} {selectedUsers.size} user(s)?
                  {modalType === 'delete' && '\n\nThis action cannot be undone.'}
                </Text>
                <View style={styles.modalActions}>
                  <TouchableOpacity
                    style={[styles.modalButton, styles.cancelButton]}
                    onPress={() => setModalVisible(false)}
                  >
                    <Text style={styles.cancelButtonText}>Cancel</Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={[styles.modalButton, styles.confirmButton, modalType === 'delete' && { backgroundColor: '#F44336' }]}
                    onPress={() => handleBulkAction(modalType as 'activate' | 'deactivate' | 'delete')}
                  >
                    <Text style={styles.confirmButtonText}>Confirm</Text>
                  </TouchableOpacity>
                </View>
              </>
            )}
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    backgroundColor: '#fff',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  filterContainer: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    gap: 8,
  },
  filterButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: '#f0f0f0',
  },
  filterButtonActive: {
    backgroundColor: '#007AFF',
  },
  filterText: {
    fontSize: 14,
    color: '#666',
    fontWeight: '500',
  },
  filterTextActive: {
    color: '#fff',
  },
  bulkActions: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
    gap: 12,
  },
  selectAllButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  selectAllText: {
    fontSize: 14,
    color: '#007AFF',
    fontWeight: '600',
  },
  bulkButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
    gap: 4,
    marginRight: 8,
  },
  bulkButtonText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '600',
  },
  listContent: {
    padding: 16,
  },
  userCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  userCardSelected: {
    borderWidth: 2,
    borderColor: '#007AFF',
  },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 4,
    borderWidth: 2,
    borderColor: '#007AFF',
    marginRight: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  userInfo: {
    flex: 1,
  },
  userHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  userName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    flex: 1,
  },
  statusBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  statusText: {
    color: '#fff',
    fontSize: 11,
    fontWeight: '600',
  },
  userEmail: {
    fontSize: 14,
    color: '#666',
    marginBottom: 8,
  },
  userMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  roleBadge: {
    backgroundColor: '#E3F2FD',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  roleText: {
    color: '#007AFF',
    fontSize: 12,
    fontWeight: '600',
  },
  department: {
    fontSize: 12,
    color: '#999',
  },
  resetButton: {
    padding: 8,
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
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    padding: 20,
  },
  modalContent: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 20,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  modalDescription: {
    fontSize: 14,
    color: '#666',
    marginBottom: 16,
    lineHeight: 20,
  },
  passwordInput: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    marginBottom: 16,
  },
  modalActions: {
    flexDirection: 'row',
    gap: 12,
  },
  modalButton: {
    flex: 1,
    padding: 14,
    borderRadius: 8,
    alignItems: 'center',
  },
  cancelButton: {
    backgroundColor: '#f5f5f5',
  },
  cancelButtonText: {
    color: '#666',
    fontWeight: '600',
    fontSize: 16,
  },
  confirmButton: {
    backgroundColor: '#007AFF',
  },
  confirmButtonText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 16,
  },
});
