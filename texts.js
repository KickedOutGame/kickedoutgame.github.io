// One country a day. He texts you, you work out where he is.
// at:    the country's three-letter code from map.js
// host:  which animal throws him out (HOST in art.js)
// plate: color of the food
// t:     five texts, hardest first. Each is [what he texts, what he should have known, source]. The fifth should nearly give it away.
//        Never name the country, its people, its language or its capital before the fifth, and not even then.
const TEXTS=[
{at:'FRA',host:'rooster',plate:'#ffe27a',t:[
 ['they keep staring at my lap because thats where my claws are. where else would i put them','Hands stay where people can see them, resting on the edge of the table.','https://theculturetrip.com/france/articles/food-etiquette-surviving-french-dinner'],
 ['i put my bread on my plate like a normal person. he picked it up and put it on the tablecloth','Bread goes right on the tablecloth.','https://www.italki.com/en/blog/french-customs-and-culture'],
 ['asked what time it is and he said depends which island. this place has TWELVE time zones','Counting its islands, it has twelve time zones, more than anywhere.','https://en.wikipedia.org/wiki/List_of_time_zones_by_country'],
 ['i cut up my salad and he had to go stand in the kitchen for a minute','You fold a big leaf up with your fork. You don\'t cut it.','https://snippetsofparis.com/?p=3467'],
 ['ok big clue. i can see the eiffel tower from this trash can','The Eiffel Tower.','https://en.wikipedia.org/wiki/Eiffel_Tower']]},
{at:'ITA',host:'wolf',plate:'#ffd23f',t:[
 ['they gave me red underwear and a bowl of lentils for new years. nobody will tell me why','Red underwear and lentils are for luck in the new year.','https://en.wikipedia.org/wiki/New_Year%27s_Eve'],
 ['its 10 at night so i asked for a cappuccino. he told the whole kitchen','Cappuccino is a morning drink. After dinner it\'s espresso.','https://www.idealista.it/en/news/node/178629'],
 ['i put cheese on my clams and his grandma got up and left the room','Seafood pasta doesn\'t get cheese.','https://www.frommers.com/slideshows/848183-9-italian-food-rules-to-follow-plus-1-to-break'],
 ['then i cut my spaghetti with a knife. he put his own fork down so he could watch','You twirl it on your fork.','https://www.gourmettraveller.com.au/dining-out/culture/italian-dining-etiquette-21304/'],
 ['funny thing is this country is shaped like a boot and thats also how i left the restaurant','It really is shaped like a boot.','https://en.wikipedia.org/wiki/Geography_of_Italy']]},
{at:'JPN',host:'crane',plate:'#d9822b',t:[
 ['its new years eve and somebody keeps ringing a bell. hes on like 90. he says it has to be 108','Temple bells ring 108 times on New Year\'s Eve.','https://en.wikipedia.org/wiki/New_Year%27s_Eve'],
 ['i left a tip and they chased me down the street. i thought i was getting robbed. they were giving it back','There\'s no tipping. Saying thank you is plenty.','https://culturalatlas.sbs.com.au/articles/4813d1ba-1290-47df-8a52-4b5454def8df'],
 ['wore my shoes in his house. he just looked at my feet. all of them','Shoes come off by the door.','https://culturalatlas.sbs.com.au/articles/4813d1ba-1290-47df-8a52-4b5454def8df'],
 ['i stuck my chopsticks standing up in the rice. apparently thats how you do it for dead people','That\'s how rice is offered to the dead. Use the little rest.','https://www.jal.co.jp/at/en/guide-to-japan/plan-your-trip/tips/what-to-know-when-dining-in-japan.html'],
 ['im sitting on the curb with my ramen looking at mount fuji. its honestly really pretty','Mount Fuji.','https://en.wikipedia.org/wiki/Mount_Fuji']]},
{at:'ETH',host:'lion',plate:'#b98b55',t:[
 ['i said happy new year to everybody and they looked at me weird. theirs was in september','New Year usually falls on September 11 here.','https://en.wikipedia.org/wiki/Ethiopian_calendar'],
 ['asked her what month it is and she said well theres thirteen of them','The calendar has thirteen months. The last one is five or six days long.','https://en.wikipedia.org/wiki/Ethiopian_calendar'],
 ['had one coffee and got up to leave. there are THREE rounds and she roasted the beans in front of me','You stay for all three. The last one is a blessing.','https://www.going.com/guides/ethiopian-coffee'],
 ['we were all eating off one big plate and i went in with my left claw. it got so quiet','Right hand only.','https://culturalatlas.sbs.com.au/ethiopian-culture/ethiopian-culture-etiquette'],
 ['the bread was injera and i had like nine pieces. i miss it already','Injera is the bread you pick everything up with.','https://culturalatlas.sbs.com.au/ethiopian-culture/ethiopian-culture-etiquette']]},
{at:'MEX',host:'axolotl',plate:'#f5c542',t:[
 ['some guy i dont know walked by and told me to enjoy my food. i said what do you want','People say "\u00a1Provecho!" to total strangers. You say gracias.','https://www.mashed.com/2217851/rules-american-tourists-break-dining-mexico/'],
 ['we finished eating two hours ago and nobody has gotten up. so i left. now theyre definitely talking about me','Sitting and talking after a meal is called sobremesa.','https://mexiconewsdaily.com/culture/the-etiquette-of-the-sobremesa-mexicos-after-dinner-artform'],
 ['the guy who threw me out is an axolotl. he says his family only lives in lakes around here','Wild axolotls only live near this country\'s capital.','https://en.wikipedia.org/wiki/Axolotl'],
 ['theres an eagle on the flag and its eating a snake. id like to be on whatever team the eagle is on','An eagle on a cactus with a snake.','https://en.wikipedia.org/wiki/Flag_of_Mexico'],
 ['i ate a taco with a fork. in front of her whole family','You pick a taco up.','https://www.mashed.com/473272/why-you-should-never-use-any-utensils-to-eat-tacos-in-mexico']]},
{at:'KOR',host:'tiger',plate:'#8a3b22',t:[
 ['started eating and everybody stopped talking. grandpa hadnt picked up his spoon yet','The oldest person starts.','https://www.foodrepublic.com/1456676/south-korea-dining-etiquette-rule/'],
 ['an older guy poured me a drink so i looked him right in the eyes and drank it. wrong','You turn your head away to drink with someone older.','https://overseas.mofa.go.kr/no-en/brd/m_21237/view.do?seq=111'],
 ['i picked up my rice bowl and he reached over and put it back on the table','The bowl stays down and you use a spoon.','https://insidetravelgroup.foleon.com/south-korea/dining-guide/etiquette-dos-donts'],
 ['theres a grill built into the table. i put my claw on it. i of all people should know better','Barbecue is cooked at the table.','https://en.wikipedia.org/wiki/Korean_barbecue'],
 ['there was kimchi at every single meal. also im in the south one','Kimchi comes with nearly everything.','https://en.wikipedia.org/wiki/Kimchi']]},
{at:'GEO',host:'dog',plate:'#f5ead0',t:[
 ['i toasted everybody with my beer. turns out you do that to your enemies','There\'s an old superstition about beer. Friends get wine.','https://www.nationalgeographic.com/travel/destinations/asia/georgia/partner-content-georgian-feast-things-to-know/'],
 ['one guy is in charge of ALL the toasts. i did one without asking. he sat down','Only the toastmaster gives toasts, unless he hands it to you.','https://www.inyourpocket.com/georgia/tbilisi/articles/Drinking-in-Georgia'],
 ['i cant read a single sign here. they have their own alphabet, 33 letters, and none of them are mine','It has its own alphabet with 33 letters.','https://en.wikipedia.org/wiki/Georgian_scripts'],
 ['they said theyve been making wine here for 8000 years and i said it tastes like it. i meant it nice','People have made wine here for at least 8,000 years.','https://en.wikipedia.org/wiki/Georgian_wine'],
 ['i told my mom where i am and she said oh is it hot in atlanta','Same name, very different place.','https://en.wikipedia.org/wiki/Georgia_(country)']]},
{at:'THA',host:'elephant',plate:'#f0a22e',t:[
 ['six dishes came out and i took a big pile of everything. now theres none','You take a little, eat it and go back.','https://thethaiger.com/guides/learn-how-to-eat-like-a-local-thai-table-manner'],
 ['their alphabet has 44 consonants. two of them are retired. good for them','It has 44, and two aren\'t used anymore.','https://en.wikipedia.org/wiki/Thai_script'],
 ['ive been eating off my fork all night. its only for pushing food onto the spoon','The fork pushes and the spoon goes in your mouth.','https://culinarylore.com/food-culture:thai-table-manners-great-info/'],
 ['we were on the floor and my feet were pointing at her. all eight. thats about the rudest thing you can do here','Feet get tucked away, never pointed at anyone.','https://culturalatlas.sbs.com.au/thai-culture/thai-culture-etiquette'],
 ['an elephant threw me into a tuk tuk. im going to bangkok i guess','Bangkok.','https://en.wikipedia.org/wiki/Bangkok']]},
{at:'MAR',host:'horse',plate:'#d9582b',t:[
 ['there was a pile of shoes by the door and i walked right past it onto the nice carpet','Shoes come off before the carpet.','https://www.journeybeyondtravel.com/blog/visiting-a-home-in-morocco-tips.html'],
 ['we all ate out of one big pot and i reached over and took somebodys chicken','You eat from the part in front of you.','https://www.roughguides.com/morocco/culture-etiquette/'],
 ['he brought out mint tea and i said no thanks im full. you do not say no to the tea','The tea is how they welcome you.','https://www.gadventures.com/blog/mint-tea-morocco/'],
 ['theres nine miles of water and then spain. im on the not spain side','At the narrowest point it\'s about nine miles across.','https://en.wikipedia.org/wiki/Strait_of_Gibraltar'],
 ['the pot with the pointy lid is called a tagine. was called. i broke it','A tagine.','https://en.wikipedia.org/wiki/Tajine']]},
{at:'NLD',host:'cow',plate:'#e8b04a',t:[
 ['its her birthday so i congratulated her. turns out i was supposed to congratulate everybody else in the room too','At a birthday party you congratulate everyone, not just the person whose birthday it is.','https://dutchreview.com/culture/dutch-birthday-traditions/'],
 ['they put chocolate sprinkles on bread for breakfast. you need butter so they stick. everybody looked at my head','Hagelslag goes on buttered bread, for breakfast or lunch.','https://en.wikipedia.org/wiki/Hagelslag'],
 ['i stopped on the red path to look at a duck and like forty bikes rang their bells at me','The red path is usually the bike lane. Stay off it on foot.','https://dutchreview.com/expat/walking-in-amsterdam-tourist-tips'],
 ['a quarter of this country is lower than the sea. everybody is so calm about it','About 26 percent of the land is below sea level.','https://www.expatica.com/nl/about/basics/30-interesting-facts-about-the-netherlands-108857/'],
 ['a cow threw me into some tulips and now im looking up at a windmill. ok i think i know this one','It grows more tulip bulbs than any other country, and windmills helped drain the land for over 600 years.','https://kids.nationalgeographic.com/geography/countries/article/netherlands']]},
{at:'NZL',host:'kiwi',plate:'#9ccf6a',t:[
 ['they said bring a plate so i brought a plate. it was supposed to have food on it','"Bring a plate" means bring some food to share.','https://www.live-work.immigration.govt.nz/live-in-new-zealand/tips-for-settling-in/customs-communication'],
 ['i sat up on the table to tell a story. you do not sit where the food goes. she moved the potatoes','In M\u0101ori custom you don\'t sit on tables, especially ones used for food.','https://www.wgtn.ac.nz/maori-hub/rauemi/tikanga-tips'],
 ['she said dinner was buried in the yard so i said im sorry for your loss','A h\u0101ng\u012b is food cooked over hot stones in a pit covered with earth. It\'s made for big occasions.','https://en.wikipedia.org/wiki/H%C4%81ng%C4%AB'],
 ['theres like four sheep for every person here. nobody has introduced me to mine','There were about 4.5 sheep per person in 2024.','https://www.rnz.co.nz/news/top/560252/gap-between-people-and-sheep-rapidly-closing'],
 ['a kiwi threw me out. the bird not the fruit. i landed over by the hobbit houses','The hobbit village from The Lord of the Rings was built on a farm here, and people still visit it.','https://teara.govt.nz/node/107804']]},
];
// What he does when you guess one of these and it's the wrong country. Finishes "you said ___ so i".
const TRIED={FRA:'put my bread right on the tablecloth',ITA:'ordered an espresso',JPN:'put my shoes by the door and didnt tip',ETH:'asked for two more coffees',MEX:'said provecho to a stranger',KOR:'waited for the oldest guy to eat first',GEO:'held my glass up for eleven minutes',THA:'tucked all my feet in',MAR:'said yes to more tea',NLD:'congratulated everybody in the room',NZL:'brought a plate with food on it'};
