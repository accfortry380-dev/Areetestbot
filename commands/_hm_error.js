/*CMD
  command: /hm_error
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

// /hm_error  – HTTP error callback

var info = "❌ HTTP Error.\n";
info += "Status: " + http_status + "\n";
if (content) {
  info += "Response: " + content;
}

Bot.sendMessage(info);
