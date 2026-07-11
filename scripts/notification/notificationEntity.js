import Constants from "expo-constants";
import Platform, * as Device from "expo-device";
import * as Notifications from "expo-notifications";
import { router } from "expo-router";

class NotificationEntity {
  constructor(title, message, timestamp) {
    this.title = title;
    this.message = message;
    this.timestamp = timestamp;
    this.permisionStatus = null;
    this.isPhysicalDevice = false;

    //notofication configurations
  }

  //1....................START OF NOTIFICATION CONFIGURATIONS NO NOTIFICATION LOGIC.......................
  //run all notification configurations
  async notificationAutoConfig() {
    console.log("Notification auto configuration started");
    await this.setNotificationHandler();
    await this.setNotificationChannels();
    await this.requestNotificationPermissionsAsync();
    await this.setNotificationChannels();
    //await this.requestNotificationPermissionsAsync();
    //await this.registerForPushNotificationsAsync();
    //await this.generateNotificationToken();
  }

  async setNotificationChannels() {
    await Notifications.setNotificationChannelAsync("default", {
      name: "Default",
      importance: Notifications.AndroidImportance.MAX,
      vibrationPattern: [0, 250, 250, 250],
      lightColor: "#FF231F7C",
    });
  }

  async setNotoficationChannel() {
    if (Platform.OS === "android") {
      await Notifications.setNotificationChannelAsync("default", {
        name: "Default",

        importance: Notifications.AndroidImportance.MAX,
        vibrationPattern: [0, 250, 250, 250],

        lightColor: "#2196F3",
      });
    }
  }

  async setNotificationHandler() {
    Notifications.setNotificationHandler({
      handleNotification: async () => ({
        shouldShowBanner: true,
        shouldShowList: true,
        shouldPlaySound: true,
        shouldSetBadge: true,
      }),
    });
  }
  async requestNotificationPermissionsAsync() {
    const { status } = await Notifications.getPermissionsAsync();
    this.permisionStatus = status;
    if (status !== "granted") {
      console.warn("Notification permissions not granted");
    } else {
      console.log("Notification permissions granted");
    }
  }

  //Push Notifications

  //1. Ensure notifications are supported on the device
  async checkIfPysicalDevice() {
    if (!Device.isDevice) {
      console.warn("Must use physical device for Push Notifications");
      this.isPhysicalDevice = false;
    } else {
      this.isPhysicalDevice = true;
    }
  } //Add this to autoconfig function to check if the device is physical or not

  //2. Generate a unique token for the device to receive push notifications

  //........................................END OF NOTIFICATION CONFIGURATIONS NO NOTIFICATION LOGIC.......................

  // 1. BEGINING OF PUSH NOTIFICATIONS TRIGGERS
  async generateNotificationToken() {
    try {
      await this.checkIfPysicalDevice();

      if (!this.isPhysicalDevice) {
        return null;
      }

      console.log("Getting Expo push token...");

      const response = await Notifications.getExpoPushTokenAsync({
        projectId: Constants.expoConfig.extra.eas.projectId,
      });

      console.log("Full response:", response);
      console.log("Token:", response.data);

      this.notificationToken = response.data;
      return response.data;
    } catch (error) {
      console.error("getExpoPushTokenAsync failed:", error);
      console.error("Message:", error.message);
      console.error("Stack:", error.stack);
      throw error;
    }
  }
  //END OF PUSH NOTIFICATIONS TRIGGERS

  //1. BEGINING OF LOCAL NOTIFICATION TRIGGERS

  //1.Daily notification trigger
  async dailyNotificationTrigger(
    notificationTitle,
    notificationBody,
    hour,
    minute,
    opensRouter = null,
  ) {
    await Notifications.scheduleNotificationAsync({
      content: {
        title: notificationTitle,
        body: notificationBody,
        data: {
          taskId: "12345",
          opensRouter: opensRouter,
          screen: opensRouter ? `/${opensRouter}` : null,
        },
      },
      trigger: {
        // 1. Explicitly define the trigger type as DAILY
        type: Notifications.SchedulableTriggerInputTypes.DAILY,
        // 2. Safely cast to numbers to prevent implicit string errors
        hour: parseInt(hour, 10),
        minute: parseInt(minute, 10),
      },
    });
  }

  //2. Weekly notification trigger
  async weeklyNotificationTrigger(
    notificationTitle,
    notificationBody,
    weekday,
    hour,
    minute,
    opensRouter = null,
  ) {
    await Notifications.scheduleNotificationAsync({
      content: {
        title: notificationTitle,
        body: notificationBody,
        data: {
          taskId: "12345",
          opensRouter: opensRouter,
          screen: opensRouter ? `/${opensRouter}` : null,
        },
      },
      trigger: {
        type: Notifications.SchedulableTriggerInputTypes.DAILY,
        weekday: parseInt(weekday, 10),
        hour: parseInt(hour, 10),
        minute: parseInt(minute, 10),
        repeats: true,
      },
    });
  }

  //3. Calendar notification trigger
  async calendarNotificationTrigger(
    notificationTitle,
    notificationBody,
    year,
    month,
    hour,
    minute,
    day,
    opensRouter = null,
  ) {
    await Notifications.scheduleNotificationAsync({
      content: {
        title: notificationTitle,
        body: notificationBody,
        data: {
          taskId: "12345",
          opensRouter: opensRouter,
          screen: opensRouter ? `/${opensRouter}` : null,
        },
      },
      trigger: {
        type: Notifications.SchedulableTriggerInputTypes.DATE,
        year: parseInt(year, 10),
        month: parseInt(month, 10),
        day: parseInt(day, 10),
        hour: parseInt(hour, 10),
        minute: parseInt(minute, 10),
        repeats: true,
      },
    });
  }

  //END OF LOCAL NOTIFICATION TRIGGERS

  //BEGGINING OF NOTIFICATIONS CANCELLATION

  //1. Cancel all notifications
  async cancelAllNotifications() {
    //to be prompted in ui
    await Notifications.cancelAllScheduledNotificationsAsync();
  }

  //2. Cancel single notification
  async cancelSingleNotification(notificationId) {
    await Notifications.cancelScheduledNotificationAsync(notificationId);
  }

  //END OF NOTIFICATIONS CANCELLATION

  //BEGINNING OF SCHEDULED NOTIFICATIONS RETRIEVAL
  async getScheduledNotifications() {
    return await Notifications.getAllScheduledNotificationsAsync();
  }

  //END OF SCHEDULED NOTIFICATIONS RETRIEVAL

  //BEGINNING OF NOTIFICATION LISTENERS
  async voidNotificationListener() {
    Notifications.addNotificationReceivedListener((notification) => {
      console.log("Notification received:", notification);
    });
  }

  async openRouteNotificationListener() {
    Notifications.addNotificationResponseReceivedListener((response) => {
      console.log("Notification response received:", response);
      const { opensRouter } = response.notification.request.content.data;
      console.warn(JSON.stringify(opensRouter));
      if (opensRouter) {
        router.push(opensRouter);
      }
    });
  }

  //END OF NOTIFICATION LISTENERS
}

export default function CreateNotificationEntity(title, message, timestamp) {
  const notificationEntity = new NotificationEntity(
    (title = null),
    (message = null),
    (timestamp = null),
  );
  return notificationEntity;
}
