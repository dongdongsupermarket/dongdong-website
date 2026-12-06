/* 東東 App：让网站可以「安装」到手机，并接收到货 / 特价推送通知。
   不缓存任何页面和价格：客人每次打开都是网站最新内容。 */
importScripts(
  "https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js",
  "https://www.gstatic.com/firebasejs/10.12.2/firebase-messaging-compat.js"
);
firebase.initializeApp({
  apiKey: "AIzaSyB45zajLu67Zy4oOVPvIrraNpxb9Ed-l2E",
  authDomain: "dongdong-members.firebaseapp.com",
  projectId: "dongdong-members",
  storageBucket: "dongdong-members.firebasestorage.app",
  messagingSenderId: "1039868702927",
  appId: "1:1039868702927:web:3189b91f51970b30fe87ba"
});
const messaging = firebase.messaging();

self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", e => e.waitUntil(self.clients.claim()));

/* 点通知：打开（或切回）東東 App；通知里带了链接就打开那个链接 */
self.addEventListener("notificationclick", e => {
  e.notification.close();
  const d = (e.notification.data && (e.notification.data.FCM_MSG || e.notification.data)) || {};
  const link = (d.fcmOptions && d.fcmOptions.link) || (d.data && d.data.link) || d.link || "/";
  e.waitUntil(self.clients.matchAll({ type: "window", includeUncontrolled: true }).then(list => {
    for (const c of list) { if (new URL(c.url).origin === self.location.origin) { c.focus(); if (link !== "/") c.navigate(link); return; } }
    return self.clients.openWindow(link);
  }));
});
