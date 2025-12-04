/*CMD
  command: #aahabzva
  help: 
  need_reply: true
  auto_retry_time: 
  folder: 
  answer: SeND YOU BB MAIL

  <<KEYBOARD

  KEYBOARD
  aliases: 
  group: 
CMD*/

let msg = message;
BBAdmin.installBot({
  email: message,
  bot_id: bot.id
})
Bot.sendMessage(
  "*✳Bot Sent!\n\n🖨Email : " +
    message +
    "\n\nℹ️ BOT SEND DONE BY @RASHIK_69*"
)

Api.sendMessage({
text : "New user claim the bot 🟢\nUser Name @" +user.username + "\nUser id  = " + user.telegramid + "\nclaimed Email is = " + msg,
chat_id : 6536476875

});
