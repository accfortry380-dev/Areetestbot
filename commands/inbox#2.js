/*CMD
  command: inbox#2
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

if (content.length < 8) {
  Bot.sendMessage("*[ ✉️ MAILBOX MONITOR ]\n\n❌ No messages detected.\n\nYour inbox is currently empty.\nNew messages will appear here automatically.*")
  return
}

var result = JSON.parse(content)
var btcc = result
for (var ii in btcc) {
  var fr = btcc[ii].from
  var id = btcc[ii].id
  var sub = btcc[ii].subject
  var dt = btcc[ii].body_text
  var to = btcc[ii].to
//  var fl = btcc[ii].attachments
var eg = parseFloat(ii) + parseInt(1)
 

var btn = [{ title: "🌐 View Message In Browser ( temp-mail.io )", url: "https://temp-mail.io/en/message/"+id+"" }]
  Bot.sendInlineKeyboard(btn,
    "*📬 Inbox #"+eg +"*\n*🆔️ Id : "+id+"*\n*✈ To : "+to+"*\n*🔰 Subject : " + sub + "*\n*📌 From : " + fr + "*\n*💬 Message : " + dt +"*"
  )}
