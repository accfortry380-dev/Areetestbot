/*CMD
  command: /del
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

// Command: del

/*
  Usage:
  /del email_here

  Example:
  /del test123@temp-mail.io
*/

var data = params;   // parameter after /del
if (!data) {
  Api.sendMessage({
    text:
      "⚠️ *Invalid usage*\n\n" +
      "Use:\n`/del email_here`",
    parse_mode: "Markdown"
  });
  return;
}

var emailToDelete = data.trim();

// Load user's email history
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

var list = getUserEmailsArr();

// Check if email exists
var index = list.indexOf(emailToDelete);

if (index === -1) {
  Api.sendMessage({
    text:
      "❌ *Email Not Found*\n\n" +
      "`" + emailToDelete + "` is not in your generated email list.",
    parse_mode: "Markdown"
  });
  return;
}

// Remove the email
list.splice(index, 1);
saveUserEmailsArr(list);

// If deleting the last used email, clean it
var lastEmail = User.getProperty("email");
if (lastEmail === emailToDelete) {
  User.setProperty("email", "", "string");
  User.setProperty("token", "", "string");
}

Api.sendMessage({
  text:
    "🗑 *Email Deleted Successfully*\n\n" +
    "`" + emailToDelete + "` has been removed from your history.\n" +
    "You now have *" + list.length + " / 50* emails.",
  parse_mode: "Markdown",
  disable_web_page_preview: true
});
