/*CMD
  command: /delall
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

// /delall command

var msg = 
"⚠️ *Are you sure you want to delete ALL saved emails?*\n\n" +
"Once deleted, they cannot be recovered.";

Api.sendMessage({
  text: msg,
  parse_mode: "Markdown",
  reply_markup: JSON.stringify({
    inline_keyboard: [
      [ { text: "🗑 YES, Delete All", callback_data: "/delall_yes" } ],
      [ { text: "❌ No, Cancel", callback_data: "/delall_no" } ]
    ]
  })
});
