/*CMD
  command: /panel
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

// Handler name: /panel

// global counters
var m = Libs.ResourcesLib.anotherChatRes("m", "global");
var ms = Libs.ResourcesLib.anotherChatRes("ms", "global");

var generated = m.value();
var deleted = ms.value();

// stats box
var stats =
"📊 BOT LIVE STATS\n" +
"────────────────────────\n" +
"⚙️ Generated : " + generated + "\n" +
"🗑 Deleted   : " + deleted;

//Bot.sendMessage(stats);

// load emails list
var raw = Bot.getProperty("emails_list", "[]");
var arr;
try {
  arr = JSON.parse(raw);
  if (!Array.isArray(arr)) arr = [];
} catch(e){
  arr = [];
}

// show emails
if (!arr.length){
  Bot.sendMessage("Generated emails (latest first):\n\n— none yet —");
} else {
  var msg = "Generated emails (latest first):\n\n";
  for (var i = 0; i < arr.length; i++){
    msg += (i + 1) + ". " + arr[i] + "\n";
  }

  msg +=
    "\nTo delete a mailbox, press the *🗑 Delete* button under its message.\n" +
    "Or use: `/del <email> <token>` (from button).";

  Bot.sendMessage(msg, { parse_mode: "Markdown" });
}
