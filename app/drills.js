// New sentences for the listening drill (Listen › New sentences): things the learner has never heard,
// built only from words they already know. Not taught anywhere else, not on a review schedule.
// One set per unit, unlocked when that unit's words have been learned. The sentences in a set are close
// to each other on purpose: the wrong answers offered for one are the meanings of the others.
//   [Amharic, pronunciation guide, meaning]   (guide: null, from app/lang.js at the end of this file)
// node tools/check_course.js checks these too.
(() => {
const S = (unit, ...items) => ({ unit, items: items.map(([th, en]) => [th, null, en]) });
window.SENTENCES = [
  S("greetings", ["ሰላም! ደህና {>ነህ|ነሽ}?", "Hello! Are you well?"], ["ስሜ አበበ ነው።", "My name is Abebe."], ["አመሰግናለሁ፣ ደህና ነኝ።", "Thank you, I'm fine."], ["ደህና {>እደር|እደሪ}።", "Good night. (to a friend)"]),
  S("getting-by", ["እንግሊዝኛ እችላለሁ።", "I know English."], ["አማርኛ አልችልም።", "I don't know Amharic."], ["እንደገና ቀስ ብለው ይበሉት።", "Say it again slowly, please."], ["ገባዎት?", "Did you understand?"]),
  S("numbers", ["ሃያ ዓመቴ ነው።", "I'm twenty."], ["ስንት? አምስት?", "How many? Five?"], ["ሶስትና አራት ሰባት ነው።", "Three and four is seven."], ["መቶ አንድ።", "A hundred and one."]),
  S("money", ["ይህ በጣም ርካሽ ነው።", "This is very cheap."], ["ካርድ የለኝም።", "I don't have a card."], ["ሃምሳ ብር አለዎት?", "Do you have fifty birr?"], ["ያኛው ስንት ነው?", "How much is that one?"]),
  S("want-have-can", ["ቡና አልፈልግም።", "I don't want coffee."], ["ጊዜ {>አለህ|አለሽ}?", "Do you have time?"], ["አሁን መሄድ አለብኝ።", "I have to go now."], ["ሻይ እወዳለሁ።", "I like tea."]),
  S("question-words", ["እሱ የት ነው?", "Where is he?"], ["ያ ምንድን ነው?", "What is that?"], ["ለምን {>ትሄዳለህ|ትሄጃለሽ}?", "Why are you going?"], ["መቼ {>ትመጣለህ|ትመጫለሽ}?", "When are you coming?"]),
  S("cafe", ["ሁለት ቡና፣ እባክዎ።", "Two coffees, please."], ["ቡናው ቀዝቃዛ ነው።", "The coffee is cold."], ["ስኳር አልፈልግም።", "I don't want sugar."], ["ሻዩ በጣም ጥሩ ነው።", "The tea is very good."]),
  S("food", ["እንቁላል አልበላም።", "I don't eat eggs."], ["ዓሣው በጣም ይጣፍጣል።", "The fish is delicious."], ["ትንሽ ሽሮ ይጨምሩ።", "A little more shiro, please."], ["ጣፋጭ እወዳለሁ።", "I like sweets."]),
  S("market", ["ቲማቲሙ ስንት ነው?", "How much are the tomatoes?"], ["ቀይ አለ?", "Is there a red one?"], ["ያኛውን እወስዳለሁ።", "I'll take that one."], ["ነገ ሱቁ ክፍት ነው?", "Is the shop open tomorrow?"]),
  S("directions", ["ቤተ ክርስቲያኑ ቅርብ ነው።", "The church is nearby."], ["ወደ ቀኝ ይታጠፉ፣ ከዚያ ቀጥታ ይሂዱ።", "Turn right, then go straight."], ["ጣቢያው በጣም ሩቅ ነው።", "The station is very far."], ["እዚያ አይደለም፣ እዚህ ነው።", "It's not there, it's here."]),
  S("transport", ["ይህ አውቶቡስ ወደ ባሕር ዳር ይሄዳል?", "Does this bus go to Bahir Dar?"], ["ታክሲው መቼ ይመጣል?", "When will the taxi come?"], ["በታክሲ አስር ደቂቃ ነው።", "It's ten minutes by taxi."], ["እባክዎ እዚያ ይቁሙ።", "Stop there, please."]),
  S("airport", ["በረራዬ ነገ ነው።", "My flight is tomorrow."], ["እዚህ አንድ ሳምንት እሆናለሁ።", "I'll be here a week."], ["ሻንጣዬ የት ነው?", "Where is my suitcase?"], ["ለሥራ አልመጣሁም።", "I haven't come for work."]),
  S("hotel", ["ክፍሉ በጣም ትንሽ ነው።", "The room is very small."], ["ቁልፉ የት ነው?", "Where is the key?"], ["ሙቅ ውሃ አለ?", "Is there hot water?"], ["ለሁለት ሌሊት ክፍል እፈልጋለሁ።", "I want a room for two nights."]),
  S("about-you", ["አዲስ አበባ እኖራለሁ።", "I live in Addis Ababa."], ["ተማሪ {>ነህ|ነሽ}?", "Are you a student?"], ["አማርኛ በጣም እወዳለሁ።", "I like Amharic very much."], ["አግብተዋል?", "Are you married?"]),
  S("family", ["አባቴ ሐኪም ነው።", "My father is a doctor."], ["እህት የለኝም።", "I don't have a sister."], ["ይህ ታናሽ ወንድሜ ነው።", "This is my younger brother."], ["አያቴ የት ናት?", "Where is my grandmother?"]),
  S("free-time", ["በየቀኑ በእግር እሄዳለሁ።", "I go on foot every day."], ["መዋኘት {>ትችላለህ|ትችያለሽ}?", "Can you swim?"], ["እግር ኳስ አልወድም።", "I don't like football."], ["ሙዚቃ እንስማ?", "Shall we listen to music?"]),
  S("days", ["ዛሬ ዓርብ ነው።", "Today is Friday."], ["ነገ በዓል አይደለም።", "Tomorrow isn't a holiday."], ["ጠዋት እሠራለሁ።", "I work in the morning."], ["ከነገ ወዲያ እንገናኝ።", "See you the day after tomorrow."]),
  S("telling-time", ["አሁን ሁለት ሰዓት ነው።", "It's two o'clock now."], ["አውቶቡሱ በአራት ሰዓት ተኩል ነው።", "The bus is at half past four."], ["በአስር ደቂቃ እመጣለሁ።", "I'm coming in ten minutes."], ["ረፍዷል፣ እንሂድ።", "It's late, let's go."]),
  S("weather", ["ትናንት በጣም በረደ።", "It was very cold yesterday."], ["ነገ ይዘንባል።", "It will rain tomorrow."], ["አሁን ፀሐይ የለም።", "There's no sun now."], ["ክረምት እወዳለሁ።", "I like the rainy season."]),
  S("feelings", ["{>ደክሞሃል|ደክሞሻል}?", "Are you tired?"], ["ዛሬ ሥራ የለኝም።", "I have no work today."], ["በጣም ፈርቻለሁ።", "I'm very scared."], ["እናቴ ደስ ብሏታል።", "My mother is happy."]),
  S("health", ["ሆዴን አያመኝም።", "My stomach doesn't hurt."], ["ሐኪሙ የት ነው?", "Where is the doctor?"], ["ሆስፒታል መሄድ አለብኝ።", "I have to go to the hospital."], ["ትኩሳት አለዎት?", "Do you have a fever?"]),
  S("phone", ["ስልክ ቁጥሬን ይጻፉ።", "Write down my phone number."], ["በኋላ መልእክት እልካለሁ።", "I'll send a message later."], ["በደንብ አይሰማኝም።", "I can't hear well."], ["ማን ነው? አበበ?", "Who is it? Abebe?"]),
  S("city", ["መስጊዱ የት ነው?", "Where is the mosque?"], ["አዲስ አበባ በጣም ቆንጆ ከተማ ናት።", "Addis Ababa is a very beautiful city."], ["ገበያው ቅርብ ነው።", "The market is nearby."], ["እዚህ ፎቶ ማንሳት አይቻልም።", "You can't take photos here."]),
  S("faith", ["እናቴ በእግዚአብሔር ታምናለች።", "My mother believes in God."], ["ነገ ገና ነው።", "Tomorrow is Christmas."], ["ይህ ቤተ ክርስቲያን በጣም ቆንጆ ነው።", "This church is very beautiful."], ["ወደ ቤተ ክርስቲያን እየሄድን ነው።", "We're going to church."]),
  S("reactions", ["እውነት? አሪፍ!", "Really? Great!"], ["እንደዚያ አይደለም።", "It's not like that."], ["ወይኔ፣ ምን ሆነ?", "Oh my, what happened?"], ["ምናልባት ነገ ነው።", "Maybe it's tomorrow."]),
  S("home", ["ወጥ ቤቱ የት ነው?", "Where is the kitchen?"], ["ምግቡ በጣም ጥሩ ነው።", "The food is very good."], ["ቤቴ ትንሽ ነው።", "My house is small."], ["ቡናው ደርሷል!", "The coffee is ready!"]),
  S("problems", ["ሻንጣዬ ጠፋ።", "My suitcase is lost."], ["ፖሊስ ይጥሩ!", "Call the police!"], ["ስልኩ አይሠራም።", "The phone isn't working."], ["እዚህ መብራት የለም።", "There's no power here."]),
  S("opinions", ["አልወደድኩትም።", "I didn't like it."], ["አማርኛ ከባድ አይደለም።", "Amharic isn't difficult."], ["ልክ አይደሉም።", "You're not right. (politely)"], ["ይህ በጣም አስፈላጊ ነው።", "This is very important."]),
  S("work", ["ሥራ በሁለት ሰዓት ይጀምራል።", "Work starts at two o'clock (eight in the morning)."], ["ዛሬ ሥራ የለም።", "There's no work today."], ["በስምንት ሰዓት ስብሰባ አለ።", "There's a meeting at eight o'clock (two in the afternoon)."], ["አለቃዬ በጣም ጥሩ ሰው ነው።", "My boss is a very good person."]),
  S("describing", ["ይህ ክፍል በጣም ትልቅ ነው።", "This room is very big."], ["መኪናዬ አሮጌ ነው።", "My car is old."], ["ውሃው ቀዝቃዛ ነው።", "The water is cold."], ["ቤቱ ንጹህ ነው።", "The house is clean."]),
  S("past", ["ትናንት ገበያ ሄድኩ።", "Yesterday I went to the market."], ["ዓሣ በላን።", "We ate fish."], ["የት {>ነበርክ|ነበርሽ}?", "Where were you?"], ["አንድ መጽሐፍ አነበብኩ።", "I read a book."]),
  S("future", ["ነገ እደውላለሁ።", "I'll call tomorrow."], ["ቅዳሜ እንሂድ።", "Let's go on Saturday."], ["{>አትመጣም|አትመጪም}?", "Won't you come?"], ["በሚቀጥለው ዓመት አዲስ አበባ እሆናለሁ።", "Next year I'll be in Addis Ababa."]),
  S("doing-now", ["እናቴ ምን እያደረገች ነው?", "What is my mother doing?"], ["ሙዚቃ እየሰማሁ ነው።", "I'm listening to music."], ["ልጆቹ እየተጫወቱ ነው።", "The children are playing."], ["እሱ ተኝቷል።", "He's asleep."]),
  S("comparing", ["ይህ ከዚያ ይረክሳል።", "This is cheaper than that."], ["አዲስ አበባ ትልቅ ናት።", "Addis Ababa is big."], ["ወንድሜ ከእኔ ይረዝማል።", "My brother is taller than me."], ["ሁለቱም አንድ ናቸው።", "The two are the same."]),
  S("connectors", ["ደክሞኛል፣ ግን ደስ ብሎኛል።", "I'm tired, but I'm happy."], ["እየዘነበ ነው፣ ስለዚህ ቤት ነኝ።", "It's raining, so I'm at home."], ["ጊዜ ካለ ፊልም እንይ።", "If there's time, let's see a film."], ["እነሱም ይመጣሉ።", "They're coming too."]),
  S("story", ["አንድ ቀን አንድ ልጅ ወደ ሱቅ ሄደ።", "One day a boy went to a shop."], ["በድንገት መብራት ጠፋ።", "Suddenly the power went."], ["በመጨረሻ ሁሉም ጥሩ ሆነ።", "In the end everything was fine."], ["ከዚያ ወደ ቤት መጣ።", "Then he came home."]),
];
for (const set of window.SENTENCES) for (const it of set.items) it[1] = window.LANG.romanize(it[0]);
})();
