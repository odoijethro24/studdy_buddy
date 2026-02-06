
/**
 * LEARNING NOTE: Local Notification Service
 * In a native Android app using Expo Bare or React Native CLI:
 * 1. We would use 'expo-notifications' for basic scheduling.
 * 2. For reboot resilience, we implement a 'BroadcastReceiver' in Java/Kotlin.
 * 3. This receiver listens for 'android.intent.action.BOOT_COMPLETED'.
 * 4. On boot, it queries our local SQLite storage and re-registers all alarms with 'AlarmManager'.
 */

export const NotificationService = {
  async scheduleTaskReminder(taskId: string, title: string, dueDate: Date, leadMinutes: number = 30) {
    const triggerTime = new Date(dueDate.getTime() - leadMinutes * 60000);
    
    // In web, we simulate with a console log or local alert mechanism
    if (triggerTime > new Date()) {
      console.log(`[NotificationService] Scheduled: "${title}" in ${leadMinutes} mins before ${dueDate.toLocaleTimeString()}`);
      
      // Simulation of a local timeout for the web demo
      const delay = triggerTime.getTime() - Date.now();
      if (delay < 2147483647) { // Max timeout delay
        setTimeout(() => {
          this.showLocalNotification("Study Buddy: " + title, "Time to start your study session!");
        }, delay);
      }
    }
  },

  showLocalNotification(title: string, body: string) {
    if ("Notification" in window && Notification.permission === "granted") {
      new Notification(title, { body, icon: "/icon.png" });
    } else {
      console.log(`[ALERT] ${title}: ${body}`);
    }
  },

  async requestPermissions() {
    if ("Notification" in window) {
      return await Notification.requestPermission();
    }
    return "denied";
  }
};
