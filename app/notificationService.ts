import { Platform } from 'react-native';

// Only import notifications on mobile platforms
let Notifications: any = null;
let Device: any = null;

if (Platform.OS !== 'web') {
  Notifications = require('expo-notifications');
  Device = require('expo-device');
  
  // Configure notification handler
  Notifications.setNotificationHandler({
    handleNotification: async () => ({
      shouldShowAlert: true,
      shouldPlaySound: true,
      shouldSetBadge: true,
    }),
  });
}

/**
 * Request notification permissions (mobile only)
 */
export async function registerForPushNotificationsAsync() {
  // Skip on web
  if (Platform.OS === 'web' || !Notifications || !Device) {
    console.log('Notifications not supported on web');
    return null;
  }

  let token;

  if (Platform.OS === 'android') {
    await Notifications.setNotificationChannelAsync('default', {
      name: 'default',
      importance: Notifications.AndroidImportance.MAX,
      vibrationPattern: [0, 250, 250, 250],
      lightColor: '#FF231F7C',
    });
  }

  if (Device.isDevice) {
    const { status: existingStatus } = await Notifications.getPermissionsAsync();
    let finalStatus = existingStatus;
    
    if (existingStatus !== 'granted') {
      const { status } = await Notifications.requestPermissionsAsync();
      finalStatus = status;
    }
    
    if (finalStatus !== 'granted') {
      console.log('Failed to get push notification permissions');
      return null;
    }
  } else {
    console.log('Must use physical device for Push Notifications');
  }

  return token;
}

/**
 * Schedule a notification for an appointment (mobile only)
 */
export async function scheduleAppointmentNotification(
  appointment: any,
  reminderTime: string
) {
  // Skip on web
  if (Platform.OS === 'web' || !Notifications) {
    console.log('Notifications not supported on web');
    return null;
  }

  try {
    const appointmentDateTime = parseAppointmentDateTime(appointment.date, appointment.time);
    const triggerTime = calculateTriggerTime(appointmentDateTime, reminderTime);
    
    if (triggerTime <= new Date()) {
      console.log('Reminder time is in the past, skipping notification');
      return null;
    }

    const notificationId = await Notifications.scheduleNotificationAsync({
      content: {
        title: '🏥 Appointment Reminder',
        body: `Your ${appointment.specialization} appointment is in ${formatReminderTime(reminderTime)}`,
        data: { appointmentId: appointment._id || appointment.id },
        sound: true,
      },
      trigger: triggerTime,
    });

    console.log('Notification scheduled with ID:', notificationId);
    return notificationId;
  } catch (error) {
    console.error('Error scheduling notification:', error);
    return null;
  }
}

/**
 * Schedule multiple notifications for an appointment
 */
export async function scheduleAppointmentNotifications(appointment: any) {
  const notificationIds: string[] = [];

  // Skip on web
  if (Platform.OS === 'web') {
    console.log('Notifications not supported on web');
    return notificationIds;
  }

  if (!appointment.reminders || appointment.reminders.length === 0) {
    return notificationIds;
  }

  for (const reminder of appointment.reminders) {
    const notificationId = await scheduleAppointmentNotification(appointment, reminder);
    if (notificationId) {
      notificationIds.push(notificationId);
    }
  }

  return notificationIds;
}

/**
 * Cancel a specific notification
 */
export async function cancelNotification(notificationId: string) {
  if (Platform.OS === 'web' || !Notifications) {
    return;
  }

  try {
    await Notifications.cancelScheduledNotificationAsync(notificationId);
    console.log('Notification cancelled:', notificationId);
  } catch (error) {
    console.error('Error cancelling notification:', error);
  }
}

/**
 * Cancel all notifications for a specific appointment
 */
export async function cancelAppointmentNotifications(notificationIds: string[]) {
  if (Platform.OS === 'web') {
    return;
  }

  for (const id of notificationIds) {
    await cancelNotification(id);
  }
}

/**
 * Cancel all scheduled notifications
 */
export async function cancelAllNotifications() {
  if (Platform.OS === 'web' || !Notifications) {
    return;
  }

  await Notifications.cancelAllScheduledNotificationsAsync();
}

/**
 * Parse appointment date and time into a Date object
 */
function parseAppointmentDateTime(dateStr: string, timeStr: string): Date {
  const [year, month, day] = dateStr.split('-').map(Number);
  
  const timeParts = timeStr.match(/(\d+):(\d+)\s*(AM|PM)/i);
  if (!timeParts) {
    throw new Error('Invalid time format');
  }
  
  let hours = parseInt(timeParts[1]);
  const minutes = parseInt(timeParts[2]);
  const period = timeParts[3].toUpperCase();
  
  if (period === 'PM' && hours !== 12) {
    hours += 12;
  } else if (period === 'AM' && hours === 12) {
    hours = 0;
  }
  
  return new Date(year, month - 1, day, hours, minutes, 0);
}

/**
 * Calculate the trigger time based on reminder duration
 */
function calculateTriggerTime(appointmentTime: Date, reminderTime: string): Date {
  const triggerTime = new Date(appointmentTime);
  
  const value = parseInt(reminderTime);
  const unit = reminderTime.replace(/\d+/g, '').toLowerCase();
  
  switch (unit) {
    case 'm':
      triggerTime.setMinutes(triggerTime.getMinutes() - value);
      break;
    case 'h':
      triggerTime.setHours(triggerTime.getHours() - value);
      break;
    case 'd':
      triggerTime.setDate(triggerTime.getDate() - value);
      break;
    default:
      console.warn('Unknown reminder unit:', unit);
  }
  
  return triggerTime;
}

/**
 * Format reminder time for display
 */
function formatReminderTime(reminderTime: string): string {
  const value = parseInt(reminderTime);
  const unit = reminderTime.replace(/\d+/g, '').toLowerCase();
  
  const unitMap: { [key: string]: string } = {
    'm': value === 1 ? 'minute' : 'minutes',
    'h': value === 1 ? 'hour' : 'hours',
    'd': value === 1 ? 'day' : 'days',
  };
  
  return `${value} ${unitMap[unit] || unit}`;
}

/**
 * Get all scheduled notifications
 */
export async function getAllScheduledNotifications() {
  if (Platform.OS === 'web' || !Notifications) {
    return [];
  }

  const notifications = await Notifications.getAllScheduledNotificationsAsync();
  console.log('All scheduled notifications:', notifications);
  return notifications;
}