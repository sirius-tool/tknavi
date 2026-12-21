/* たちこくナビ：プッシュ通知用 Service Worker（Firebase Cloud Messaging）
   このファイルは index.html と同じフォルダに置いてください。
   バージョン番号は index.html 側の Firebase SDK と必ず揃えます。 */
importScripts('https://www.gstatic.com/firebasejs/13.0.0/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/13.0.0/firebase-messaging-compat.js');

firebase.initializeApp({
  apiKey: "AIzaSyDNNcmv5s-G27IkPlVkwaC1mTmss-YC6Tg",
  authDomain: "tknavi-32b5e.firebaseapp.com",
  projectId: "tknavi-32b5e",
  storageBucket: "tknavi-32b5e.firebasestorage.app",
  messagingSenderId: "306736978814",
  appId: "1:306736978814:web:83a318e6b0d3b8d837b12f"
});

// notification つきのメッセージは、サイトを閉じていてもブラウザが自動で表示します。
// タップしたときに開くページは、送信側の webpush.fcm_options.link で指定しています。
const messaging = firebase.messaging();
