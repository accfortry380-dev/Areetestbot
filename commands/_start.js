/*CMD
  command: /start
  help: 
  need_reply: false
  auto_retry_time: 
  folder: 
  answer: welcome 💕
  keyboard: 📧 Generate\nMy ID 🪪,📫 Inbox
  aliases: 
  group: 
CMD*/

var btn = {
  inline_keyboard: [
    [
      { text: "GET UPDATE ✉️", url: "t.me/TrickHubBD" }
    ]
  ]
};

var text =
"╔══✦━━━━━━━━━━━━━━━━✦══╗\n" +
"           𓆩  Temp Emails Robot  𓆪\n" +
"  Aᴅᴠᴀɴᴄᴇᴅ • Sᴇᴄᴜʀᴇ • Fᴀsᴛ • Rᴇʟɪᴀʙʟᴇ\n" +
"╚══✦━━━━━━━━━━━━━━━━✦══╝\n\n" +
"[✦](https://t.me/RASHIK_69) SYSTEM STATUS - ONLINE ✅ \n" +
"> Core Module Initialized\n" +
"> Security Layer Active\n" +
"> Spam-Filter Protection Enabled\n\n" +
"[▣](https://t.me/RASHIK_69) Primary Function : Generate Temporary Email\n" +
"[▣](https://t.me/RASHIK_69) Email Lifespan  : Auto-managed\n" +
"[▣](https://t.me/RASHIK_69) Privacy Level   : High (No Logs Stored)\n\n" +
"[➤](https://t.me/RASHIK_69) Tap '📧 Generate' to receive your instant temp email.\n" +
"[➤](https://t.me/RASHIK_69) Use it anywhere to protect your personal inbox.";

Api.sendMessage({
  chat_id: user.telegramid,
  text: text,
  parse_mode: "Markdown",
  disable_web_page_preview: true,
  reply_markup: btn
});

// build username snippet
var hh = user.username !== undefined ? ("[@" + user.username + "]") : "";

// local replies for referral library events
function touchingOwnLink() {
  Bot.sendMessage("*❌ আপনার নিজের লিংক এ ক্লিক করা বন্ধ করুন*");
}

function attractedByUser(refUser) {
  var coins = Libs.ResourcesLib.anotherUserRes("coins", refUser.telegramid);
  coins.add(3); // প্রতিটি রেফারেলে 3 কয়েন যোগ করা হবে

  Api.sendMessage({
    chat_id: refUser.telegramid,
    text:
      "<b>🔋 আপনার রেফার করা লোকটি  </b><a href='tg://user?id=" +
      user.telegramid +
      "'>Referral</a> " +
      hh +
      "\n<i>💡 আপনার রেফার করা লোক যদি চ্যানেলে জয়েন হয় তবেই  Coin পাবেন</i>\n\n💰 <b>আপনার বর্তমান কয়েন: " + coins.value() + "</b>",
    parse_mode: "html",
    disable_web_page_preview: true
  });
}

function alreadyStarted() {
  Bot.sendMessage("*🚫 আপনি ইতোমধ্যেই এই বটে জয়েন আছেন *");
}

var tracks = {
  onTouchOwnLink: touchingOwnLink,
  onAtractedByUser: attractedByUser,
  onAlreadyAttracted: alreadyStarted,
  linkPrefix: "Bot"
};

RefLib.track(tracks);

// first-time user bookkeeping & admin notification
if (!User.getProperty("UserDone")) {
  User.setProperty("UserDone", true, "boolean");
  var stat = Libs.ResourcesLib.anotherChatRes("status", "global");
  stat.add(1);
  Api.sendMessage({
    chat_id: 6321618547, // admin telegram id here
    text:
      "➕ <b>New User Notification</b> ➕\n\n👤<b>User:</b> <a href='tg://user?id=" +
      user.telegramid +
      "'>" +
      user.first_name +
      "</a> " +
      hh +
      "\n\n🆔<b> User ID :</b> <code>" +
      user.telegramid +
      "</code>\n\n🌝 <b>Total User's Count: " +
      stat.value() +
      "</b>",
    parse_mode: "html",
    disable_web_page_preview: true
  });
}

// broadcast list storage
var broadcast = Bot.getProperty("Broadcast") ? Bot.getProperty("Broadcast") : [];
if (!broadcast.includes(user.telegramid)) {
  broadcast.push(user.telegramid);
  Bot.setProperty("Broadcast", broadcast, "json");
  // optional debug:
  // Bot.sendMessage("*Done :* " + inspect(Bot.getProperty("Broadcast")));
}
