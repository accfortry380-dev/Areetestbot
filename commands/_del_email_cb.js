/*CMD
  command: /del_email_cb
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

// Handler name: /del_email_cb
// Called by HTTP.delete success from /del

// Load email/token saved earlier per-user
var email = User.getProperty("last_del_email");
var token = User.getProperty("last_del_token");

// Safety
if (!email) { email = ""; }

// remove email from Bot property list (global list)
function removeEmail(emailToRemove){
  var raw = Bot.getProperty("emails_list", "[]");
  var arr;
  try {
    arr = JSON.parse(raw);
    if (!Array.isArray(arr)) arr = [];
  } catch(e){
    arr = [];
  }

  var idx = arr.indexOf(emailToRemove);
  if(idx !== -1){
    arr.splice(idx, 1);
    Bot.setProperty("emails_list", JSON.stringify(arr), "text");
    return true;
  }
  return false;
}

if (email) { removeEmail(email); }

// increment delete counter
var ms = Libs.ResourcesLib.anotherChatRes("ms", "global");
ms.add(1);

// clear user's saved mailbox if it matches
if (User.getProperty("email") === email){
  User.setProperty("email", "", "string");
  User.setProperty("token", "", "string");
}

// clear last_del_* for this user
User.setProperty("last_del_email", "", "string");
User.setProperty("last_del_token", "", "string");

// Notify user
Bot.sendMessage("✅ Email deleted:\n`" + email + "`", {
  parse_mode: "Markdown"
});

// OPTIONAL: show updated stats (still no generate)
Bot.run({ command: "/stats" });
