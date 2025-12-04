/*CMD
  command: /dels_success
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

// /dels_success (improved & robust)
var email = Bot.getProperty("last_del_email");
var token = Bot.getProperty("last_del_token");

// helper to remove from saved list (strings or objects)
function removeEmailLocally(emailToRemove){
  var raw = Bot.getProperty("emails_list", "[]");
  var arr;
  try { arr = JSON.parse(raw); if(!Array.isArray(arr)) arr = []; } catch(e){ arr = []; }
  var changed = false;
  for(var i = arr.length - 1; i >= 0; i--){
    var it = arr[i];
    if ((typeof it === "string" && it === emailToRemove) ||
        (typeof it === "object" && it.email === emailToRemove)) {
      arr.splice(i, 1);
      changed = true;
    }
  }
  if (changed) Bot.setProperty("emails_list", JSON.stringify(arr), "text");
  return changed;
}

// determine response
var apiMsg = ""; // friendly message for user
var isSuccess = false;
var treatAsLocalRemove = false;

if (typeof content === "undefined" || content === null || content === "") {
  // empty response — treat as success
  isSuccess = true;
  apiMsg = "✅ Deleted on server (no response body).";
} else {
  // try parse JSON
  try {
    var j = JSON.parse(content);
    // direct success keys
    if (j.ok === true || j.success === true || j.deleted === true || j.status === "ok") {
      isSuccess = true;
      apiMsg = "✅ Deleted on server.";
    } else if (j.message && typeof j.message === "string") {
      var low = j.message.toLowerCase();
      if (low.indexOf("email not exist") !== -1 || low.indexOf("email does not exist") !== -1) {
        // server says email not present — we'll remove locally anyway
        treatAsLocalRemove = true;
        apiMsg = "⚠️ Server: email not exist — removing locally.";
      } else {
        // other server message -> treat as failure
        apiMsg = "❌ Server response: " + j.message;
      }
    } else {
      // fallback: check textual content for delete word
      var txt = JSON.stringify(j).toLowerCase();
      if (txt.indexOf("delete") !== -1 && txt.indexOf("error") === -1) {
        isSuccess = true;
        apiMsg = "✅ Server indicates deletion.";
      } else {
        apiMsg = "❌ Server response: " + JSON.stringify(j);
      }
    }
  } catch(e) {
    // non-json content — treat as failure but show content for debug
    apiMsg = "❌ Unexpected response: " + content;
  }
}

// apply result
if (isSuccess) {
  // remove locally, increment counter, clear user props if needed
  var removed = removeEmailLocally(email);
  var ms = Libs.ResourcesLib.anotherChatRes("ms", "global");
  ms.add(1);
  try {
    var owner = User.getProperty("email");
    if (owner && owner === email) {
      User.setProperty("email", "", "string");
      User.setProperty("token", "", "string");
    }
  } catch(e){}
  // notify user
  Api.sendMessage({
    text: apiMsg + "\n✅ Removed: " + email + (removed ? "\n(Local list updated)" : "\n(Was not found locally)"),
    disable_web_page_preview: true
  });
  // try delete original inline message
  try { Api.deleteMessage({ message_id: request.message.message_id }); } catch(e){}
  return;
}

if (treatAsLocalRemove) {
  var removed2 = removeEmailLocally(email);
  var ms2 = Libs.ResourcesLib.anotherChatRes("ms", "global");
  ms2.add(1);
  Api.sendMessage({
  text: "✅ Email deleted",
});
  try { Api.deleteMessage({ message_id: request.message.message_id }); } catch(e){}
  return;
}

// else final failure
Api.sendMessage({
  text: "❌ Delete failed. Response: " + (content || "empty"),
  disable_web_page_preview: true
});
