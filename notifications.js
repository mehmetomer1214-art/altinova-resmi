import { LocalNotifications } from "@capacitor/local-notifications";

const native = !!(window.Capacitor && window.Capacitor.isNativePlatform && window.Capacitor.isNativePlatform());

async function enable() {
  if (!native) return "denied";
  try {
    let permission = await LocalNotifications.checkPermissions();
    if (permission.display !== "granted") permission = await LocalNotifications.requestPermissions();
    return permission.display;
  } catch (error) {
    console.error("Notification permission error", error);
    return "denied";
  }
}

async function send(title, body) {
  if (!native || await enable() !== "granted") return false;
  try {
    await LocalNotifications.schedule({ notifications: [{
      id: Math.floor(Date.now() % 2000000000),
      title,
      body,
      schedule: { at: new Date(Date.now() + 1200), allowWhileIdle: true }
    }]});
    return true;
  } catch (error) {
    console.error("Notification send error", error);
    return false;
  }
}

async function schedule(title, body, at) {
  if (!native || await enable() !== "granted" || at.getTime() <= Date.now()) return false;
  try {
    await LocalNotifications.schedule({ notifications: [{
      id: Math.floor(Date.now() % 2000000000),
      title,
      body,
      schedule: { at, allowWhileIdle: true }
    }]});
    return true;
  } catch (error) {
    console.error("Notification schedule error", error);
    return false;
  }
}

window.AltinovaNotifications = { enable, send, schedule };
