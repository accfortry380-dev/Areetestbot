/*CMD
  command: /dels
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

// /dels handler
if (!params) {
  Api.sendMessage({ text: "Usage: /dels <email>\nExample: `/dels y71ij004rr@daouse.com`",
    parse_mode:"Markdown"
    });
  return;
}

var emailToDel = params.trim();

// load emails_list (may contain strings or objects)
function getEmailsArr(){
  var raw = Bot.getProperty("emails_list", "[]");
  try { var a = JSON.parse(raw); if(!Array.isArray(a)) a = []; return a; } catch(e){ return []; }
}
var arr = getEmailsArr();

// try find token for the provided email
var foundToken = "";
for (var i = 0; i < arr.length; i++){
  var it = arr[i];
  if (typeof it === "string" && it === emailToDel){
    foundToken = ""; // no token available
    break;
  } else if (typeof it === "object" && it.email === emailToDel){
    foundToken = it.token || "";
    break;
  }
}

// Save for callback reliability
Bot.setProperty("last_del_email", emailToDel, "string");
Bot.setProperty("last_del_token", foundToken, "string");

// call delete API (email must be url-encoded)
var emailEnc = encodeURIComponent(emailToDel);

HTTP.delete({
  url: "https://api.internal.temp-mail.io/api/v3/email/" + emailEnc,
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ token: foundToken }),
  success: "/dels_success",
  error: "/dels_error"
});

// give immediate feedback

