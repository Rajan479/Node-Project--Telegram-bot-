// t.me/crypto_current_price_bot

const axios = require('axios');
const { Telegraf } = require('telegraf');
require('dotenv').config();
const bot = new Telegraf(process.env.BOT_TOKEN);

async function fetch_price(){
    const response = await axios.get('https://api.coingecko.com/api/v3/simple/price', {
        params: {
        ids: "bitcoin,ethereum,dogecoin", // which coins
        vs_currencies: "usd,inr"  
        }
    });
    return response.data;
};

fetch_price();

bot.start(async (ctx) => {
    const user = ctx.from;
    console.log(user);
    ctx.reply(`Welcome to the new crypto price bot from Rajan, Please enter the crypto token/coin name (e.g. bitcoin, dogecoin, etc) and information about basic blockchain terminologies (e.g. define blockchain, define smartcontract)`)
});

bot.hears('bitcoin' , async (ctx) => { 
    const data = await fetch_price();
    ctx.reply("USD : " + data.bitcoin.usd + "        " + "INR : " + data.bitcoin.inr);
});

bot.hears('ethereum' , async (ctx) => { 
    const data = await fetch_price();
    ctx.reply("USD : " + data.ethereum.usd + "        " + "INR : " + data.ethereum.inr);
});

bot.hears('dogecoin' , async (ctx) => { 
    const data = await fetch_price();
    ctx.reply("USD : " + data.dogecoin.usd + "         " + "INR : " + data.dogecoin.inr);
});

bot.hears('define blockchain' , async (ctx) => { 
    const data = await fetch_price();
    ctx.reply("The blockchain is a distributed ledger with growing lists of records (blocks) that are securely linked together via cryptographic hashes.");
});

bot.hears('define smartcontract' , async (ctx) => { 
    const data = await fetch_price();
    ctx.reply("Smart contracts are self-executing programs on the blockchain that automatically carry out transactions when specific conditions are met, eliminating the need for a central authority or intermediary.");
});

bot.on('sticker', async (ctx) =>{
    ctx.reply("Thankyou to come here 👍");
});


bot.launch();