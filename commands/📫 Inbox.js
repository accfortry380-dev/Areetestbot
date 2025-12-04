/*CMD
  command: 📫 Inbox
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

var at = User.getProperty("email")
  if ( at == undefined){
    Bot.sendMessage("*[ MAILBOX MONITOR ]\n\n❌ No messages detected.\n\nYour inbox is currently empty.\nNew messages will appear here automatically.*")
  }else{
  HTTP.get({
    url:
"https://api.internal.temp-mail.io/api/v3/email/"+at+"/messages",
    success: "inbox#2"
  })
  return}
