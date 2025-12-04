/*CMD
  command: /hm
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

// /del_email_cb

// Load email/token saved earlier
var email = Bot.getProperty("last_del_email");
var token = Bot.getProperty("last_del_token");

// remove email from list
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

// Assume success (temp-mail delete API)
var removed = removeEmail(email);

// UI
Api.answerCallbackQuery({
  callback_query_id: request.id,
  text: "✅ Email deleted",
  show_alert: true
});

// increment delete counter
var ms = Libs.ResourcesLib.anotherChatRes("ms", "global");
ms.add(1);

// remove old user mailbox if matches
if (User.getProperty("email") === email){
  User.setProperty("email", "", "string");
  User.setProperty("token", "", "string");
}

// remove message
try {
  Api.deleteMessage({ message_id: request.message.message_id });
} catch(e){}

// ✅ IMPORTANT:
// Ekhane kono new email generate koro na
// kono Bot.run("/gen_email") / "/hm" / etc ekhane thakbe na
