// One trip a day, from December 29, 2026. Add new days at the end. After the last one it starts again from the first.
// map:    q a clue, pic a drawing in art.js, at the country codes that count (map.js), fact, src
// say:    lang, at, q the saying word for word, pic, a [right meaning, wrong, wrong], fact, src
// table:  [country id in dinners.js, which moment 0 to 3]
// hello:  three [greeting, language, country code, how it sounds if it isn't in our alphabet]
// number: q, pic, one (a drawing of a single one, for the pile, if pic shows several), min, max, n the answer, at, fact, src
// Never add a question without a page that backs it.
const HELLO_SRC='https://www.fluentu.com/blog/learn/how-to-say-hello-in-different-languages/',SAY_SRC='https://blog.ted.com/40-idioms-that-cant-be-translated-literally/',W='https://en.wikipedia.org/wiki/';
const DAYS=[
{map:{q:'Where do Panama hats come from?',pic:'hat',at:['ECU'],fact:'Ecuador! They got shipped out through Panama, so that\'s the name everybody used.',src:W+'Panama_hat'},
 say:{lang:'Swedish',at:'SWE',q:'There\'s no cow on the ice.',pic:'cow',a:['Relax, there\'s no rush','We\'re out of milk','It\'s too cold to go out'],fact:'If your cow isn\'t out on the ice, you\'ve got nothing to worry about.',src:SAY_SRC},
 table:['korea',0],hello:[['Γειά σου','Greek','GRC','ya sou'],['สวัสดี','Thai','THA','sawasdee'],['नमस्ते','Hindi','IND','namaste']],
 number:{q:'On New Year\'s Eve, how many times do temple bells ring in Japan?',pic:'bell',min:1,max:365,n:108,at:'JPN',fact:'108 times. It\'s one for each of the troubles that lead people astray.',src:W+'New_Year%27s_Eve'}},
{map:{q:'Where do people jump off chairs at midnight on New Year\'s Eve?',pic:'chair',at:['DNK'],fact:'Denmark. They stand on a chair and jump off it into the new year.',src:W+'New_Year%27s_Eve'},
 say:{lang:'Japanese',at:'JPN',q:'She\'s wearing a cat on her head.',pic:'cathead',a:['She\'s hiding what she\'s really like','She\'s having a bad hair day','She loves attention'],fact:'It\'s for somebody who acts a lot sweeter than they are.',src:SAY_SRC},
 table:['italy',3],hello:[['ሰላም','Amharic','ETH','selam'],['გამარჯობა','Georgian','GEO','gamarjoba'],['שלום','Hebrew','ISR','shalom']],
 number:{q:'At midnight on New Year\'s Eve in Spain, how many grapes do you eat?',pic:'grapes',one:'grape',min:1,max:50,n:12,at:'ESP',fact:'Twelve, one every time the clock strikes. It\'s harder than it sounds.',src:W+'New_Year%27s_Eve'}},
{map:{q:'Where do people wear red underwear and eat lentils on New Year\'s Eve?',pic:'undies',at:['ITA'],fact:'Italy. You\'re also supposed to eat a spoonful of lentils every time the bell rings.',src:W+'New_Year%27s_Eve'},
 say:{lang:'Polish',at:'POL',q:'Did you fall off a Christmas tree?',pic:'xmas',a:['How do you not know that?','Are you okay?','You look fancy'],fact:'You say it to somebody who has no idea what\'s been going on.',src:SAY_SRC},
 table:['mexico',3],hello:[['Aloha','Hawaiian','USA'],['Hujambo','Swahili','KEN'],['Merhaba','Turkish','TUR']],
 number:{q:'How many languages are spoken in Papua New Guinea?',pic:'talk',min:1,max:1000,n:840,at:'PNG',fact:'Around 840, which is more than any other country. I speak one.',src:W+'Languages_of_Papua_New_Guinea'}},
{map:{q:'On New Year\'s, where does the first person through your door bring you a present?',pic:'gift',at:['GBR'],fact:'Scotland. They call it first-footing.',src:W+'New_Year%27s_Eve'},
 say:{lang:'Portuguese',at:'PRT',q:'I had to pay the duck.',pic:'payduck',a:['I took the blame for it','I paid way too much','I fed everybody'],fact:'You got blamed for something you didn\'t do, and you paid for it anyway.',src:SAY_SRC},
 table:['japan',1],hello:[['Привет','Russian','RUS','privet'],['مرحبا','Arabic','EGY','marhaba'],['வணக்கம்','Tamil','LKA','vanakkam']],
 number:{q:'How many official languages does Bolivia have?',pic:'talk',min:1,max:150,n:37,at:'BOL',fact:'37. That\'s Spanish plus 36 Indigenous languages.',src:W+'Languages_of_Bolivia'}},
{map:{q:'Where does kiwi fruit come from originally?',pic:'kiwi',at:['CHN'],fact:'China. New Zealand started growing them and came up with the name.',src:W+'Kiwifruit'},
 say:{lang:'Latvian',at:'LVA',q:'He\'s blowing little ducks.',pic:'ducklings',a:['He\'s talking nonsense','He\'s daydreaming','He\'s playing the flute'],fact:'You say it when somebody\'s talking nonsense, or just plain lying.',src:SAY_SRC},
 table:['morocco',1],hello:[['ᎣᏏᏲ','Cherokee','USA','osiyo'],['Բարև','Armenian','ARM','barev'],['សួស្តី','Khmer','KHM','suosdey']],
 number:{q:'How many strings are on a kora, the West African harp?',pic:'kora',one:'string',min:1,max:60,n:21,at:'GMB',fact:'21, and you play the whole thing with your thumbs and two fingers.',src:W+'Kora_(instrument)'}},
{map:{q:'Where was Hawaiian pizza invented?',pic:'pizza',at:['CAN'],fact:'Canada. The guy who came up with it was born in Greece.',src:W+'Hawaiian_pizza'},
 say:{lang:'German',at:'DEU',q:'Do you have tomatoes on your eyes?',pic:'tomatoeyes',a:['You\'re missing the obvious','You look exhausted','You\'re blushing'],fact:'It\'s for when something\'s right in front of you and you still can\'t see it.',src:SAY_SRC},
 table:['france',3],hello:[['Kia ora','Māori','NZL'],['Sut mae','Welsh','GBR'],['Hei','Finnish','FIN']],
 number:{q:'China is about as wide as the United States. How many time zones does it have?',pic:'clock',min:1,max:12,n:1,at:'CHN',fact:'Just one for the entire country. Out west the sun comes up really late.',src:W+'List_of_time_zones_by_country'}},
{map:{q:'Where is a coin baked into the New Year\'s cake?',pic:'coincake',at:['GRC'],fact:'Greece. If the coin\'s in your slice you get good luck all year.',src:W+'New_Year%27s_Eve'},
 say:{lang:'Swedish',at:'SWE',q:'He slid in on a shrimp sandwich.',pic:'shrimpwich',a:['He had it easy','He made a mess','He was late to dinner'],fact:'It means he got there without really working for it. I don\'t love the shrimp part.',src:SAY_SRC},
 table:['thailand',0],hello:[['你好','Mandarin','CHN','ni hao'],['こんにちは','Japanese','JPN','konnichiwa'],['안녕하세요','Korean','KOR','annyeonghaseyo']],
 number:{q:'How many letters are in the Georgian alphabet?',pic:'letters',min:10,max:100,n:33,at:'GEO',fact:'33. They used to have five more.',src:W+'Georgian_scripts'}},
{map:{q:'Thirteen pranksters show up here before Christmas, and one of them just slams doors. Where?',pic:'door',at:['ISL'],fact:'Iceland. They\'re called the Yule Lads, and another one of them steals yogurt.',src:W+'Yule_Lads'},
 say:{lang:'Dutch',at:'NLD',q:'I got it for an apple and an egg.',pic:'appleegg',a:['It was really cheap','I traded for it','I got ripped off'],fact:'You got it for next to nothing.',src:SAY_SRC},
 table:['georgia',0],hello:[['Cześć','Polish','POL'],['Szia','Hungarian','HUN'],['Xin chào','Vietnamese','VNM']],
 number:{q:'How many consonants are in the Thai alphabet?',pic:'letters',min:10,max:120,n:44,at:'THA',fact:'44, but two of them don\'t get used anymore.',src:W+'Thai_script'}},
{map:{q:'Where do people set out twelve round fruits for New Year\'s?',pic:'fruits',at:['PHL'],fact:'The Philippines. The kids jump up and down at midnight, too.',src:W+'New_Year%27s_Eve'},
 say:{lang:'French',at:'FRA',q:'The carrots are cooked.',pic:'carrots',a:['It\'s too late to change it','Dinner\'s ready','Everything went perfectly'],fact:'It\'s done, you can\'t fix it now. Same as you can\'t uncook a carrot.',src:SAY_SRC},
 table:['japan',3],hello:[['Sawubona','Zulu','ZAF'],['Kaixo','Basque','ESP'],['Salama','Malagasy','MDG']],
 number:{q:'How many months are in the Ethiopian calendar?',pic:'calendar',min:1,max:16,n:13,at:'ETH',fact:'13. The last one\'s only five or six days long.',src:W+'Ethiopian_calendar'}},
{map:{q:'In Denmark, a Danish gets its name from some other country\'s capital. Which country?',pic:'pastry',at:['AUT'],fact:'Austria. In Denmark they call it Viennese bread.',src:W+'Danish_pastry'},
 say:{lang:'Polish',at:'POL',q:'Did an elephant step on your ear?',pic:'ear',a:['You can\'t carry a tune','You never listen','You slept in'],fact:'It\'s what you say about somebody who can\'t sing. I\'ve heard it before.',src:SAY_SRC},
 table:['ethiopia',3],hello:[['Tere','Estonian','EST'],['Halló','Icelandic','ISL'],['Kamusta','Filipino','PHL']],
 number:{q:'Counting its islands, how many time zones does France have?',pic:'clock',min:1,max:40,n:12,at:'FRA',fact:'12, because of all the islands. No other country has that many.',src:W+'List_of_time_zones_by_country'}},
];
