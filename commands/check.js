/*CMD
  command: check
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

var user = options.result.status
if ((user == "member") | (user == "administrator") | (user == "creator")) {
  User.setProperty("userStatus", user, "string")
  Bot.sendMessage("*✅ Thanks for Join in our channel*")
  Bot.runCommand("temp")
}

if (user == "left") {
  Bot.sendMessage("*⚠️  Please join Your channel*")
}
//don't try to remove headline
