/*CMD
  command: /delall_yes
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

// Command: delall   (or /delall)

/*
  This command:
  - Clears user's email history (emails_history)
  - Clears last saved email + token
  - Effectively resets their 50-email limit
*/

function clearUserEmails() {
  // Clear email history list
  User.setProperty("emails_history", "[]", "text");

  // Optionally clear last email and token
  User.setProperty("email", "", "string");
  User.setProperty("token", "", "string");
}

var raw = User.getProperty("emails_history", "[]");
var count = 0;

try {
  var arr = JSON.parse(raw);
  if (Array.isArray(arr)) {
    count = arr.length;
  }
} catch (e) {
  count = 0;
}

// If user has no emails
if (count === 0) {
  Api.sendMessage({
    text:
      "🗑 *Delete All Emails*\n\n" +
      "You don't have any saved temporary emails to delete.",
    parse_mode: "Markdown"
  });
  return;
}

// Clear all
clearUserEmails();

Api.sendMessage({
  text:
    "🗑 *All Emails Deleted*\n\n" +
    "All your saved temporary emails have been removed.\n" +
    "You can now generate up to *50 new emails* again.",
  parse_mode: "Markdown"
});
