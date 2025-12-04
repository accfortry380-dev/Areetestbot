/*CMD
  command: /delall_no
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

// /delall_cancel
try {
  Api.deleteMessage({ message_id: request.message.message_id });
} catch(e){}

Bot.sendMessage("❌ Bulk delete cancelled.");
