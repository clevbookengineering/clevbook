import PushNotificationRequest from "../network/PushNotificationRequest.js";
import CreateNotificationEntity from "./notificationEntity.js";
const notificationEntity = CreateNotificationEntity(null, null, null);

async function runNotificationDeviceConfig() {
  await notificationEntity.notificationAutoConfig();
}
async function NotificationCenter(
  url = "http://192.168.100.6:8085/notifications/send",
  title = "Sample Notification Title",
  message = "This is a sample notification body.",
) {
  try {
    const notificationToken =
      await notificationEntity.generateNotificationToken();

    const response = await PushNotificationRequest(
      url,
      notificationToken,
      title,
      message,
    );
    console.log("Notification Response:", response);
  } catch (e) {
    if (e) {
      console.warn(e.message);
    }
  }
}

//encapsulate the notification scheduling logic in a function
async function scheduleDailyNotification(
  notificationTitle,
  notificationBody,
  hour,
  minute,
  opensRouter,
) {
  await notificationEntity.dailyNotificationTrigger(
    notificationTitle,
    notificationBody,
    hour,
    minute,
    opensRouter,
  );
}

//encapsulate weekly notification scheduling logic in a function
async function scheduleWeeklyNotification(
  notificationTitle,
  notificationBody,
  weekday,
  hour,
  minute,
  opensRouter,
) {
  await notificationEntity.weeklyNotificationTrigger(
    notificationTitle,
    notificationBody,
    weekday,
    hour,
    minute,
    opensRouter,
  );
}

//encapsulate calendar notification scheduling logic in a function
async function scheduleCalendarNotification(
  notificationTitle,
  notificationBody,
  year,
  month,
  day,
  hour,
  minute,
  opensRouter = null,
) {
  await notificationEntity.calendarNotificationTrigger(
    notificationTitle,
    notificationBody,
    year,
    month,
    day,
    hour,
    minute,
    opensRouter,
  );
}

//encapsulate the notification accessor logic in a function
async function getScheduledNotifications() {
  const scheduledNotifications =
    await notificationEntity.getScheduledNotifications();
  console.log("Scheduled Notifications:", scheduledNotifications);
}

//encapsulate the notification cancellation logic in a function

//1. cancell all notifications
async function cancelAllNotifications() {
  await notificationEntity.cancelAllNotifications();
}

//2. cancel a specific notification by its identifier
async function cancelNotificationById(notificationId) {
  await notificationEntity.cancelNotificationById(notificationId);
}

//encapsulate the notification update logic in a function to open a specific screen when the notification is tapped
async function printNotificationDataOnTouch() {
  await notificationEntity.voidNotificationListener();
}

function openRoutedNotification() {
  notificationEntity.openRouteNotificationListener();
}

//package the notification scheduling functions into an object for export
export const notificationEngine = {
  runNotificationDeviceConfig,
  NotificationCenter,
  scheduleDailyNotification,
  scheduleWeeklyNotification,
  scheduleCalendarNotification,
  getScheduledNotifications,
  cancelAllNotifications,
  cancelNotificationById,
  printNotificationDataOnTouch,
  openRoutedNotification,
};
