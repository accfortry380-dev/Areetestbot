/*CMD
  command: gen#2
  help: 
  need_reply: false
  auto_retry_time: 
  folder: 

  <<ANSWER

  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: 
  group: 
CMD*/

// Command: gen#2

var result = JSON.parse(content);
var c1 = result.email;   // email
var c2 = result.token;   // token

// WebApp inbox URL
var url =
  "https://temp-mail.io/en/email/" + c1 + "/token/" + c2 +
  "?utm_campaign=TempMailBot&utm_content=email_info&utm_medium=organic&utm_source=telegram-bot";

// Global counter
var m = Libs.ResourcesLib.anotherChatRes("m", "global");
m.add(1);

// Inline keyboard
var btn = [
  [{ text: "🌐 View Inbox (WebApp)", web_app: { url: url } }],
  [{ text: "🗑 Delete", callback_data: "/del " + c1 + " " + c2 }]
];

// Message
var text =
"╭─────────────────────────╮\n" +
"│        📬 TEMPORARY EMAIL READY\n" +
"├─────────────────────────\n" +
"│ Your instant email is ready.\n" +
"╰─────────────────────────╯\n\n" +
"*📧 Email:*\n`" + c1 + "`\n\n" +
"*🔑 Token:*\n`" + c2 + "`\n\n" +
"• 100% Private – No personal data stored\n" +
"• Auto-refresh inbox\n" +
"• Perfect for OTP / Testing / Signups";

// --- BOT GLOBAL LIST (max 50) ---
var maxKeep = 50;

function getEmailsArr() {
  var raw = Bot.getProperty("emails_list", "[]");
  try {
    var a = JSON.parse(raw);
    if (!Array.isArray(a)) a = [];
    return a;
  } catch (e) {
    return [];
  }
}

function saveEmailsArr(arr) {
  Bot.setProperty("emails_list", JSON.stringify(arr), "text");
}

var emailsArr = getEmailsArr();
emailsArr.unshift(c1);
if (emailsArr.length > maxKeep) emailsArr = emailsArr.slice(0, maxKeep);
saveEmailsArr(emailsArr);

// --- USER EMAIL HISTORY (max 50) ---
function getUserEmailsArr() {
  var raw = User.getProperty("emails_history", "[]");
  try {
    var a = JSON.parse(raw);
    if (!Array.isArray(a)) a = [];
    return a;
  } catch (e) {
    return [];
  }
}

function saveUserEmailsArr(arr) {
  User.setProperty("emails_history", JSON.stringify(arr), "text");
}

var uArr = getUserEmailsArr();
uArr.unshift(c1);
if (uArr.length > maxKeep) uArr = uArr.slice(0, maxKeep);
saveUserEmailsArr(uArr);

// Send message
Api.sendMessage({
  text: text,
  parse_mode: "Markdown",
  disable_web_page_preview: true,
  reply_markup: { inline_keyboard: btn }
});

// Save last email/token
User.setProperty("email", c1, "string");
User.setProperty("token", c2, "string");
