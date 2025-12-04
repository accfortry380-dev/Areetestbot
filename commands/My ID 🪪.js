/*CMD
  command: My ID 🪪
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

// Command: st

var maxUserEmails = 50;

// Load user list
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

var list = getUserEmailsArr();
var count = list.length;
var left = maxUserEmails - count;

// If user has no history
if (count === 0) {
  Api.sendMessage({
    text:
      "📊 *Your TempMail Stats*\n\n" +
      "You haven't generated any temporary email yet.\n\n" +
      "Use the *📧 Generate* button to create your first email.",
    parse_mode: "Markdown"
  });
  return;
}

// Build list
var listText = "";
for (var i = 0; i < list.length; i++) {
  listText += (i + 1) + ". `" + list[i] + "`\n";
}

var msg =
  "📊 *Your TempMail Stats*\n\n" +
  "*Total generated:* " + count + " / " + maxUserEmails + "\n" +
  "*Remaining:* " + left + "\n\n" +
  "*Generated emails:*\n" + listText +
  "\n\n*If you want to delete an email, use the 🗑Delete button under its message.\nOr delete single emails:* `/del {mail}`";

// Inline keyboard (delete all)
var buttons = {
  inline_keyboard: [
    [
      { text: "🗑 Delete All Emails", callback_data: "/delall" }
    ]
  ]
};

Api.sendMessage({
  text: msg,
  parse_mode: "Markdown",
  disable_web_page_preview: true,
  reply_markup: buttons
});
