const {Telegraf}=require('telegraf')
let dotenv=require('dotenv')
dotenv.config()
let bot= new Telegraf(process.env.TOKEN)
bot.start((ctx)=>{
    ctx.reply('Hi,there im a superman counsellor bot')
})
bot.command('location',(ctx)=>{
    ctx.replyWithLocation(10.82696,77.0601)
    ctx.addStickerToSet
})
bot.launch();
console.log("Bot is started....")