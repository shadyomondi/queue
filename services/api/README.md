# API Services Documentation

Complete API service layer for the Q-Smart Queue Management System frontend.

## Features

✅ **Complete Backend Integration**: All backend endpoints are implemented
✅ **TypeScript Support**: Full type definitions for all API responses
✅ **Automatic Token Management**: JWT tokens stored and sent automatically
✅ **Error Handling**: Automatic 401 handling and token refresh
✅ **Platform Support**: Works on iOS, Android, and Web

## Installation

The required dependencies are already installed:
- `axios`: HTTP client
- `@react-native-async-storage/async-storage`: Secure token storage

## API Modules

### 1. Authentication (`auth.ts`)
- `register(data)` - Register new user
- `login(data)` - Login user
- `logout()` - Logout and clear tokens
- `getCurrentUser()` - Get authenticated user
- `updateProfile(data)` - Update user profile
- `changePassword(data)` - Change password
- `getStoredToken()` - Get stored JWT token
- `getStoredUser()` - Get stored user object

### 2. Queues (`queues.ts`)
- `getAllQueues(params)` - Get all queues with filters
- `getMyQueues(isActive)` - Get teacher's own queues
- `getQueueById(id)` - Get single queue details
- `createQueue(data)` - Create new queue
- `updateQueue(id, data)` - Update queue
- `deleteQueue(id)` - Delete queue
- `toggleQueueStatus(id, isActive)` - Pause/Resume queue
- `getQueueStats(id)` - Get queue statistics

### 3. Tickets (`tickets.ts`)
- `getMyTickets()` - Get user's tickets
- `getMyTicketForQueue(queueId)` - Get active ticket for specific queue
- `getQueueTickets(queueId, params)` - Get all tickets in queue (manager)
- `joinQueue(data)` - Join a queue
- `updateTicketStatus(ticketId, status)` - Update ticket status (manager)
- `callNextTicket(queueId)` - Call next ticket (manager)
- `cancelTicket(ticketId)` - Cancel ticket
- `getTicketById(ticketId)` - Get ticket details
- `updateTicketNotes(ticketId, notes)` - Update ticket notes (manager)

### 4. Parent (`parent.ts`)
- `getMyChildren()` - Get parent's children
- `getFamilyTickets()` - Get all family tickets
- `addChild(data)` - Add child to parent account
- `getChildDetails(childId)` - Get child details
- `joinQueueForChild(childId, queueId, notes)` - Join queue for child
- `getFamilyAnalytics()` - Get family analytics

### 5. Admin (`admin.ts`)
- `getDashboardStats()` - Get admin dashboard statistics
- `getUsers(params)` - Get all users with filters
- `createUser(data)` - Create new user
- `updateUser(id, data)` - Update user
- `deleteUser(id)` - Delete user
- `getSystemAnalytics()` - Get system-wide analytics

### 6. Analytics (`analytics.ts`)
- `getTeacherAnalytics()` - Get teacher-specific analytics
- `getStudentAnalytics()` - Get student-specific analytics
- `getParentAnalytics()` - Get parent-specific analytics

### 7. Service Types (`serviceTypes.ts`)
- `getAllServiceTypes(isActive)` - Get all service types
- `getServiceTypeById(id)` - Get service type details
- `createServiceType(data)` - Create service type
- `updateServiceType(id, data)` - Update service type
- `deleteServiceType(id)` - Delete service type

## Usage Examples

### Authentication Example
```typescript
import { login, register, logout, getCurrentUser } from '@/services/api';

// Register
const registerUser = async () => {
  try {
    const response = await register({
      name: 'John Doe',
      email: 'john@example.com',
      password: 'password123',
      role: 'student',
      phone: '+254712345678'
    });
    console.log('User registered:', response.data.user);
    // Token is automatically saved
  } catch (error) {
    console.error('Registration failed:', error.response?.data?.message);
  }
};

// Login
const loginUser = async () => {
  try {
    const response = await login({
      email: 'john@example.com',
      password: 'password123'
    });
    console.log('Logged in:', response.data.user);
    // Token is automatically saved
  } catch (error) {
    console.error('Login failed:', error.response?.data?.message);
  }
};

// Get current user
const fetchUser = async () => {
  try {
    const response = await getCurrentUser();
    console.log('Current user:', response.data.user);
  } catch (error) {
    console.error('Failed to fetch user:', error);
  }
};
```

### Queue Management Example
```typescript
import { getAllQueues, joinQueue, getMyTickets } from '@/services/api';

// Get available queues
const fetchQueues = async () => {
  try {
    const response = await getAllQueues({ isActive: true });
    console.log('Active queues:', response.data.queues);
  } catch (error) {
    console.error('Failed to fetch queues:', error);
  }
};

// Join a queue
const joinAQueue = async (queueId: string) => {
  try {
    const response = await joinQueue({
      queue: queueId,
      notes: 'Need help with Math homework'
    });
    console.log('Ticket created:', response.data.ticket);
  } catch (error) {
    console.error('Failed to join queue:', error.response?.data?.message);
  }
};

// Get my tickets
const fetchMyTickets = async () => {
  try {
    const response = await getMyTickets();
    console.log('My tickets:', response.data.tickets);
  } catch (error) {
    console.error('Failed to fetch tickets:', error);
  }
};
```

### Teacher Queue Management Example
```typescript
import { getMyQueues, createQueue, callNextTicket } from '@/services/api';

// Get teacher's queues
const fetchMyQueues = async () => {
  try {
    const response = await getMyQueues(true);
    console.log('My queues:', response.data.queues);
  } catch (error) {
    console.error('Failed to fetch queues:', error);
  }
};

// Create a queue
const createNewQueue = async () => {
  try {
    const response = await createQueue({
      name: 'Math Help Desk',
      location: 'Room 101',
      serviceType: 'Academic Support',
      averageWaitTime: 15
    });
    console.log('Queue created:', response.data.queue);
  } catch (error) {
    console.error('Failed to create queue:', error);
  }
};

// Call next student
const callNext = async (queueId: string) => {
  try {
    const response = await callNextTicket(queueId);
    console.log('Called ticket:', response.data.ticket);
  } catch (error) {
    console.error('Failed to call next:', error);
  }
};
```

### Parent Management Example
```typescript
import { getMyChildren, joinQueueForChild, getFamilyTickets } from '@/services/api';

// Get children
const fetchChildren = async () => {
  try {
    const response = await getMyChildren();
    console.log('My children:', response.data.children);
  } catch (error) {
    console.error('Failed to fetch children:', error);
  }
};

// Join queue for child
const joinQueueForKid = async (childId: string, queueId: string) => {
  try {
    const response = await joinQueueForChild(childId, queueId, 'Homework help needed');
    console.log('Child ticket created:', response.data.ticket);
  } catch (error) {
    console.error('Failed to join queue for child:', error);
  }
};
```

## Configuration

Update the API base URL in `config.ts` for production:

```typescript
// For production, update to your actual API URL
const API_BASE_URL = 'https://your-api-domain.com/api';
```

For local development:
- **iOS Simulator**: Uses `http://localhost:5000/api`
- **Android Emulator**: Uses `http://10.0.2.2:5000/api` (automatic)
- **Physical Device**: Update to your computer's IP address

## Error Handling

All API calls return proper error responses. Handle them with try-catch:

```typescript
try {
  const response = await someApiCall();
  // Success
} catch (error) {
  if (error.response) {
    // Server responded with error
    console.error('Error:', error.response.data.message);
  } else if (error.request) {
    // Request made but no response
    console.error('Network error');
  } else {
    // Other errors
    console.error('Error:', error.message);
  }
}
```

## Authentication Flow

1. User logs in → Token saved to AsyncStorage
2. All subsequent requests include token automatically
3. If token expires (401) → Automatically logged out
4. User logs out → Token removed from AsyncStorage

## Notes

- All API functions are fully typed with TypeScript
- Tokens are automatically included in request headers
- Automatic error handling for 401 (unauthorized) responses
- Platform-specific URL configuration for mobile development
- Ready for production with minimal configuration changes
