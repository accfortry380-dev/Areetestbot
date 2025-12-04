/*CMD
  command: 📧 Generate
  help: 
  need_reply: false
  auto_retry_time: 
  folder: 

  <<ANSWER

  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: /newm
  group: 
CMD*/

// Command: 📧 Generate

var maxUserEmails = 50;

// Load user email history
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

var emailsArr = getUserEmailsArr();

// Block generation if user already created 50 emails
if (emailsArr.length >= maxUserEmails) {
  Api.sendMessage({
    text:
      "⚠️ *Limit Reached*\n\n" +
      "You have already created *" + maxUserEmails + "* temporary emails.\n" +
      "New email generation is not allowed.\n\n" +
      "Use your existing generated emails.",
    parse_mode: "Markdown"
  });
  return;
}

// Normal generation
HTTP.post({
  url: "https://api.internal.temp-mail.io/api/v3/email/new",
  body: { min_name_length: 10, max_name_length: 10 },
  success: "gen#2",
  error: "/hm_error"
});
