// Words Quiz – ready-made word bank for children: the concepts with their English and Hebrew words.
// The other languages are in words-<code>.js (ar, fr, es), loaded only when chosen; they translate each concept, keyed by its English word.
// Each category lists its words by level: 1 easy (grades 3–4), 2 medium (grades 5–6), 3 hard (middle school).
// A level is one text of "english=עברית" pairs separated by ";". American spelling, one simple Hebrew translation, no niqqud.
// Within a category every English word and every Hebrew translation is unique (checked by a test script).
// syn / synHe: groups of words that mean (nearly) the same thing; words in one group never appear together as answers.
const BANK = (() => {
const cat = (id, he, emoji, ...levels) => ({id, he, emoji, words: levels.flatMap((txt, i) =>
  txt.split(";").map(p => p.trim()).filter(Boolean).map(p => { const [en, h] = p.split("=").map(x => x.trim()); return [en, h, i + 1]; }))});
return {
tr: {}, near: {}, // filled by words-ar.js, words-fr.js, words-es.js
cats: [
cat("phrases", "שיחה יומיומית", "💬",
`hello=שלום; hi=היי; good morning=בוקר טוב; good evening=ערב טוב; good night=לילה טוב; goodbye=להתראות;
 see you tomorrow=נתראה מחר; see you later=נתראה אחר כך; thank you=תודה; thank you very much=תודה רבה; please=בבקשה;
 sorry=סליחה; you're welcome=אין בעד מה; how are you?=מה שלומך?; what's up?=מה נשמע?; I'm fine=אני בסדר;
 everything is OK=הכול בסדר; what's your name?=איך קוראים לך?; my name is...=קוראים לי...; how old are you?=בן כמה אתה?;
 I'm ten years old=אני בן עשר; yes=כן; no=לא; I'm hungry=אני רעב; I'm thirsty=אני צמא; I'm tired=אני עייף;
 nice to meet you=נעים מאוד; happy birthday=יום הולדת שמח; good luck=בהצלחה; I'm happy=אני שמח; I'm sad=אני עצוב;
 I love you=אני אוהב אותך; I like it=אני אוהב את זה; OK=בסדר; come here=בוא הנה; let's go=בוא נלך; wait for me=חכה לי;
 good job=כל הכבוד; I don't know=אני לא יודע; I know=אני יודע; me too=גם אני; really?=באמת?;
 do you want to play?=אתה רוצה לשחק?; what is this?=מה זה?; I want water=אני רוצה מים; this is my friend=זה החבר שלי;
 I'm cold=קר לי; I'm hot=חם לי; sweet dreams=חלומות פז; where are you?=איפה אתה?;
 I'm excited=אני מתרגש; I'm scared=אני מפחד; I'm angry=אני כועס; don't worry=אל תדאג; you're right=אתה צודק;
 it's very beautiful=זה יפה מאוד; you're funny=אתה מצחיק; you can do it=אתה יכול לעשות את זה;
 what a nice day=איזה יום יפה; it's raining=יורד גשם; I'm late=אני מאחר; I don't feel well=אני מרגיש לא טוב;
 I have a headache=כואב לי הראש; help!=הצילו!; dinner is ready=הארוחה מוכנה; clean your room=תסדר את החדר;
 can I watch TV?=אפשר לראות טלוויזיה?; I'm going to sleep=אני הולך לישון; call me=תתקשר אליי; bless you=לבריאות;
 have a good trip=נסיעה טובה; what do you like to do?=מה אתה אוהב לעשות?; I like to read=אני אוהב לקרוא;
 I like to play soccer=אני אוהב לשחק כדורגל; what time?=באיזו שעה?; it's cold today=היום קר; it's hot today=היום חם;
 it's sunny=יש שמש; I'm home=הגעתי הביתה; let's play=בוא נשחק; I'm here=אני כאן; look!=תראה!; listen to me=תקשיב לי;
 quiet please=שקט בבקשה; where is mom?=איפה אמא?; it's mine=זה שלי; it's yours=זה שלך; I want to go home=אני רוצה הביתה;
 one more time=עוד פעם; that's not fair=זה לא הוגן; what a surprise=איזו הפתעה; I miss you=אני מתגעגע אליך;
 be nice=תהיה נחמד; come with me=בוא איתי; sit down please=שב בבקשה; wash your hands=תשטוף ידיים;
 brush your teeth=תצחצח שיניים; time to go=הגיע הזמן ללכת; are you hungry?=אתה רעב?; it's fun=זה כיף`,
`I don't understand=אני לא מבין; can you repeat that?=אפשר לחזור על זה?; slowly please=לאט בבקשה;
 where is the bathroom?=איפה השירותים?; how much does it cost?=כמה זה עולה?; what time is it?=מה השעה?; I agree=אני מסכים;
 no problem=אין בעיה; of course=כמובן; enjoy your meal=בתיאבון; have a nice day=יום נעים; happy holiday=חג שמח;
 happy new year=שנה טובה; have a nice weekend=סוף שבוע נעים; where are you from?=מאיפה אתה?; I live in...=אני גר ב...;
 I'm from Israel=אני מישראל; welcome=ברוכים הבאים; congratulations=מזל טוב; can you help me?=אתה יכול לעזור לי?;
 what does it mean?=מה זה אומר?; how do you say...?=איך אומרים...?; do you speak English?=אתה מדבר אנגלית?; a little=קצת;
 I'm sorry=אני מצטער; never mind=לא נורא; just a moment=רק רגע; see you next week=נתראה בשבוע הבא;
 see you soon=נתראה בקרוב; have fun=תהנה; take care=שמור על עצמך; good idea=רעיון טוב; I think so=אני חושב שכן;
 I don't think so=אני לא חושב; maybe=אולי; it doesn't matter=זה לא משנה; what happened?=מה קרה?; are you OK?=אתה בסדר?;
 I'm lost=הלכתי לאיבוד; I'm sick=אני חולה; it hurts=כואב לי; I'm bored=משעמם לי; I'm ready=אני מוכן; hurry up=מהר;
 be careful=תיזהר; what day is it today?=איזה יום היום?; how was your day?=איך היה היום שלך?; can I come in?=אפשר להיכנס?;
 who is it?=מי זה?; I have a question=יש לי שאלה;
 get well soon=תרגיש טוב; send me a message=שלח לי הודעה; did you see the movie?=ראית את הסרט?;
 I'm proud of you=אני גאה בך; do you want to come over?=רוצה לבוא אליי?; what are you doing tomorrow?=מה אתה עושה מחר?;
 let's meet at...=בוא ניפגש ב...; I can't today=אני לא יכול היום; maybe another time=אולי בפעם אחרת;
 I think that...=אני חושב ש...; I'm not sure=אני לא בטוח; I disagree=אני לא מסכים; you did a great job=עשית עבודה מצוינת;
 that's a great idea=זה רעיון מצוין; where is the exit?=איפה היציאה?; call the police=תתקשרו למשטרה;
 I lost my bag=איבדתי את התיק; it's urgent=זה דחוף; I need a doctor=צריך רופא; I'm worried=אני חושש; I'm nervous=אני לחוץ;
 I'm embarrassed=אני מתבייש; calm down=תירגע; what's your favorite color?=מה הצבע האהוב עליך?;
 what's your hobby?=מה התחביב שלך?; I play the piano=אני מנגן בפסנתר; let's go to the park=בוא נלך לפארק;
 the weather is nice=מזג האוויר נעים; it's going to rain=עומד לרדת גשם; what's the weather like?=מה מזג האוויר?;
 we're going to be late=אנחנו נאחר; what time does it start?=מתי זה מתחיל?; my stomach hurts=כואבת לי הבטן;
 I have a fever=יש לי חום; fire!=שריפה!; I'm on my way=אני בדרך; I'll be right back=אני תכף חוזר;
 how is your family?=מה שלום המשפחה?; nice to see you=שמח לראות אותך; say thank you=תגיד תודה;
 set the table=תערוך את השולחן; turn off the light=תכבה את האור; time for bed=הגיע הזמן לישון;
 where are my keys?=איפה המפתחות שלי?; I'll text you=אשלח לך הודעה; what's the password?=מה הסיסמה?;
 merry Christmas=חג מולד שמח; cheers!=לחיים!; welcome back=ברוך שובך; it's my birthday=יש לי יום הולדת`,
`can I have the bill?=אפשר את החשבון?; a table for two please=שולחן לשניים בבקשה;
 can I see the menu?=אפשר לראות את התפריט?; I would like to order=אני רוצה להזמין;
 I'm allergic to nuts=יש לי אלרגיה לאגוזים; it's delicious=זה טעים מאוד; can I have some water?=אפשר לקבל מים?;
 I'm full=אני שבע; is it vegetarian?=זה צמחוני?; I'm looking for...=אני מחפש...; can I try it on?=אפשר למדוד?;
 do you have a bigger size?=יש מידה יותר גדולה?; it's too expensive=זה יקר מדי; I'm just looking=אני רק מסתכל;
 can I pay by card?=אפשר לשלם בכרטיס?; I'll take it=אני אקח את זה; where can I buy...?=איפה אפשר לקנות...?;
 a receipt please=קבלה בבקשה; can I speak with...?=אפשר לדבר עם...?; who is speaking?=מי מדבר?;
 I'll call you back=אחזור אליך; can you hear me?=אתה שומע אותי?; I can't hear you well=לא שומעים אותך טוב;
 wrong number=טעות במספר; what's your phone number?=מה מספר הטלפון שלך?; leave a message=תשאיר הודעה;
 how do I get to...?=איך מגיעים ל...?; is it far?=זה רחוק?; it's close by=זה קרוב; go straight=לך ישר;
 it's on the right=זה בצד ימין; where is the station?=איפה התחנה?; I'm looking for this address=אני מחפש את הכתובת הזאת;
 can you show me on the map?=אתה יכול להראות לי במפה?; how long does it take?=כמה זמן זה לוקח?;
 which bus goes to...?=איזה אוטובוס נוסע ל...?; can I go to the bathroom?=אפשר לצאת לשירותים?;
 I forgot my homework=שכחתי את שיעורי הבית; I'm sorry I'm late=אני מצטער שאיחרתי; can you explain again?=אפשר להסביר שוב?;
 what page?=באיזה עמוד?; I finished=סיימתי; can I borrow a pencil?=אפשר לשאול עיפרון?;
 how do you spell it?=איך כותבים את זה?; what's the homework?=מה שיעורי הבית?; thank you for your help=תודה על העזרה;
 I need help=אני צריך עזרה; long time no see=מזמן לא התראינו; what do you recommend?=מה אתה ממליץ?; it's my turn=תורי;
 I have a reservation=יש לי הזמנה; can I have a map?=אפשר מפה?; the flight is delayed=הטיסה מתעכבת;
 I have no signal=אין לי קליטה; my battery is dying=הסוללה נגמרת; where is the check-in counter?=איפה דלפק הצ'ק-אין?;
 my suitcase is lost=המזוודה שלי אבדה; what time is check-out?=עד מתי צריך לפנות את החדר?;
 is breakfast included?=ארוחת הבוקר כלולה?; I'd like a room for two nights=אני רוצה חדר לשני לילות;
 which gate does the flight leave from?=מאיזה שער יוצאת הטיסה?; here is my passport=הנה הדרכון שלי;
 how much is a ticket?=כמה עולה כרטיס?; can you take a picture of us?=אתה יכול לצלם אותנו?;
 I need medicine=אני צריך תרופה; where is the nearest pharmacy?=איפה בית המרקחת הקרוב?;
 I've had a cough for three days=אני משתעל כבר שלושה ימים; call an ambulance=תזמינו אמבולנס;
 someone stole my phone=גנבו לי את הטלפון; there's been an accident=הייתה תאונה;
 I can't find my parents=אני לא מוצא את ההורים שלי; where is the emergency exit?=איפה יציאת החירום?;
 can I charge my phone?=אפשר להטעין את הטלפון?; the message didn't arrive=ההודעה לא הגיעה;
 I'll send you the photos=אשלח לך את התמונות; the call got cut off=השיחה התנתקה;
 can you speak louder?=אתה יכול לדבר יותר חזק?; in my opinion...=לדעתי...; I see what you mean=אני מבין למה אתה מתכוון;
 that's not what I meant=לא לזה התכוונתי; it depends=זה תלוי; I changed my mind=שיניתי את דעתי;
 that's a good question=זאת שאלה טובה; I'm looking forward to the trip=אני מחכה לטיול בקוצר רוח;
 you should be proud of yourself=אתה צריך להיות גאה בעצמך; don't give up=אל תוותר;
 you're getting better every day=אתה משתפר מיום ליום; I'm so glad you came=אני שמח שבאת;
 would you like to join us?=רוצה להצטרף אלינו?; what do you want to do this weekend?=מה אתה רוצה לעשות בסוף השבוע?;
 sorry I can't come=מצטער אני לא יכול לבוא; let's go to the movies=בוא נלך לקולנוע;
 I've played guitar for two years=אני מנגן בגיטרה כבר שנתיים; have you read this book?=קראת את הספר הזה?;
 what kind of music do you like?=איזו מוזיקה אתה אוהב?; it's going to snow tomorrow=מחר ירד שלג;
 take an umbrella=קח מטרייה; we missed the bus=פספסנו את האוטובוס; the store closes at eight=החנות נסגרת בשמונה;
 can you turn down the TV?=אפשר להנמיך את הטלוויזיה?`),
cat("food", "אוכל", "🍎",
`apple=תפוח; banana=בננה; bread=לחם; milk=חלב; egg=ביצה; water=מים; cake=עוגה; cheese=גבינה; pizza=פיצה; orange=תפוז;
 juice=מיץ; ice cream=גלידה; chocolate=שוקולד; tomato=עגבנייה; cucumber=מלפפון; carrot=גזר; potato=תפוח אדמה; rice=אורז;
 soup=מרק; chicken=עוף; salad=סלט; sandwich=כריך; cookie=עוגייה; grapes=ענבים; strawberry=תות; lemon=לימון; candy=ממתק;
 tea=תה; fruit=פרי; hamburger=המבורגר;
 french fries=צ'יפס; chips=תפוצ'יפס; hot dog=הוט דוג; lemonade=לימונדה; toast=טוסט; melon=מלון; kiwi=קיווי; pita=פיתה;
 falafel=פלאפל; omelet=חביתה; hot chocolate=שוקו; soda=משקה מוגז; lollipop=סוכרייה על מקל; gum=מסטיק; popsicle=ארטיק; donut=סופגנייה;
 cupcake=קאפקייק; food=אוכל; spaghetti=ספגטי; ketchup=קטשופ`,
`onion=בצל; watermelon=אבטיח; pineapple=אננס; sugar=סוכר; salt=מלח; honey=דבש; butter=חמאה; breakfast=ארוחת בוקר;
 lunch=ארוחת צהריים; dinner=ארוחת ערב; vegetables=ירקות; pear=אגס; peach=אפרסק; cherry=דובדבן; plum=שזיף; corn=תירס;
 peas=אפונה; pepper=פלפל; mushroom=פטרייה; jam=ריבה; yogurt=יוגורט; cereal=דגני בוקר; pasta=פסטה; meat=בשר; coffee=קפה;
 popcorn=פופקורן; pancake=פנקייק; dessert=קינוח; snack=חטיף; olive=זית;
 peanut butter=חמאת בוטנים; noodles=אטריות; waffle=ופל; tangerine=קלמנטינה; sushi=סושי; blueberry=אוכמנית; raspberry=פטל; pumpkin=דלעת;
 cream=שמנת; tuna=טונה; salmon=סלמון; pie=פאי; cracker=קרקר; grapefruit=אשכולית; vanilla=וניל; parsley=פטרוזיליה;
 mint=נענע; milkshake=מילקשייק; meatballs=קציצות; shawarma=שווארמה`,
`flour=קמח; garlic=שום; eggplant=חציל; cabbage=כרוב; lettuce=חסה; spinach=תרד; cauliflower=כרובית; broccoli=ברוקולי;
 zucchini=קישוא; avocado=אבוקדו; pomegranate=רימון; fig=תאנה; apricot=משמש; mango=מנגו; coconut=קוקוס; nuts=אגוזים;
 almond=שקד; peanut=בוטן; vinegar=חומץ; oil=שמן; sauce=רוטב; spices=תבלינים; recipe=מתכון; meal=ארוחה; steak=סטייק;
 sausage=נקניקייה; pickle=מלפפון חמוץ; dough=בצק; cinnamon=קינמון; lentils=עדשים; beans=שעועית; chickpeas=גרגרי חומוס;
 sweet potato=בטטה; beet=סלק; radish=צנון; celery=סלרי; lime=ליים; stew=תבשיל; ginger=ג'ינג'ר; cumin=כמון;
 sesame=שומשום; tahini=טחינה; sunflower seeds=גרעינים; oatmeal=שיבולת שועל; leek=כרישה; artichoke=ארטישוק; ingredients=מרכיבים; vegetarian=צמחוני;
 fry=לטגן; boil=להרתיח`),
cat("clothes", "ביגוד", "👕",
`shirt=חולצה; pants=מכנסיים; dress=שמלה; shoes=נעליים; hat=כובע; socks=גרביים; coat=מעיל; skirt=חצאית; pajamas=פיג'מה;
 boots=מגפיים; glasses=משקפיים; gloves=כפפות; scarf=צעיף; sweater=סוודר; jeans=ג'ינס; belt=חגורה; sandals=סנדלים;
 slippers=נעלי בית; swimsuit=בגד ים; shorts=מכנסיים קצרים; jacket=ז'קט; sneakers=נעלי ספורט; bag=תיק; T-shirt=חולצת טי;
 clothes=בגדים; cap=כובע מצחייה; button=כפתור; pocket=כיס; costume=תחפושת; wear=ללבוש;
 underwear=תחתונים; tank top=גופייה; mittens=כפפות בלי אצבעות; diaper=חיתול; ribbon=סרט; bow tie=עניבת פרפר; handbag=תיק יד; sweatpants=מכנסי טרנינג;
 get dressed=להתלבש; take off=לפשוט; comb=מסרק; hair tie=גומייה לשיער; cape=גלימה; bib=סינר לתינוק; sun hat=כובע שמש; hairbrush=מברשת שיער;
 tutu=טוטו; headband=קשת לשיער; change clothes=להחליף בגדים; earmuffs=מחממי אוזניים`,
`tie=עניבה; sunglasses=משקפי שמש; zipper=רוכסן; necklace=שרשרת; earrings=עגילים; bracelet=צמיד; uniform=מדים;
 wristwatch=שעון יד; wallet=ארנק; vest=אפודה; hoodie=קפוצ'ון; nightgown=כותונת לילה; hair clip=סיכת שיער; bathrobe=חלוק רחצה;
 apron=סינר; sleeve=שרוול; collar=צווארון; hood=ברדס; shoelace=שרוך; high heels=נעלי עקב; suit=חליפה; tights=גרביונים;
 leggings=טייץ; crown=כתר; jewelry=תכשיטים; fashion=אופנה; laundry=כביסה; hanger=קולב; tracksuit=אימונית; overalls=סרבל;
 wedding dress=שמלת כלה; bikini=ביקיני; wig=פאה; button up=לכפתר; sew=לתפור; knot=קשר; handkerchief=ממחטה; size=מידה;
 short sleeves=שרוולים קצרים; fleece=פליז; label=תווית; sale=מבצע; shopping=קניות; stain=כתם; dryer=מייבש כביסה; clothespin=אטב כביסה;
 down jacket=מעיל פוך; swimming cap=כובע ים; goggles=משקפת שחייה; price=מחיר`,
`fabric=בד; cotton=כותנה; wool=צמר; silk=משי; leather=עור; thread=חוט; needle=מחט; sewing machine=מכונת תפירה;
 pattern=דוגמה; tailor=חייט; outfit=תלבושת; wardrobe=מלתחה; accessories=אביזרים; brooch=סיכה; sweatshirt=סווטשירט;
 cardigan=קרדיגן; blazer=בלייזר; poncho=פונצ'ו; beanie=כובע גרב; flip-flops=כפכפים; loose=רפוי; tight=צמוד; comfortable=נוח;
 elegant=אלגנטי; dressing room=תא מדידה; mask=מסכה; embroidery=רקמה; fold=לקפל; try on=למדוד; waterproof=עמיד במים;
 turtleneck=גולף; keffiyeh=כאפייה; galabiya=גלבייה; belt buckle=אבזם; knit=לסרוג; fit=להתאים במידה; lace=תחרה; velvet=קטיפה;
 linen=פשתן; denim=בד ג'ינס; sequins=פאייטים; hem=מכפלת; seam=תפר; safety pin=סיכת ביטחון; measuring tape=סרט מדידה; second-hand=יד שנייה;
 wrinkled=מקומט; sleeveless=בלי שרוולים; casual=יומיומי; stylish=אופנתי`),
cat("animals", "בעלי חיים", "🐶",
`dog=כלב; cat=חתול; fish=דג; bird=ציפור; horse=סוס; cow=פרה; sheep=כבשה; lion=אריה; monkey=קוף; elephant=פיל; duck=ברווז;
 rabbit=ארנב; mouse=עכבר; bear=דוב; tiger=טיגריס; giraffe=ג'ירפה; zebra=זברה; snake=נחש; frog=צפרדע; pig=חזיר; goat=עז;
 donkey=חמור; turtle=צב; butterfly=פרפר; bee=דבורה; ant=נמלה; hen=תרנגולת; puppy=גור כלבים; kitten=חתלתול; spider=עכביש;
 fur=פרווה; chick=אפרוח; starfish=כוכב ים; dinosaur=דינוזאור; eagle=נשר; crow=עורב; hamster=אוגר; goldfish=דג זהב;
 zoo=גן חיות; animal=חיה; wing=כנף; bug=חרק; cage=כלוב; paw=כפה; duckling=ברווזון; pet store=חנות חיות;
 farm=חווה; guinea pig=שרקן; rat=חולדה; fish tank=אקווריום`,
`dolphin=דולפין; whale=לווייתן; shark=כריש; crocodile=תנין; camel=גמל; kangaroo=קנגורו; owl=ינשוף; parrot=תוכי; wolf=זאב;
 fox=שועל; squirrel=סנאי; penguin=פינגווין; rooster=תרנגול; deer=אייל; hippo=היפופוטם; rhino=קרנף; gorilla=גורילה;
 panda=פנדה; koala=קואלה; cheetah=ברדלס; leopard=נמר; hedgehog=קיפוד; snail=חילזון; worm=תולעת; ladybug=פרת משה רבנו;
 mosquito=יתוש; octopus=תמנון; seal=כלב ים; lamb=טלה; goose=אווז;
 cub=גור; lioness=לביאה; sparrow=דרור; seagull=שחף; stork=חסידה; wasp=צרעה; cockroach=ג'וק; claw=טופר;
 spider web=קורי עכביש; walrus=ניבתן; feed=להאכיל; bite=לנשוך; crawl=לזחול; toad=קרפדה; beehive=כוורת; doghouse=מלונה;
 hunt=לצוד; roar=לשאוג; chimpanzee=שימפנזה; jaguar=יגואר`,
`swan=ברבור; pigeon=יונה; crab=סרטן; jellyfish=מדוזה; flamingo=פלמינגו; peacock=טווס; ostrich=יען; hawk=נץ;
 woodpecker=נקר; bull=שור; pony=פוני; beaver=בונה; raccoon=דביבון; skunk=בואש; otter=לוטרה; lizard=לטאה; chameleon=זיקית;
 scorpion=עקרב; beetle=חיפושית; grasshopper=חגב; caterpillar=זחל; seahorse=סוסון ים; shrimp=שרימפס; polar bear=דוב קוטב;
 reindeer=אייל הצפון; hyena=צבוע; porcupine=דורבן; feather=נוצה; tail=זנב; beak=מקור; lobster=לובסטר; tadpole=ראשן;
 mole=חפרפרת; llama=לאמה;
 mammal=יונק; reptile=זוחל; amphibian=דו-חי; predator=טורף; prey=טרף; herd=עדר; fin=סנפיר; mane=רעמה;
 hoof=פרסה; cocoon=פקעת; dragonfly=שפירית; firefly=גחלילית; wild boar=חזיר בר; buffalo=תאו; squid=דיונון; migrate=לנדוד`),
cat("colors", "צבעים", "🎨",
`red=אדום; blue=כחול; green=ירוק; yellow=צהוב; black=שחור; white=לבן; orange=כתום; pink=ורוד; purple=סגול; brown=חום;
 gray=אפור; light blue=תכלת; golden=זהוב; silver=כסוף; color=צבע; colorful=צבעוני; dark=כהה; light=בהיר; dark blue=כחול כהה;
 light green=ירוק בהיר; dark green=ירוק כהה;
 dark red=אדום כהה; light brown=חום בהיר; dark brown=חום כהה; light pink=ורוד בהיר; dark gray=אפור כהה; light gray=אפור בהיר; black and white=שחור-לבן`,
`beige=בז'; turquoise=טורקיז; bright=בוהק; pale=חיוור; shiny=מבריק; striped=מפוספס; dotted=מנוקד; transparent=שקוף;
 cream=קרם; maroon=בורדו; olive green=ירוק זית; lilac=לילך; plain=חד-גוני; checkered=משובץ; spotted=מנומר; neon=ניאון;
 faded=דהוי; glowing=זוהר; paint=לצבוע; brush=מכחול; crayons=צבעי פנדה; marker=טוש;
 coral=אלמוג; mint green=ירוק מנטה; lime green=ירוק ליים; dark purple=סגול כהה; light purple=סגול בהיר; sky blue=כחול שמיים; colorless=חסר צבע`,
`mix=לערבב; palette=פלטה; lavender=לבנדר; scarlet=ארגמן; emerald=ירוק אזמרגד; ivory=שנהב; khaki=חאקי; mustard=חרדל;
 magenta=מג'נטה; copper=נחושת; bronze=ארד; multicolored=רב-גוני; contrast=ניגודיות; vivid=עז; opaque=אטום; matte=מט;
 sparkly=נוצץ; camouflage=הסוואה; ink=דיו; watercolors=צבעי מים; spectrum=ספקטרום;
 indigo=אינדיגו; amber=ענבר; cyan=ציאן; metallic=מתכתי; pastel=פסטל; rust=חלודה`),
cat("numbers", "מספרים", "🔢",
`zero=אפס; one=אחת; two=שתיים; three=שלוש; four=ארבע; five=חמש; six=שש; seven=שבע; eight=שמונה; nine=תשע; ten=עשר;
 eleven=אחת עשרה; twelve=שתים עשרה; thirteen=שלוש עשרה; fourteen=ארבע עשרה; fifteen=חמש עשרה; sixteen=שש עשרה;
 seventeen=שבע עשרה; eighteen=שמונה עשרה; nineteen=תשע עשרה; twenty=עשרים; thirty=שלושים; forty=ארבעים; fifty=חמישים;
 sixty=שישים; seventy=שבעים; eighty=שמונים; ninety=תשעים; one hundred=מאה; number=מספר;
 twenty-one=עשרים ואחת; twenty-two=עשרים ושתיים; twenty-three=עשרים ושלוש; twenty-four=עשרים וארבע; thirty-five=שלושים וחמש; forty-four=ארבעים וארבע; forty-eight=ארבעים ושמונה; fifty-five=חמישים וחמש;
 sixty-three=שישים ושלוש; sixty-six=שישים ושש; seventy-seven=שבעים ושבע; eighty-eight=שמונים ושמונה; ninety-five=תשעים וחמש; two hundred=מאתיים; five hundred=חמש מאות; how many=כמה;
 all=הכול; nothing=כלום; next=הבא; both=שניהם`,
`first=ראשון; second=שני; third=שלישי; fourth=רביעי; fifth=חמישי; sixth=שישי; seventh=שביעי; eighth=שמיני; ninth=תשיעי;
 tenth=עשירי; half=חצי; quarter=רבע; one thousand=אלף; plus=ועוד; minus=פחות; equals=שווה; count=לספור; add=לחבר;
 many=הרבה; few=מעט; more=יותר; last=אחרון; pair=זוג; dozen=תריסר; twice=פעמיים; once=פעם אחת; double=כפול; even=זוגי;
 odd=אי-זוגי; twenty-five=עשרים וחמש;
 three hundred=שלוש מאות; two thousand=אלפיים; ten thousand=עשרת אלפים; one hundred thousand=מאה אלף; one third=שליש; three quarters=שלושה רבעים; greater than=גדול מ; less than=קטן מ;
 addition=חיבור; subtraction=חיסור; multiplication=כפל; division=חילוק; triple=פי שלושה; kilogram=קילוגרם; meter=מטר; centimeter=סנטימטר;
 kilometer=קילומטר; liter=ליטר; gram=גרם; weight=משקל`,
`subtract=לחסר; multiply=לכפול; divide=לחלק; million=מיליון; billion=מיליארד; percent=אחוז; digit=ספרה; total=סך הכול;
 average=ממוצע; fraction=שבר; equation=משוואה; calculate=לחשב; estimate=להעריך; amount=כמות; infinity=אינסוף;
 negative=שלילי; positive=חיובי; decimal=עשרוני; remainder=שארית; measure=למדוד; approximately=בערך; exactly=בדיוק;
 maximum=מקסימום; minimum=מינימום; result=תוצאה; times table=לוח הכפל; sum=סכום; difference=הפרש; thirty-three=שלושים ושלוש;
 seventy-five=שבעים וחמש; ninety-nine=תשעים ותשע;
 ratio=יחס; probability=הסתברות; statistics=סטטיסטיקה; graph=גרף; angle=זווית; square root=שורש ריבועי; prime number=מספר ראשוני; multiple=כפולה;
 divisible=מתחלק; round off=לעגל; variable=משתנה; formula=נוסחה; solution=פתרון; area=שטח; perimeter=היקף; diameter=קוטר;
 countless=אין ספור; unit=יחידה; tens=עשרות; trillion=טריליון`),
cat("family", "משפחה", "👨‍👩‍👧",
`mother=אמא; father=אבא; brother=אח; sister=אחות; baby=תינוק; grandmother=סבתא; grandfather=סבא; family=משפחה; boy=ילד;
 girl=ילדה; friend=חבר; son=בן; daughter=בת; parents=הורים; uncle=דוד; aunt=דודה; children=ילדים; man=גבר; woman=אישה;
 people=אנשים; name=שם; age=גיל; birthday=יום הולדת; love=אהבה; kiss=נשיקה; hug=חיבוק; twins=תאומים; cousin=בן דוד;
 together=ביחד; party=מסיבה;
 king=מלך; queen=מלכה; prince=נסיך; princess=נסיכה; 
 candles=נרות; balloon=בלון; picnic=פיקניק; surprise=הפתעה; 
 photo=תמונה; everyone=כולם; alone=לבד; invitation=הזמנה;
 little brother=אח קטן; big sister=אחות גדולה; family trip=טיול משפחתי; birthday cake=עוגת יום הולדת; family dinner=ארוחה משפחתית; bedtime story=סיפור לפני השינה; family photo=תמונה משפחתית; sleepover=מסיבת פיג'מות`,
`husband=בעל; grandson=נכד; granddaughter=נכדה; grandchildren=נכדים; nephew=אחיין; niece=אחיינית; neighbor=שכן;
 bride=כלה; groom=חתן; wedding=חתונה; guest=אורח; teenager=מתבגר; adult=מבוגר; babysitter=בייביסיטר;
 best friend=חבר הכי טוב; relatives=קרובי משפחה; generation=דור; married=נשוי; family tree=עץ משפחה; last name=שם משפחה;
 nickname=כינוי; visit=ביקור; gift=מתנה; celebrate=לחגוג; share=לחלוק; grow up=לגדול; lady=גברת; pet=חיית מחמד;
 born=נולד; only child=בן יחיד;
 friendship=חברות; fight=ריב; hobby=תחביב; manners=נימוסים; secret=סוד; joke=בדיחה; advice=עצה; permission=רשות;
 pocket money=דמי כיס; stranger=אדם זר; classmate=חבר לכיתה; wish=משאלה; pregnant=בהריון;
 baby carriage=עגלת תינוק; crib=עריסה; pacifier=מוצץ; lullaby=שיר ערש;
 great-grandfather=סבא רבא; middle child=ילד אמצעי; firstborn=בכור`,
`ancestors=אבות קדמונים; descendant=צאצא; sibling=אח או אחות; adopt=לאמץ; heritage=מורשת; tradition=מסורת;
 household=משק בית; responsibility=אחריות; relationship=קשר; trust=אמון; respect=כבוד; argue=להתווכח; apologize=להתנצל;
 forgive=לסלוח; support=תמיכה; independent=עצמאי; toddler=פעוט; grandparents=סבא וסבתא; great-grandmother=סבתא רבה;
 anniversary=יום נישואים; honeymoon=ירח דבש; engaged=מאורס; similar=דומה; childhood=ילדות; memories=זיכרונות;
 reunion=מפגש משפחתי; chores=מטלות הבית; proud=גאה; elderly=קשישים; caring=אכפתי;
 stepmother=אמא חורגת; stepfather=אבא חורג; brother-in-law=גיס; orphan=יתום; widow=אלמנה; loyalty=נאמנות; empathy=אמפתיה; jealousy=קנאה;
 upbringing=חינוך; community=קהילה; neighborhood=שכונה; conflict=סכסוך; compromise=פשרה; gratitude=הכרת תודה; privacy=פרטיות; patience=סבלנות;
 adolescence=גיל ההתבגרות; old age=זקנה; personality=אישיות; ceremony=טקס`),
cat("body", "גוף האדם", "🖐️",
`head=ראש; eye=עין; ear=אוזן; nose=אף; mouth=פה; hand=יד; leg=רגל; hair=שיער; face=פנים; tooth=שן; finger=אצבע;
 foot=כף רגל; arm=זרוע; back=גב; neck=צוואר; knee=ברך; shoulder=כתף; tongue=לשון; lips=שפתיים; stomach=בטן; heart=לב;
 body=גוף; toe=אצבע רגל; cheek=לחי; chin=סנטר; sick=חולה; pain=כאב; smile=חיוך; skin=עור; bone=עצם;
 hurt=כואב; brush teeth=לצחצח שיניים; hospital=בית חולים; nap=תנומה; yawn=לפהק; blink=למצמץ; clap=למחוא כפיים; runny nose=נזלת;
 toothache=כאב שיניים; tickle=לדגדג; wake up=להתעורר; feel=להרגיש; smell=להריח; haircut=תספורת; baby tooth=שן חלב; right hand=יד ימין;
 left hand=יד שמאל; sleepy=ישנוני; grow=לגדול; shiver=לרעוד`,
`elbow=מרפק; eyebrow=גבה; blood=דם; brain=מוח; thumb=אגודל; fingernail=ציפורן; chest=חזה; ankle=קרסול; wrist=שורש כף היד;
 eyelash=ריס; forehead=מצח; throat=גרון; lungs=ריאות; muscle=שריר; heel=עקב; thigh=ירך; beard=זקן; mustache=שפם;
 healthy=בריא; fever=חום; cough=שיעול; headache=כאב ראש; stomachache=כאב בטן; medicine=תרופה; bandage=תחבושת;
 breath=נשימה; voice=קול; sweat=זיעה; tears=דמעות; belly button=טבור;
 sore throat=כאב גרון; pinky=זרת; fist=אגרוף; vaccine=חיסון; hiccups=שיהוקים; snore=לנחור; scratch=שריטה; eyelid=עפעף;
 armpit=בית שחי; bald=קירח; blond=בלונדיני; curly=מתולתל; wrinkles=קמטים; dizzy=מסוחרר; vomit=להקיא; germs=חיידקים;
 first aid=עזרה ראשונה; crutches=קביים; cast=גבס; itch=לגרד`,
`skeleton=שלד; skull=גולגולת; spine=עמוד השדרה; rib=צלע; liver=כבד; kidney=כליה; vein=וריד; nerve=עצב; joint=מפרק;
 pulse=דופק; digestion=עיכול; senses=חושים; sight=ראייה; hearing=שמיעה; taste=טעם; touch=מגע; organ=איבר; allergy=אלרגיה;
 injury=פציעה; wound=פצע; bruise=חבורה; scar=צלקת; freckles=נמשים; dimple=גומת חן; nostril=נחיר; gums=חניכיים; jaw=לסת;
 waist=מותן; posture=יציבה; sneeze=עיטוש;
 intestines=מעיים; cell=תא; immune system=מערכת החיסון; blood pressure=לחץ דם; artery=עורק; eardrum=עור התוף; collarbone=עצם הבריח; diagnosis=אבחנה;
 symptom=תסמין; infection=זיהום; virus=נגיף; surgery=ניתוח; recovery=החלמה; disability=מוגבלות; hygiene=היגיינה; nutrition=תזונה;
 fracture=שבר; bleed=לדמם; stethoscope=סטטוסקופ; X-ray=צילום רנטגן`),
cat("home", "בבית", "🏠",
`house=בית; door=דלת; window=חלון; table=שולחן; chair=כיסא; bed=מיטה; room=חדר; kitchen=מטבח; TV=טלוויזיה; phone=טלפון;
 cup=כוס; clock=שעון; lamp=מנורה; bathroom=חדר אמבטיה; bedroom=חדר שינה; living room=סלון; sofa=ספה; plate=צלחת;
 spoon=כף; fork=מזלג; knife=סכין; shower=מקלחת; towel=מגבת; pillow=כרית; blanket=שמיכה; key=מפתח; floor=רצפה;
 wall=קיר; garden=גינה; toy=צעצוע;
 radio=רדיו; remote control=שלט רחוק; bunk bed=מיטת קומותיים; teddy bear=דובי; doll=בובה; puzzle=פאזל; toilet paper=נייר טואלט; tissue=טישו;
 bottle=בקבוק; jar=צנצנת; box=קופסה; sponge=ספוג; elevator=מעלית; gate=שער; mailbox=תיבת דואר; plant pot=עציץ;
 vase=אגרטל; laptop=מחשב נייד; shampoo=שמפו; hairdryer=מייבש שיער`,
`refrigerator=מקרר; oven=תנור; mirror=מראה; stairs=מדרגות; roof=גג; carpet=שטיח; closet=ארון; ceiling=תקרה;
 toilet=שירותים; sink=כיור; bathtub=אמבטיה; shelf=מדף; drawer=מגירה; curtain=וילון; armchair=כורסה; desk=שולחן כתיבה;
 light bulb=נורה; soap=סבון; toothbrush=מברשת שיניים; toothpaste=משחת שיניים; broom=מטאטא; bucket=דלי; trash can=פח אשפה;
 balcony=מרפסת; yard=חצר; fence=גדר; pot=סיר; pan=מחבת; bowl=קערה; kettle=קומקום;
 ladder=סולם; ironing board=קרש גיהוץ; toaster=טוסטר; lid=מכסה; tray=מגש; pantry=מזווה; garden hose=צינור השקיה; lawn=מדשאה;
 smoke detector=גלאי עשן; battery=סוללה; flashlight=פנס; matches=גפרורים; recycling bin=פח מיחזור; dishes=כלים; ladle=מצקת; cleaning=ניקיון;
 laundry basket=סל כביסה; freezer=מקפיא; corner=פינה; upstairs=למעלה`,
`microwave=מיקרוגל; washing machine=מכונת כביסה; dishwasher=מדיח כלים; vacuum cleaner=שואב אבק; switch=מתג; outlet=שקע;
 faucet=ברז; basement=מרתף; attic=עליית גג; hallway=מסדרון; doorbell=פעמון; chimney=ארובה; apartment=דירה;
 furniture=רהיטים; cupboard=ארון מטבח; heater=תנור חימום; air conditioner=מזגן; tablecloth=מפה; napkin=מפית;
 mattress=מזרן; bed sheet=סדין; lock=מנעול; handle=ידית; decorate=לקשט; tidy=מסודר; messy=מבולגן; dust=אבק; mop=מגב;
 cutting board=קרש חיתוך; blender=בלנדר;
 renovation=שיפוץ; landlord=בעל הבית; rent=שכר דירה; plumbing=אינסטלציה; electricity=חשמל; furnished=מרוהט; spacious=מרווח; storage room=מחסן;
 household appliances=מכשירי חשמל ביתיים; doorstep=מפתן; windowsill=אדן החלון; chandelier=נברשת; wallpaper=טפט; tiles=אריחים; pipe=צינור; leak=דליפה;
 address=כתובת; interior design=עיצוב פנים; maintenance=תחזוקה; intercom=אינטרקום`),
cat("school", "בית ספר", "🎒",
`school=בית ספר; teacher=מורה; student=תלמיד; book=ספר; pen=עט; pencil=עיפרון; eraser=מחק; ruler=סרגל; notebook=מחברת;
 backpack=ילקוט; class=כיתה; paper=נייר; lesson=שיעור; homework=שיעורי בית; test=מבחן; board=לוח; scissors=מספריים;
 glue=דבק; computer=מחשב; break=הפסקה; question=שאלה; answer=תשובה; word=מילה; letter=אות; English=אנגלית; math=חשבון;
 story=סיפור; page=עמוד; map=מפה; sharpener=מחדד;
 bell=צלצול; alphabet=אלפבית; colored pencils=עפרונות צבעוניים; drawing=ציור; sticker=מדבקה; tape=סלוטייפ; worksheet=דף עבודה; raise your hand=להצביע;
 school bus=הסעה; globe=גלובוס; spell=לאיית; school year=שנת לימודים; teachers' room=חדר מורים; copy=להעתיק; color in=לצבוע; cut out=לגזור;
 line=שורה; exercise=תרגיל; Arabic=ערבית; French=צרפתית`,
`principal=מנהל בית הספר; library=ספרייה; pencil case=קלמר; playground=מגרש משחקים; dictionary=מילון; sentence=משפט;
 science=מדעים; history=היסטוריה; geography=גאוגרפיה; art=אמנות; music=מוזיקה; Hebrew=עברית; quiz=חידון; vacation=חופשה;
 chalk=גיר; calculator=מחשבון; lunchbox=קופסת אוכל; schedule=מערכת שעות; subject=מקצוע; spelling=איות; grammar=דקדוק;
 vocabulary=אוצר מילים; explain=להסביר; practice=לתרגל; mistake=טעות; correct=נכון; class trip=טיול שנתי;
 highlighter=מרקר; folder=תיקייה; stapler=שדכן;
 Spanish=ספרדית; computer science=מדעי המחשב; projector=מקרן; printer=מדפסת; handwriting=כתב יד; punctuation=פיסוק; comma=פסיק; question mark=סימן שאלה;
 capital letter=אות גדולה; translate=לתרגם; pronounce=לבטא; underline=לסמן בקו; homeroom teacher=מחנך; attendance=נוכחות; excellent=מצוין; atlas=אטלס;
 poem=שיר; riddle=חידה; reading=קריאה; group work=עבודה בקבוצות`,
`biology=ביולוגיה; chemistry=כימיה; physics=פיזיקה; literature=ספרות; assignment=מטלה; project=פרויקט; presentation=מצגת;
 report card=תעודה; essay=חיבור; paragraph=פסקה; summary=סיכום; title=כותרת; chapter=פרק; textbook=ספר לימוד;
 encyclopedia=אנציקלופדיה; laboratory=מעבדה; experiment=ניסוי; research=מחקר; knowledge=ידע; concentrate=להתרכז;
 memorize=לשנן; discuss=לדון; graduate=לסיים את הלימודים; university=אוניברסיטה; high school=תיכון; kindergarten=גן ילדים;
 absent=נעדר; counselor=יועץ; semester=סמסטר; lecture=הרצאה;
 curriculum=תוכנית לימודים; scholarship=מלגה; campus=קמפוס; tuition=שכר לימוד; evaluate=להעריך; analyze=לנתח; hypothesis=השערה; conclusion=מסקנה;
 theory=תיאוריה; philosophy=פילוסופיה; economics=כלכלה; civics=אזרחות; matriculation exams=בגרות; educational=חינוכי; academic=אקדמי; diligent=חרוץ;
 boarding school=פנימייה; instructions=הוראות; astronomy=אסטרונומיה; psychology=פסיכולוגיה`),
cat("weather", "מזג אוויר", "🌦️",
`sun=שמש; rain=גשם; cloud=ענן; wind=רוח; snow=שלג; hot=חם; cold=קר; sky=שמיים; rainbow=קשת בענן; umbrella=מטרייה;
 summer=קיץ; winter=חורף; spring=אביב; autumn=סתיו; weather=מזג אוויר; warm=חמים; cool=קריר; wet=רטוב; dry=יבש;
 storm=סערה; ice=קרח; sunny=שמשי; rainy=גשום; cloudy=מעונן; season=עונה; snowman=איש שלג; raincoat=מעיל גשם;
 puddle=שלולית; outside=בחוץ; inside=בפנים;
 sunscreen=קרם הגנה; raindrop=טיפת גשם; kite=עפיפון; snowball=כדור שלג; sled=מזחלת; freeze=לקפוא; shade=צל; sunburn=כוויית שמש;
 warm clothes=בגדים חמים; ice cube=קוביית קרח; rainy day=יום גשום; hot day=יום חם; slippery=חלקלק; muddy=בוצי; splash=להתיז; summer vacation=החופש הגדול;
 beach umbrella=שמשייה; cold drink=משקה קר; hot drink=משקה חם; sandcastle=ארמון חול`,
`thunder=רעם; lightning=ברק; fog=ערפל; hail=ברד; flood=שיטפון; temperature=טמפרטורה; forecast=תחזית; degrees=מעלות;
 snowflake=פתית שלג; breeze=משב רוח; heat wave=גל חום; frost=כפור; drizzle=טפטוף; humid=לח; foggy=ערפילי; stormy=סוער;
 snowy=מושלג; thermometer=מדחום; drought=בצורת; melt=להימס; shine=לזרוח; blow=לנשוב; thunderstorm=סופת רעמים;
 sunshine=אור שמש; freezing=קפוא; dew=טל; rain boots=מגפי גשם; clear sky=שמיים בהירים; pleasant=נעים; warm up=להתחמם;
 lightning rod=כליא ברק; downpour=גשם זלעפות; mild=מתון; Celsius=צלזיוס; soaked=רטוב לגמרי; cold wave=גל קור; snowplow=מפלסת שלג; igloo=איגלו;
 wind direction=כיוון הרוח; rainwater=מי גשמים; weather vane=שבשבת; windmill=טחנת רוח; solar energy=אנרגיה סולארית; wildfire=שריפת יער; thaw=הפשרה; sun rays=קרני שמש;
 heating=חימום; weather conditions=תנאי מזג האוויר; dry heat=חום יבש; first rain=היורה`,
`tornado=טורנדו; hurricane=הוריקן; blizzard=סופת שלגים; climate=אקלים; humidity=לחות; precipitation=משקעים;
 evaporation=התאדות; condensation=התעבות; atmosphere=אטמוספרה; partly cloudy=מעונן חלקית; gloomy=קודר; scorching=לוהט;
 haze=אובך; sandstorm=סופת חול; earthquake=רעידת אדמה; avalanche=מפולת שלגים; global warming=התחממות כדור הארץ;
 pollution=זיהום; meteorologist=חזאי; seasonal=עונתי; unpredictable=בלתי צפוי; extreme=קיצוני; shelter=מחסה;
 warning=אזהרה; visibility=ראות; icicle=נטיף קרח; rainy season=עונת הגשמים; heatstroke=מכת חום; frostbite=כוויית קור;
 monsoon=מונסון;
 barometer=ברומטר; air pressure=לחץ אוויר; cold front=חזית קרה; climate change=שינויי אקלים; greenhouse effect=אפקט החממה; ozone layer=שכבת האוזון; UV rays=קרינה אולטרה סגולה; tropical=טרופי;
 arctic=ארקטי; arid=צחיח; satellite image=תמונת לוויין; meteorology=מטאורולוגיה; flash flood=שיטפון בזק; dehydration=התייבשות; carbon dioxide=פחמן דו-חמצני; natural disaster=אסון טבע;
 evacuation=פינוי; water cycle=מחזור המים; mirage=תעתוע; aurora=זוהר קוטבי`),
cat("transport", "תחבורה", "🚌",
`car=מכונית; bus=אוטובוס; train=רכבת; airplane=מטוס; bicycle=אופניים; boat=סירה; ship=אונייה; truck=משאית; taxi=מונית;
 motorcycle=אופנוע; road=כביש; helicopter=מסוק; street=רחוב; traffic light=רמזור; ticket=כרטיס; driver=נהג; wheel=גלגל;
 station=תחנה; airport=שדה תעופה; scooter=קורקינט; ambulance=אמבולנס; fire truck=כבאית; tractor=טרקטור;
 police car=ניידת משטרה; drive=לנהוג; ride=לרכוב; bus stop=תחנת אוטובוס; trip=נסיעה; seat=מושב; rocket=רקטה;
 van=טנדר; jeep=ג'יפ; car seat=כיסא בטיחות; bus driver=נהג אוטובוס; traffic=תנועה; tow truck=גרר; garbage truck=משאית זבל; minibus=מיניבוס;
 stop=לעצור; turn left=לפנות שמאלה; turn right=לפנות ימינה; back seat=מושב אחורי; bike path=שביל אופניים; pedal=דוושה; car wash=שטיפת מכוניות; train tracks=פסי רכבת;
 speed bump=פס האטה; double-decker bus=אוטובוס קומתיים; headlights=פנסי רכב; go by foot=ללכת ברגל`,
`bridge=גשר; seat belt=חגורת בטיחות; passenger=נוסע; parking lot=חניון; gas station=תחנת דלק; sidewalk=מדרכה;
 crosswalk=מעבר חצייה; highway=כביש מהיר; subway=רכבת תחתית; engine=מנוע; tire=צמיג; horn=צופר; brake=בלם;
 sailboat=סירת מפרש; submarine=צוללת; tunnel=מנהרה; traffic jam=פקק; port=נמל; passport=דרכון; suitcase=מזוודה;
 light rail=רכבת קלה; skateboard=סקייטבורד; roller skates=גלגיליות; hot-air balloon=כדור פורח; spaceship=חללית;
 steering wheel=הגה; speed=מהירות; direction=כיוון; turn=לפנות; accident=תאונה;
 boarding pass=כרטיס עלייה למטוס; flight=טיסה; crew=צוות; customs=מכס; security check=בידוק ביטחוני; rowboat=סירת משוטים; life jacket=חגורת הצלה; pier=מזח;
 lighthouse=מגדלור; windshield=שמשה קדמית; license plate=לוחית רישוי; flat tire=פנצ'ר; commute=נסיעה לעבודה; rush hour=שעת עומס; electric scooter=קורקינט חשמלי; route=מסלול;
 timetable=לוח זמנים; conductor=כרטיסן; wagon=קרון; locomotive=קטר`,
`vehicle=רכב; transportation=תחבורה; pedestrian=הולך רגל; intersection=צומת; roundabout=כיכר; traffic sign=תמרור;
 driver's license=רישיון נהיגה; fuel=דלק; garage=מוסך; destination=יעד; departure=יציאה; arrival=הגעה; delay=עיכוב;
 platform=רציף; terminal=טרמינל; runway=מסלול המראה; takeoff=המראה; landing=נחיתה; cargo=מטען; ferry=מעבורת; yacht=יאכטה;
 canoe=קאנו; anchor=עוגן; speed limit=מהירות מותרת; navigation=ניווט; electric car=מכונית חשמלית; carriage=כרכרה;
 cable car=רכבל; overtake=לעקוף; one-way street=רחוב חד-סטרי;
 infrastructure=תשתית; public transportation=תחבורה ציבורית; toll road=כביש אגרה; lane=נתיב; detour=מעקף; collision=התנגשות; turbulence=מערבולת; altitude=גובה טיסה;
 jet lag=יעפת; layover=עצירת ביניים; itinerary=תוכנית נסיעה; freight train=רכבת משא; high-speed train=רכבת מהירה; aviation=תעופה; acceleration=תאוצה; pothole=בור בכביש;
 traffic ticket=דוח תנועה; insurance=ביטוח; driving lesson=שיעור נהיגה; autopilot=טייס אוטומטי`),
cat("jobs", "מקצועות", "👩‍🚒",
`doctor=רופא; nurse=אחות; police officer=שוטר; firefighter=כבאי; farmer=חקלאי; cook=טבח; baker=אופה; pilot=טייס;
 singer=זמר; dancer=רקדן; dentist=רופא שיניים; vet=וטרינר; teacher=מורה; artist=אמן; actor=שחקן; writer=סופר;
 builder=בנאי; waiter=מלצר; soldier=חייל; painter=צייר; mail carrier=דוור; cashier=קופאי; clown=ליצן; job=עבודה;
 worker=עובד; office=משרד; boss=בוס; money=כסף; shop=חנות; fisherman=דייג;
 chef=שף; zookeeper=שומר בגן החיות; magician=קוסם; ice cream seller=מוכר גלידה; work=לעבוד; cleaner=מנקה; police station=תחנת משטרה; fire station=תחנת כיבוי אש;
 tools=כלי עבודה; hammer=פטיש; screwdriver=מברג; butcher=קצב; grocer=ירקן; cowboy=קאובוי; shepherd=רועה צאן; robot=רובוט;
 sailor=מלח; taxi driver=נהג מונית; clinic=מרפאה; bank=בנק`,
`engineer=מהנדס; lawyer=עורך דין; programmer=מתכנת; barber=ספר; photographer=צלם; astronaut=אסטרונאוט; carpenter=נגר;
 plumber=שרברב; gardener=גנן; journalist=עיתונאי; librarian=ספרן; scientist=מדען; mechanic=מכונאי; judge=שופט;
 salesperson=מוכר; secretary=מזכיר; pharmacist=רוקח; architect=אדריכל; electrician=חשמלאי; musician=מוזיקאי;
 lifeguard=מציל; guard=שומר; tour guide=מדריך טיולים; flight attendant=דייל; president=נשיא; manager=מנהל;
 inventor=ממציא; designer=מעצב; salary=משכורת; interview=ראיון;
 receptionist=פקיד קבלה; model=דוגמן; poet=משורר; composer=מלחין; illustrator=מאייר; social worker=עובד סוציאלי; kindergarten teacher=גננת; miner=כורה;
 beekeeper=כוורן; delivery person=שליח; news anchor=מגיש חדשות; chemist=כימאי; biologist=ביולוג; archaeologist=ארכיאולוג; work hours=שעות עבודה; earn=להרוויח;
 hire=להעסיק; workshop=סדנה; travel agent=סוכן נסיעות; florist=מוכר פרחים`,
`accountant=רואה חשבון; psychologist=פסיכולוג; surgeon=מנתח; professor=פרופסור; researcher=חוקר; detective=בלש;
 ambassador=שגריר; mayor=ראש העיר; prime minister=ראש הממשלה; economist=כלכלן; translator=מתרגם; volunteer=מתנדב;
 employer=מעסיק; career=קריירה; profession=מקצוע; unemployed=מובטל; retired=פנסיונר; colleague=עמית לעבודה;
 experience=ניסיון; skill=מיומנות; factory=מפעל; business=עסק; customer=לקוח; meeting=פגישה; shift=משמרת;
 promotion=קידום; entrepreneur=יזם; paramedic=חובש; editor=עורך; producer=מפיק;
 real estate agent=מתווך; diplomat=דיפלומט; minister=שר; consultant=יועץ; investor=משקיע; startup=סטארט-אפ; pediatrician=רופא ילדים; physiotherapist=פיזיותרפיסט;
 freelancer=עצמאי; strike=שביתה; resign=להתפטר; pension=פנסיה; qualifications=כישורים; resume=קורות חיים; contract=חוזה; negotiate=לנהל משא ומתן;
 workplace=מקום עבודה; industry=תעשייה; headquarters=מטה; overtime=שעות נוספות`),
cat("nature", "טבע", "🌳",
`tree=עץ; flower=פרח; sea=ים; river=נהר; mountain=הר; moon=ירח; star=כוכב; grass=דשא; leaf=עלה; forest=יער; beach=חוף;
 sand=חול; stone=אבן; lake=אגם; island=אי; fire=אש; air=אוויר; plant=צמח; wave=גל; mud=בוץ; hill=גבעה; desert=מדבר;
 cave=מערה; seed=זרע; nature=טבע; world=עולם; park=פארק; root=שורש; branch=ענף; sunset=שקיעה;
 rose=ורד; sunflower=חמנייה; tulip=צבעוני; palm tree=עץ דקל; pine tree=עץ אורן; pond=בריכה; rock=סלע; stick=מקל;
 full moon=ירח מלא; shooting star=כוכב נופל; campfire=מדורה; tent=אוהל; camping=קמפינג; pinecone=אצטרובל; daisy=חיננית; plant a tree=לשתול עץ;
 water the plants=להשקות; pick flowers=לקטוף פרחים; anthill=קן נמלים; pebble=חלוק נחל`,
`waterfall=מפל; volcano=הר געש; ocean=אוקיינוס; valley=עמק; field=שדה; nest=קן; sunrise=זריחה; Earth=כדור הארץ;
 jungle=ג'ונגל; stream=נחל; cliff=צוק; soil=אדמה; log=בול עץ; bush=שיח; thorn=קוץ; petal=עלה כותרת; space=חלל;
 planet=כוכב לכת; universe=יקום; smoke=עשן; shell=צדף; hole=חור; path=שביל; oasis=נווה מדבר; meadow=אחו; bloom=לפרוח;
 wild=פראי; environment=סביבה; recycle=למחזר; cactus=קקטוס;
 north=צפון; south=דרום; east=מזרח; west=מערב; oak tree=עץ אלון; canyon=קניון; swamp=ביצה; coast=קו החוף;
 bay=מפרץ; riverbank=גדת הנהר; North Pole=הקוטב הצפוני; vine=גפן; olive tree=עץ זית; wheat=חיטה; weed=עשב שוטה; natural=טבעי;
 solar system=מערכת השמש; Mars=מאדים; telescope=טלסקופ; satellite=לוויין`,
`glacier=קרחון; peninsula=חצי אי; continent=יבשת; equator=קו המשווה; horizon=אופק; galaxy=גלקסיה; comet=שביט;
 eclipse=ליקוי; coral reef=שונית אלמוגים; ecosystem=מערכת אקולוגית; habitat=בית גידול; erosion=סחף; fossil=מאובן;
 mineral=מינרל; crystal=גביש; lava=לבה; crater=מכתש; dune=דיונה; tide=גאות; conservation=שמירת הטבע;
 endangered=בסכנת הכחדה; extinct=נכחד; oxygen=חמצן; gravity=כוח המשיכה; orbit=מסלול; meteor=מטאור; moss=טחב;
 harvest=קציר; landscape=נוף; summit=פסגה;
 constellation=קבוצת כוכבים; photosynthesis=פוטוסינתזה; pollen=אבקה; nectar=צוף; biodiversity=מגוון ביולוגי; renewable energy=אנרגיה מתחדשת; deforestation=בירוא יערות; nature reserve=שמורת טבע;
 species=מינים; fertile=פורה; irrigation=השקיה; evolution=אבולוציה; hemisphere=חצי כדור הארץ; latitude=קו רוחב; archipelago=ארכיפלג; black hole=חור שחור;
 asteroid=אסטרואיד; food chain=שרשרת המזון; sustainable=בר קיימא; wildlife=חיות בר`),
cat("sports", "ספורט", "⚽",
`ball=כדור; soccer=כדורגל; basketball=כדורסל; tennis=טניס; swimming=שחייה; running=ריצה; game=משחק; team=קבוצה;
 player=שחקן; goal=שער; sport=ספורט; pool=בריכה; win=לנצח; lose=להפסיד; race=מרוץ; prize=פרס; medal=מדליה; coach=מאמן;
 volleyball=כדורעף; baseball=בייסבול; kick=לבעוט; champion=אלוף; winner=מנצח; helmet=קסדה; net=רשת; whistle=משרוקית;
 karate=קראטה; judo=ג'ודו; gym=חדר כושר; ping-pong=טניס שולחן;
 jump rope=קפיצה בחבל; hide and seek=מחבואים; tag=תופסת; swing=נדנדה; slide=מגלשה; sandbox=ארגז חול; bowling=באולינג; dodgeball=מחניים;
 marbles=גולות; frisbee=פריזבי; fans=אוהדים; ballet=בלט; yoga=יוגה; push-ups=שכיבות סמיכה; sit-ups=כפיפות בטן; sports day=יום ספורט;
 first place=מקום ראשון; second place=מקום שני; jogging=ריצה קלה; bounce=להקפיץ`,
`referee=שופט; stadium=אצטדיון; gymnastics=התעמלות; skiing=סקי; ice skating=החלקה על קרח; chess=שחמט; court=מגרש;
 cycling=רכיבה על אופניים; surfing=גלישה; trophy=גביע; score=תוצאה; hockey=הוקי; golf=גולף; boxing=אגרוף;
 wrestling=היאבקות; sailing=שיט; diving=צלילה; hiking=טיול רגלי; climbing=טיפוס; marathon=מרתון; Olympics=אולימפיאדה;
 athlete=ספורטאי; training=אימון; goalkeeper=שוער; half-time=מחצית; point=נקודה; rules=חוקים; penalty=פנדל;
 tournament=טורניר; racket=מחבט;
 fencing=סייף; archery=קשתות; pole vault=קפיצה במוט; handball=כדוריד; kayak=קיאק; relay race=מרוץ שליחים; warm-up=חימום; offside=נבדל;
 free kick=בעיטה חופשית; dribble=לכדרר; pass=למסור; score a goal=להבקיע; tie game=תיקו; final=גמר; semifinal=חצי גמר; lap=הקפה;
 finish line=קו הסיום; bench=ספסל; martial arts=אומנויות לחימה; sportswear=בגדי ספורט`,
`league=ליגה; foul=עבירה; captain=קפטן; cheer=לעודד; stretch=להתמתח; opponent=יריב; victory=ניצחון; defeat=הפסד;
 spectators=צופים; competition=תחרות; championship=אליפות; world record=שיא עולם; strategy=אסטרטגיה;
 teamwork=עבודת צוות; fitness=כושר גופני; endurance=סיבולת; sprint=ריצה קצרה; javelin=כידון; high jump=קפיצה לגובה;
 long jump=קפיצה לרוחק; hurdles=משוכות; weightlifting=הרמת משקולות; rowing=חתירה; horse riding=רכיבה על סוסים;
 badminton=בדמינטון; rugby=רוגבי; snowboarding=סנובורד; trampoline=טרמפולינה; scoreboard=לוח תוצאות;
 substitute=שחקן מחליף;
 sportsmanship=רוח ספורטיבית; doping=סימום; disqualify=לפסול; qualify=להעפיל; agility=זריזות; flexibility=גמישות; coordination=קואורדינציה; tactics=טקטיקה;
 amateur=חובבן; professional=מקצועני; sponsor=נותן חסות; transfer=העברה; ranking=דירוג; personal record=שיא אישי; extra time=הארכה; Paralympics=פראלימפיאדה;
 arena=זירה; fitness trainer=מאמן כושר; dumbbell=משקולת; treadmill=הליכון`),
cat("time", "זמן (ימים וחודשים)", "📅",
`day=יום; night=לילה; morning=בוקר; today=היום; tomorrow=מחר; yesterday=אתמול; week=שבוע; month=חודש; year=שנה;
 Sunday=יום ראשון; Monday=יום שני; Tuesday=יום שלישי; Wednesday=יום רביעי; Thursday=יום חמישי; Friday=יום שישי;
 Saturday=שבת; evening=ערב; hour=שעה; minute=דקה; weekend=סוף שבוע; now=עכשיו; later=אחר כך; time=זמן; noon=צהריים;
 afternoon=אחר הצהריים; before=לפני; after=אחרי; always=תמיד; never=אף פעם; soon=בקרוב;
 this week=השבוע; next year=בשנה הבאה; last week=בשבוע שעבר; tonight=הלילה; this morning=הבוקר; every day=כל יום; all day=כל היום; quarter of an hour=רבע שעה;
 lunchtime=שעת ארוחת הצהריים; bedtime=שעת השינה; one o'clock=השעה אחת; last day=היום האחרון; New Year=ראש השנה; until=עד; again=שוב;
 then=אז; hurry=למהר; day off=יום חופש; school day=יום לימודים;
 last night=אתמול בלילה`,
`January=ינואר; February=פברואר; March=מרץ; April=אפריל; May=מאי; June=יוני; July=יולי; August=אוגוסט;
 September=ספטמבר; October=אוקטובר; November=נובמבר; December=דצמבר; second=שנייה; calendar=לוח שנה; date=תאריך;
 holiday=חג; half an hour=חצי שעה; midnight=חצות; daily=יומי; weekly=שבועי; sometimes=לפעמים; usually=בדרך כלל;
 often=לעיתים קרובות; past=עבר; future=עתיד; next week=בשבוע הבא; last year=בשנה שעברה; moment=רגע;
 the day after tomorrow=מחרתיים; the day before yesterday=שלשום;
 half past=וחצי; quarter past=ורבע; quarter to=רבע ל; since=מאז; during=במהלך; already=כבר; a long time=הרבה זמן; hourglass=שעון חול;
 sundial=שעון שמש; nowadays=בימינו; the next day=למחרת; weekday=יום חול; date of birth=תאריך לידה; how long=כמה זמן; forever=לנצח; at first=בהתחלה;
 tomorrow morning=מחר בבוקר; early morning=לפנות בוקר; late at night=מאוחר בלילה; in a while=עוד מעט`,
`century=מאה; decade=עשור; millennium=מילניום; era=עידן; period=תקופה; deadline=מועד אחרון; appointment=תור;
 punctual=דייקן; annual=שנתי; temporary=זמני; permanent=קבוע; eventually=בסופו של דבר; meanwhile=בינתיים;
 recently=לאחרונה; immediately=מיד; rarely=לעיתים רחוקות; previous=קודם; leap year=שנה מעוברת; time zone=אזור זמן;
 stopwatch=שעון עצר; alarm clock=שעון מעורר; dawn=שחר; dusk=בין ערביים; postpone=לדחות; in advance=מראש; on time=בזמן;
 duration=משך זמן; ancient=עתיק; modern=מודרני; monthly=חודשי;
 chronological=כרונולוגי; simultaneously=בו זמנית; occasionally=מדי פעם; timeline=ציר זמן; eternity=נצח; sooner or later=במוקדם או במאוחר; outdated=מיושן; up to date=מעודכן;
 prehistoric=פרהיסטורי; Middle Ages=ימי הביניים; contemporary=עכשווי; routine=שגרה; procrastinate=לדחות דברים; overdue=באיחור; expire=לפוג; time management=ניהול זמן;
 daylight saving time=שעון קיץ; lifetime=כל החיים; interval=מרווח זמן; countdown=ספירה לאחור`),
cat("verbs", "פעלים נפוצים", "🏃",
`eat=לאכול; drink=לשתות; sleep=לישון; run=לרוץ; walk=ללכת; jump=לקפוץ; swim=לשחות; play=לשחק; read=לקרוא; write=לכתוב;
 sing=לשיר; see=לראות; open=לפתוח; close=לסגור; dance=לרקוד; hear=לשמוע; speak=לדבר; sit=לשבת; stand=לעמוד; come=לבוא;
 give=לתת; take=לקחת; buy=לקנות; cook=לבשל; wash=לשטוף; help=לעזור; love=לאהוב; draw=לצייר; laugh=לצחוק; cry=לבכות;
 want=לרצות;
 look=להסתכל; say=להגיד; do=לעשות; cut=לחתוך; clean up=לנקות; hit=להכות; look for=לחפש; come back=לחזור;
 go out=לצאת; enter=להיכנס; turn on=להדליק; turn off=לכבות; call=להתקשר; smile=לחייך; whisper=ללחוש; fix=לתקן;
 lie down=לשכב; get up=לקום; travel=לנסוע לטייל; move=לזוז`,
`know=לדעת; think=לחשוב; learn=ללמוד; teach=ללמד; climb=לטפס; throw=לזרוק; catch=לתפוס; build=לבנות; listen=להקשיב;
 find=למצוא; forget=לשכוח; remember=לזכור; begin=להתחיל; finish=לסיים; carry=לסחוב; push=לדחוף; pull=למשוך;
 wait=לחכות; ask=לשאול; fly=לעוף; sell=למכור; send=לשלוח; show=להראות; tell=לספר; try=לנסות; use=להשתמש;
 need=להזדקק; hide=להתחבא; hold=להחזיק; fall=ליפול; meet=לפגוש; bring=להביא; put=לשים; shout=לצעוק;
 pour=למזוג; borrow=ללוות; spend=להוציא כסף; save=לחסוך; pay=לשלם; check=לבדוק; follow=ללכת אחרי; lead=להוביל;
 arrive=להגיע; leave=לעזוב; happen=לקרות; become=להפוך ל; worry=לדאוג; obey=לציית; rest=לנוח; shake=לנער;
 bake=לאפות; join=להצטרף; explore=לחקור; recognize=לזהות`,
`decide=להחליט; describe=לתאר; compare=להשוות; choose=לבחור; prefer=להעדיף; improve=לשפר; imagine=לדמיין;
 believe=להאמין; understand=להבין; allow=להרשות; refuse=לסרב; agree=להסכים; complain=להתלונן; lend=להשאיל;
 protect=להגן; prepare=להכין; invite=להזמין; notice=לשים לב; suggest=להציע; solve=לפתור; receive=לקבל;
 succeed=להצליח; fail=להיכשל; continue=להמשיך; change=לשנות; collect=לאסוף; breathe=לנשום; promise=להבטיח;
 guess=לנחש; discover=לגלות;
 achieve=להשיג; require=לדרוש; influence=להשפיע; persuade=לשכנע; encourage=לעודד; criticize=למתוח ביקורת; admit=להודות; deny=להכחיש;
 reveal=לחשוף; predict=לחזות; establish=להקים; manage=לנהל; develop=לפתח; respond=להגיב; hesitate=להסס; struggle=להיאבק;
 adapt=להסתגל; insist=להתעקש; avoid=להימנע; pretend=להעמיד פנים`),
cat("adjectives", "תארים נפוצים", "✨",
`big=גדול; small=קטן; happy=שמח; sad=עצוב; good=טוב; bad=רע; new=חדש; old=ישן, זקן; tall=גבוה; long=ארוך; fast=מהיר;
 slow=איטי; beautiful=יפה; short=נמוך, קצר; clean=נקי; dirty=מלוכלך; easy=קל; difficult=קשה; strong=חזק; weak=חלש;
 full=מלא; empty=ריק; heavy=כבד; soft=רך; hungry=רעב; tired=עייף; nice=נחמד; funny=מצחיק; young=צעיר; cute=חמוד;
 ugly=מכוער; round=עגול; closed=סגור; broken=שבור; lucky=בר מזל; silly=טיפשי; best=הכי טוב; real=אמיתי;
 ready=מוכן; alive=חי; naughty=שובב; favorite=אהוב ביותר; awake=ער; lost=אבוד; fun=כיפי; sticky=דביק;
 scary=מפחיד; spicy=חריף; salty=מלוח; crazy=משוגע`,
`rich=עשיר; poor=עני; loud=רועש; quiet=שקט; angry=כועס; afraid=מפחד; brave=אמיץ; smart=חכם; wide=רחב; narrow=צר;
 early=מוקדם; late=מאוחר; sweet=מתוק; sour=חמוץ; thirsty=צמא; busy=עסוק; bored=משועמם; lazy=עצלן; kind=אדיב;
 polite=מנומס; careful=זהיר; dangerous=מסוכן; safe=בטוח; famous=מפורסם; special=מיוחד; strange=מוזר; different=שונה;
 same=זהה; excited=נרגש; surprised=מופתע;
 bitter=מר; exciting=מרגש; simple=פשוט; complicated=מסובך; popular=פופולרי; friendly=ידידותי; shy=ביישן; worried=מודאג;
 disappointed=מאוכזב; grateful=אסיר תודה; fair=הוגן; unfair=לא הוגן; rude=גס רוח; cheap=זול; expensive=יקר; flat=שטוח;
 hidden=נסתר; rare=נדיר; common=נפוץ; clumsy=מגושם`,
`deep=עמוק; thick=עבה; thin=דק; sharp=חד; shallow=רדוד; smooth=חלק; rough=מחוספס; honest=ישר; generous=נדיב;
 selfish=אנוכי; patient=סבלני; curious=סקרן; jealous=מקנא; embarrassed=נבוך; nervous=לחוץ; confident=בטוח בעצמו;
 calm=רגוע; serious=רציני; huge=ענק; tiny=זעיר; useful=שימושי; possible=אפשרי; impossible=בלתי אפשרי; necessary=הכרחי;
 important=חשוב; delicious=טעים; awful=נורא; wonderful=נפלא; fresh=טרי; crowded=צפוף;
 ambitious=שאפתן; responsible=אחראי; reliable=אמין; creative=יצירתי; flexible=גמיש; stubborn=עקשן; modest=צנוע; arrogant=יהיר;
 sensitive=רגיש; mature=בוגר; obvious=ברור; efficient=יעיל; essential=חיוני; enormous=עצום; fragile=שביר; valuable=יקר ערך;
 optimistic=אופטימי; pessimistic=פסימי; mysterious=מסתורי; unique=ייחודי`)
],
// English words close enough in meaning (or a whole and its part) that one must not be a wrong answer for the other
syn: [
 // phrases (everyday conversation)
 ["hello","hi","good morning","good evening","welcome"],["good night","good evening","sweet dreams"],
 ["goodbye","good night","see you tomorrow","see you later","see you soon","see you next week","take care"],
 ["thank you","thank you very much","thank you for your help","gratitude"],["sorry","I'm sorry","I'm sorry I'm late","apologize","forgive"],
 ["how are you?","what's up?","are you OK?","how was your day?","what happened?"],["I'm fine","everything is OK","are you OK?"],
 ["everything is OK","OK","no problem","never mind","it doesn't matter"],["no problem","you're welcome"],["OK","I agree","of course"],
 ["I like it","I love you"],["wait for me","wait","just a moment","moment"],["welcome","you're welcome"],["can you repeat that?","can you explain again?","slowly please"],
 ["where is the bathroom?","can I go to the bathroom?"],["I want water","can I have some water?"],
 ["I'm looking for...","I'm looking for this address","where can I buy...?"],["can you help me?","I need help"],
 ["who is it?","who is speaking?"],["can you hear me?","I can't hear you well"],["I'm sick","it hurts"],
 ["happy holiday","happy new year","holiday","New Year"],["congratulations","good job"],["let's go","hurry up","hurry"],
 ["what is this?","what does it mean?"],["how do you say...?","how do you spell it?","what does it mean?"],
 ["how long","how long does it take?"],["weekend","have a nice weekend"],["yesterday","last night"],
 ["sorry","I'm sorry","sorry I can't come"],["how are you?","how is your family?"],["let's go","let's go to the park","let's go to the movies","let's play"],
 ["I like it","I like to read","I like to play soccer"],["I think that...","I don't think so"],["hi","welcome back"],
 ["I'm scared","I'm worried","I'm nervous"],["don't worry","calm down"],["I'm excited","I'm happy"],["you're right","I agree"],
 ["I disagree","I don't think so"],["I think that...","I think so","in my opinion..."],["I'm not sure","maybe","I don't know","it depends"],
 ["that's a great idea","good idea"],["you did a great job","good job"],["you can do it","don't give up"],
 ["what a nice day","the weather is nice","it's sunny"],["it's raining","it's going to rain"],["it's cold today","I'm cold"],["it's hot today","I'm hot"],
 ["I'm late","we're going to be late","I'm sorry I'm late"],["what time?","what time does it start?","what time is it?"],
 ["I don't feel well","I'm sick","it hurts","I have a headache","my stomach hurts","I have a fever"],["I need a doctor","call an ambulance"],
 ["help!","I need help","can you help me?"],["where is the exit?","where is the emergency exit?"],["I lost my bag","my suitcase is lost","I'm lost"],
 ["I'm going to sleep","time for bed","good night"],["call me","I'll call you back"],["send me a message","I'll text you","leave a message"],
 ["I have no signal","the call got cut off"],["can you speak louder?","I can't hear you well"],["bless you","cheers!"],
 ["what do you like to do?","what's your hobby?"],["let's play","do you want to play?"],["do you want to come over?","would you like to join us?","come with me"],
 ["come with me","come here"],["I can't today","sorry I can't come","maybe another time"],["maybe another time","maybe"],
 ["I'm proud of you","you should be proud of yourself"],["time to go","let's go"],["are you hungry?","I'm hungry"],
 ["nice to see you","nice to meet you","long time no see","welcome back","I'm so glad you came"],["welcome back","welcome"],["say thank you","thank you"],
 ["merry Christmas","happy holiday","happy birthday"],["it's my birthday","happy birthday"],["how much is a ticket?","how much does it cost?"],
 ["I'll be right back","just a moment"],["one more time","again"],["fire!","fire"],["quiet please","quiet"],["brush your teeth","brush teeth"],
 ["turn off the light","turn off"],["clean your room","tidy"],["what a surprise","surprise"],
 // family
 ["brother","little brother"],["sister","big sister"],["sibling","little brother","big sister"],["grandfather","great-grandfather"],
 ["trip","family trip"],["dinner","family dinner","meal"],["story","bedtime story","lullaby"],["cake","birthday cake"],["sleepover","party"],
 // adjectives
 ["quiet","calm"],
 // food
 ["candy","snack"],["candy","chocolate"],["cake","dessert"],["cookie","dessert"],["cake","cookie"],["meal","breakfast"],["meal","lunch"],["meal","dinner"],
 ["nuts","almond"],["nuts","peanut"],["cucumber","pickle"],["chicken","hen"],["pepper","spices"],["meat","steak","sausage","hamburger"],["meat","chicken"],
 ["salad","lettuce"],["vegetables","salad"],["flour","dough"],["lentils","beans","chickpeas"],["oil","butter"],["candy","dessert"],
 // clothes
 ["shoes","sneakers","slippers","boots","sandals","high heels","flip-flops"],["pants","jeans","shorts","leggings","overalls"],["tights","leggings"],["socks","tights"],
 ["coat","jacket","raincoat","blazer"],["jacket","cardigan"],["sweater","sweatshirt","hoodie","cardigan"],["hat","cap","beanie"],["hat","hood"],["shirt","T-shirt"],
 ["glasses","sunglasses"],["clothes","outfit"],["outfit","costume"],["costume","mask"],["jewelry","necklace"],["jewelry","earrings"],["jewelry","bracelet"],["jewelry","brooch"],
 ["brooch","hair clip"],["bag","wallet"],["bag","backpack"],["nightgown","pajamas"],["pajamas","bathrobe"],["fabric","cotton"],["fabric","wool"],["fabric","silk"],["fabric","leather"],
 ["wardrobe","closet"],["suit","tracksuit"],["tight","tights"],["wear","try on"],["tailor","sewing machine"],["thread","needle"],["wristwatch","clock"],
 // animals
 ["dog","puppy"],["cat","kitten"],["sheep","lamb"],["cow","bull"],["horse","pony"],["bear","polar bear","panda"],["deer","reindeer"],["frog","tadpole"],
 ["butterfly","caterpillar"],["crab","lobster","shrimp"],["lizard","chameleon"],["crocodile","lizard"],["leopard","cheetah"],["hen","rooster"],["bird","feather"],["bird","beak"],
 ["mouse","mole"],["pigeon","dove"],["goose","duck"],["seal","dog"],["seahorse","horse"],["camel","llama"],
 // colors
 ["colorful","multicolored"],["shiny","sparkly"],["bright","glowing","neon","vivid"],["pale","light","faded"],["cream","beige","ivory"],["red","scarlet"],["maroon","scarlet"],
 ["purple","lilac","lavender"],["purple","magenta"],["pink","magenta"],["green","olive green","emerald","dark green","light green"],["blue","light blue","dark blue","turquoise"],
 ["yellow","golden","mustard"],["brown","khaki","copper","bronze"],["gray","silver"],["golden","bronze"],["dark","dark blue","dark green"],["light","light blue","light green"],
 ["color","paint","crayons","watercolors"],["paint","brush"],["crayons","marker"],["plain","matte"],["mix","palette"],["spotted","dotted"],["transparent","opaque"],
 // numbers
 ["plus","add"],["minus","subtract"],["total","sum","result","amount"],["double","twice"],["double","multiply"],["multiply","times table"],["approximately","estimate"],
 ["one","once"],["one","first"],["two","pair","both","twice","second"],["twelve","dozen"],["half","quarter"],["half","two"],["count","number","calculate"],["number","digit"],
 ["many","more","maximum"],["few","minimum"],["minus","negative"],["plus","positive"],["fraction","decimal","half","quarter"],["divide","fraction"],["measure","estimate"],
 ["equals","equation"],["difference","subtract"],["three","third"],["four","fourth","quarter"],["five","fifth"],["six","sixth"],["seven","seventh"],["eight","eighth"],
 ["nine","ninth"],["ten","tenth"],["last","minimum"],["one hundred","percent"],
 // family
 ["son","boy"],["daughter","girl"],["children","boy"],["children","girl"],["children","kids"],["friend","best friend"],["man","husband"],["woman","lady"],
 ["grandson","grandchildren"],["granddaughter","grandchildren"],["baby","toddler"],["relatives","family"],["last name","name","nickname"],["sibling","brother","sister","twins"],
 ["grandparents","grandmother","grandfather"],["great-grandmother","grandmother"],["teenager","children"],["adult","man","woman"],["elderly","grandparents"],["love","kiss","hug"],
 ["birthday","party","celebrate"],["wedding","married","bride","groom","engaged"],["anniversary","married"],["ancestors","generation"],["descendant","grandchildren"],
 ["respect","trust"],["support","caring"],["argue","apologize"],["apologize","forgive"],["family tree","ancestors"],["guest","visit"],["childhood","memories"],["household","chores"],
 ["mother","grandmother"],["father","grandfather"],["babysitter","toddler"],["only child","sibling"],["parents","mother","father"],["born","baby"],["uncle","cousin"],["aunt","cousin"],
 // body
 ["mouth","lips"],["hand","arm","wrist","thumb","finger","fingernail"],["leg","foot","thigh","toe","heel","ankle","knee"],["finger","toe","thumb"],["face","cheek","chin","forehead","jaw","dimple"],
 ["eye","eyebrow","eyelash","sight"],["ear","hearing"],["nose","nostril","breath","sneeze"],["tongue","taste"],["tooth","gums","jaw"],["stomach","body","stomachache","digestion","belly button","waist"],
 ["head","headache","brain","skull","forehead"],["pain","headache","stomachache","injury","wound","bruise"],["sick","fever","cough","sneeze","medicine","allergy"],["heart","pulse","chest"],
 ["bone","skeleton","skull","rib","spine","joint"],["blood","vein","heart"],["hair","eyebrow","eyelash","beard","mustache"],["beard","mustache","chin"],["wound","injury","scar","bandage"],
 ["smile","dimple","lips"],["chest","lungs","breath","rib"],["skin","freckles","scar"],["senses","sight","hearing","taste","touch"],["body","organ"],["healthy","sick"],
 ["shoulder","arm","neck","back","spine"],["throat","neck","voice"],["sweat","fever"],["tears","eye"],["muscle","arm"],["kidney","liver","organ"],["nerve","brain"],
 // home
 ["bathroom","toilet","shower","bathtub","sink"],["closet","cupboard","drawer","shelf"],["oven","heater","microwave"],["sofa","armchair","couch"],["table","desk"],["table","tablecloth"],
 ["bed","mattress","bed sheet","blanket","pillow"],["house","apartment","home"],["room","bedroom","living room","bathroom","kitchen"],["yard","garden","balcony"],["lamp","light bulb","switch"],
 ["switch","outlet"],["broom","mop","vacuum cleaner","dust"],["door","doorbell","lock","handle","key"],["pot","pan","kettle","bowl"],["cup","bowl","plate"],["floor","carpet"],
 ["wall","ceiling","roof"],["roof","attic","chimney"],["stairs","basement","attic"],["soap","toothpaste"],["toothbrush","toothpaste"],["sink","faucet"],["fork","knife","spoon"],
 ["napkin","towel","tablecloth"],["kitchen","refrigerator","oven"],["window","curtain"],["tidy","messy"],["trash can","bucket"],["washing machine","dishwasher"],["blender","microwave"],
 ["sofa","living room"],["fence","yard"],["hallway","room"],
 // school
 ["test","quiz"],["class","lesson"],["book","notebook","textbook","dictionary","encyclopedia"],["paper","page"],["word","vocabulary","spelling"],["word","letter","sentence"],
 ["sentence","paragraph"],["story","literature"],["math","calculator"],["teacher","principal","counselor"],["science","biology","chemistry","physics"],
 ["school","high school","kindergarten","university"],["assignment","homework","project"],["pen","pencil","highlighter","chalk"],["eraser","sharpener"],["board","chalk"],
 ["essay","summary","report card"],["title","chapter"],["experiment","laboratory","research"],["learn","practice","memorize"],["mistake","correct"],["break","vacation"],
 ["history","geography"],["map","geography"],["art","music"],["English","Hebrew","grammar"],["library","book"],["playground","break"],["schedule","semester"],["lecture","lesson"],
 ["folder","notebook"],["stapler","glue"],["backpack","pencil case","lunchbox"],["student","graduate"],["explain","discuss"],["knowledge","research"],["question","answer","quiz"],
 ["class trip","vacation"],["concentrate","memorize"],["presentation","project"],
 // weather
 ["hot","warm","scorching","heat wave","heatstroke","sunny"],["cold","cool","freezing","frost","frostbite"],["sun","sunny","sunshine","shine"],["rain","rainy","drizzle","rainy season","precipitation","puddle"],
 ["cloud","cloudy","partly cloudy","gloomy","fog"],["wind","breeze","blow","stormy"],["storm","stormy","thunderstorm","hurricane","tornado","blizzard","sandstorm","monsoon"],
 ["snow","snowy","snowflake","blizzard","snowman","avalanche"],["fog","foggy","haze"],["thunder","thunderstorm","lightning"],["ice","frost","icicle","freezing"],
 ["temperature","degrees","thermometer"],["forecast","meteorologist","warning"],["wet","humid","humidity","rain"],["dry","drought"],["weather","climate","forecast"],
 ["season","seasonal","rainy season","summer","winter","spring","autumn"],["clear sky","sunny"],["pleasant","warm"],["warm up","melt"],["raincoat","umbrella","rain boots"],
 ["evaporation","condensation"],["haze","pollution"],["sky","atmosphere","clear sky"],["outside","shelter"],["flood","rain"],["hail","ice"],["dew","wet"],["visibility","fog"],
 ["global warming","climate"],["extreme","scorching"],["unpredictable","weather"],
 // transport
 ["boat","ship","sailboat","ferry","yacht","canoe","submarine"],["road","street","highway","one-way street"],["street","sidewalk","crosswalk"],["car","taxi","police car","electric car","vehicle"],
 ["train","subway","light rail"],["truck","fire truck","tractor"],["bicycle","bike","cycling"],["station","bus stop","platform","terminal"],["airport","terminal","runway"],["traffic light","traffic sign","speed limit"],
 ["speed","speed limit"],["fuel","gas station"],["garage","parking lot"],["departure","takeoff"],["arrival","landing","destination"],["rocket","spaceship"],["wheel","tire","steering wheel"],
 ["direction","navigation","turn"],["intersection","roundabout"],["crosswalk","pedestrian"],["driver","drive"],["ride","drive"],["trip","journey"],["port","ferry","anchor"],
 ["suitcase","cargo"],["ticket","passport"],["accident","ambulance"],["car","seat"],["horn","brake"],["engine","fuel"],["skateboard","scooter","roller skates"],["airplane","helicopter"],
 ["hot-air balloon","airplane"],["cable car","light rail"],["carriage","horse"],["seat belt","seat"],["delay","traffic jam"],["transportation","vehicle"],["overtake","turn"],["tunnel","bridge"],
 ["driver's license","driver"],["passenger","driver"],
 // jobs
 ["doctor","dentist","vet","surgeon","nurse","paramedic"],["nurse","paramedic"],["artist","painter","designer"],["writer","journalist","editor"],["singer","musician"],["cook","baker"],
 ["police officer","detective","guard"],["scientist","researcher","professor"],["job","profession","career","work"],["worker","employer","boss"],["boss","manager","employer"],
 ["shop","business","factory","office"],["salesperson","cashier","customer"],["lifeguard","guard"],["president","prime minister","mayor","ambassador"],["money","salary"],
 ["teacher","professor"],["builder","carpenter","architect","engineer"],["electrician","plumber","mechanic"],["programmer","engineer"],["gardener","farmer"],["actor","dancer","singer"],
 ["pilot","flight attendant","astronaut"],["translator","editor"],["meeting","interview"],["experience","skill"],["promotion","salary"],["retired","unemployed"],["colleague","worker"],
 ["volunteer","worker"],["photographer","producer"],["inventor","scientist","entrepreneur"],["secretary","manager"],["fisherman","farmer"],["clown","actor"],["librarian","writer"],
 ["judge","lawyer"],["tour guide","flight attendant"],["shift","job"],["soldier","guard"],["barber","designer"],["pharmacist","doctor"],["accountant","economist"],["psychologist","doctor"],
 // nature
 ["sea","ocean","lake","wave","tide"],["river","stream","waterfall"],["mountain","hill","volcano","summit","cliff"],["stone","rock","mineral","crystal","fossil"],["world","Earth","planet","universe"],
 ["star","planet","comet","meteor","galaxy"],["space","universe","galaxy"],["beach","sand","shell","dune"],["forest","jungle","tree"],["tree","bush","log","branch","root","leaf"],
 ["flower","petal","bloom","plant"],["plant","seed","root","moss","cactus"],["fire","smoke","lava","volcano"],["field","meadow","grass","harvest"],["nature","environment","landscape","habitat","ecosystem"],
 ["desert","oasis","dune","cactus"],["hole","cave","crater"],["endangered","extinct"],["air","oxygen"],["soil","mud","sand"],["sunset","sunrise","horizon"],["moon","eclipse","orbit"],
 ["glacier","icicle"],["island","peninsula","continent"],["valley","cliff"],["path","park"],["coral reef","shell"],["wild","jungle"],["recycle","conservation","environment"],
 ["gravity","orbit"],["erosion","soil"],["nest","bird"],["thorn","cactus"],["equator","horizon"],
 // sports
 ["win","winner","victory","champion","championship"],["lose","defeat"],["prize","trophy","medal"],["running","race","marathon","sprint"],["game","competition","tournament","championship","league"],
 ["sport","fitness","training","gym"],["coach","training","captain"],["player","athlete","substitute","captain","goalkeeper"],["score","point","scoreboard","goal"],["court","stadium","gym"],
 ["swimming","diving","pool","surfing"],["skiing","snowboarding","ice skating"],["tennis","ping-pong","badminton","racket"],["foul","penalty"],["referee","whistle","rules"],
 ["cheer","spectators"],["opponent","team"],["fitness","endurance"],["high jump","long jump","hurdles"],["sailing","rowing","surfing"],["cycling","horse riding"],["soccer","goalkeeper","penalty"],
 ["ball","soccer","basketball","volleyball","baseball"],["boxing","wrestling","karate","judo"],["climbing","hiking"],["kick","soccer"],["helmet","cycling"],["net","volleyball","tennis"],
 ["Olympics","championship","medal"],["world record","champion"],["teamwork","team"],["stretch","gymnastics","fitness"],["half-time","game"],["strategy","coach"],["weightlifting","gym"],
 ["javelin","sprint"],["trampoline","gymnastics"],["rugby","soccer"],["hockey","ice skating"],["golf","racket"],["chess","game"],["stretch","fitness"],
 // time
 ["day","today","daily"],["night","evening","midnight","dusk"],["morning","dawn","sunrise"],["noon","afternoon","lunch"],["week","weekend","weekly","next week"],["month","monthly"],
 ["year","annual","last year","leap year"],["hour","half an hour","minute"],["minute","second","moment"],["now","immediately","today"],["later","soon","eventually","after"],
 ["before","previous","past","yesterday"],["often","usually","always","daily"],["rarely","never","sometimes"],["time","period","era","duration"],["calendar","date"],
 ["deadline","appointment"],["on time","punctual"],["century","decade","millennium","era"],["ancient","past","old"],["modern","new","future"],["tomorrow","future","soon"],
 ["temporary","moment"],["permanent","always"],["stopwatch","alarm clock","clock","time"],["holiday","weekend","vacation"],["postpone","later","delay"],["in advance","before","early"],
 ["meanwhile","now"],["recently","yesterday","last year"],["time zone","hour"],
 // verbs
 ["hear","listen"],["see","look","watch","notice"],["speak","talk","say","tell"],["start","begin"],["finish","end"],["learn","study","teach"],["know","understand","remember"],
 ["think","believe","imagine","guess","decide"],["want","need","prefer","love","like"],["give","lend","bring","send"],["take","receive","catch","hold","collect"],["carry","hold","bring"],
 ["find","discover","notice"],["choose","decide","prefer"],["agree","allow"],["cook","prepare"],["change","improve"],["wash","clean"],["show","describe","explain"],
 ["help","protect","support"],["try","fail","succeed"],["continue","finish"],["shout","cry","speak"],["laugh","smile"],["run","walk","come"],["fly","jump","fall"],
 ["sit","stand"],["eat","drink","cook"],["sleep","rest"],["open","close"],["push","pull","throw"],["throw","catch"],["climb","jump"],["dance","sing","play"],
 ["read","write","draw"],["ask","suggest","invite"],["meet","invite"],["forget","remember"],["promise","agree"],["complain","refuse"],["buy","sell"],["breathe","sleep"],
 ["hide","find"],["put","use"],["solve","guess"],["compare","describe"],["wait","continue"],
 // adjectives
 ["big","huge","large","tall"],["small","tiny","little","short"],["happy","excited"],["beautiful","cute","nice","wonderful","pretty"],["good","nice","kind","wonderful"],["bad","awful"],
 ["difficult","hard","impossible"],["quiet","calm"],["afraid","nervous","scared"],["angry","mad","jealous"],["strange","different","special","surprised"],["safe","careful","confident"],
 ["thin","narrow"],["thick","wide","heavy"],["kind","generous","polite","nice"],["funny","silly"],["delicious","sweet","good"],["important","necessary","special"],
 ["fresh","new"],["clean","tidy"],["smart","clever"],["fast","quick","early"],["slow","late","lazy"],["tired","bored","lazy"],["deep","long"],["shallow","short"],["smooth","soft"],
 ["rough","sharp"],["honest","good"],["selfish","jealous"],["patient","calm"],["curious","surprised","excited"],["embarrassed","nervous"],["serious","important"],
 ["useful","necessary","important"],["possible","easy"],["crowded","full","busy","loud"],["empty","quiet"],["rich","famous"],["poor","weak"],["strong","brave"],["young","new"],
 ["old","ancient"],["dangerous","afraid"],["same","similar"],["hungry","thirsty"],["sour","sweet"],
 // added
 ["potato","french fries","chips","sweet potato"],["sausage","hot dog"],["lemon","lemonade","lime"],["bread","toast","pita"],["cake","donut","cupcake","pie","dessert"],["cookie","cracker"],["chocolate","hot chocolate","milkshake"],["butter","peanut butter","peanut"],["milk","milkshake","cream"],["pasta","spaghetti","noodles"],["candy","lollipop","gum","snack"],["ice cream","popsicle"],["juice","soda","lemonade"],["food","meal"],["meat","meatballs","shawarma"],["cereal","oatmeal"],["orange","tangerine","grapefruit"],["strawberry","raspberry","blueberry"],["egg","omelet"],["soup","stew"],["onion","leek"],["spices","cumin","cinnamon","ginger","parsley","mint"],["nuts","sunflower seeds","sesame","tahini"],["chickpeas","falafel"],["recipe","ingredients"],["pancake","waffle"],["melon","watermelon"],["tuna","salmon"],["vegetables","vegetarian"],["shirt","tank top","T-shirt","turtleneck"],["gloves","mittens"],["tie","bow tie"],["bag","handbag","wallet"],["pants","sweatpants","tracksuit"],["hat","sun hat","swimming cap","cap"],["hair clip","hair tie","headband","ribbon"],["comb","hairbrush"],["wear","get dressed","try on","button up"],["take off","change clothes","get dressed"],["coat","down jacket","cape","poncho"],["swimsuit","bikini","swimming cap"],["glasses","sunglasses","goggles"],["dress","wedding dress","tutu","skirt"],["apron","bib"],["sew","knit","thread","needle","sewing machine","seam","hem","embroidery","tailor"],["safety pin","brooch","needle"],["fabric","lace","velvet","linen","denim","cotton","wool","silk","fleece"],["jeans","denim"],["sweater","turtleneck","fleece"],["laundry","dryer","clothespin","stain"],["sale","shopping","price"],["label","size"],["sleeve","short sleeves","sleeveless"],["tight","fit"],["fashion","stylish","elegant"],["casual","comfortable"],["ribbon","knot","bow tie"],["belt","belt buckle"],["sequins","embroidery"],["earmuffs","beanie","scarf"],["measuring tape","tailor"],["wrinkled","fold"],["scarf","keffiyeh"],["galabiya","dress","nightgown","bathrobe"],["costume","wig","mask","cape"],["crown","headband"],["hen","chick","duck","duckling","goose"],["fish","goldfish","fish tank","fin"],["zoo","cage","pet store"],["animal","mammal"],["animal","reptile"],["animal","amphibian"],["animal","predator"],["animal","prey"],["animal","bug"],["bug","beetle"],["bug","cockroach"],["bug","wasp"],["bug","dragonfly"],["bug","firefly"],["bug","bee"],["bug","ant"],["bug","mosquito"],["bug","ladybug"],["bug","grasshopper"],["bird","eagle"],["bird","crow"],["bird","sparrow"],["bird","seagull"],["bird","stork"],["bird","chick"],["bird","duckling"],["bird","hawk"],["bird","pigeon"],["bird","owl"],["bird","parrot"],["reptile","lizard"],["reptile","crocodile"],["reptile","snake"],["reptile","turtle"],["reptile","chameleon"],["amphibian","frog"],["amphibian","toad"],["amphibian","tadpole"],["mammal","dog"],["mammal","cat"],["mammal","horse"],["mammal","cow"],["mammal","lion"],["mammal","monkey"],["mammal","whale"],["mammal","dolphin"],["wing","feather"],["predator","prey","hunt"],["eagle","hawk"],["lion","lioness","cub","mane","roar"],["cow","bull","herd","buffalo"],["pig","wild boar","guinea pig"],["bee","wasp","beehive"],["dog","doghouse","puppy"],["spider","spider web"],["paw","claw","hoof"],["frog","toad","tadpole"],["monkey","gorilla","chimpanzee"],["leopard","cheetah","jaguar"],["caterpillar","cocoon","butterfly"],["mouse","rat","hamster","guinea pig"],["seal","walrus"],["octopus","squid"],["fur","mane","feather"],["red","dark red","maroon","scarlet"],["brown","light brown","dark brown","beige","khaki"],["pink","light pink"],["gray","dark gray","light gray","silver"],["black","white","black and white"],["purple","dark purple","light purple","lilac","lavender","indigo","magenta"],["green","mint green","lime green","light green","dark green","olive green","emerald"],["light blue","sky blue","cyan","turquoise"],["blue","indigo","dark blue"],["orange","coral","amber"],["colorless","transparent","plain"],["metallic","shiny","silver","golden","copper","bronze"],["pastel","pale","light"],["rust","copper"],["zero","nothing"],["all","total","sum"],["many","countless","how many"],["addition","add","plus","sum","total"],["subtraction","subtract","minus","difference"],["multiplication","multiply","times table","double","triple","multiple","twice"],["division","divide","divisible","remainder","fraction"],["greater than","more","maximum","plus"],["less than","few","minimum","minus"],["one third","third","fraction","ratio","percent"],["three quarters","quarter","fraction"],["half","one third","three quarters"],["percent","ratio","probability","statistics"],["kilogram","gram","weight"],["meter","centimeter","kilometer","measure","perimeter","diameter"],["liter","amount"],["solution","result","answer"],["formula","equation","variable"],["both","pair","two","twice"],["next","last","first"],["digit","unit","tens","number"],["area","perimeter"],["prime number","number"],["round off","estimate","approximately"],["graph","statistics","average"],["calculate","solution"],["one thousand","two thousand","ten thousand","one hundred thousand"],["million","billion","trillion","one hundred thousand"],["one hundred","two hundred","three hundred","five hundred"],["king","queen","prince","princess"],["thank you","gratitude"],["family photo","photo","memories"],["birthday","birthday cake","happy birthday","party","candles","balloon","celebrate","congratulations"],["gift","surprise","wish"],["invitation","guest","party","visit"],["picnic","party","visit"],["alone","only child","independent"],["everyone","people","family","community"],["friend","best friend","friendship","classmate"],["fight","argue","conflict"],["manners","respect","please"],["advice","support"],["permission","trust"],["baby","toddler","baby carriage","crib","pacifier","lullaby","pregnant"],["mother","stepmother"],["father","stepfather"],["brother","brother-in-law","sibling"],["parents","stepmother","stepfather"],["wedding","ceremony","married","bride","groom"],["widow","married","husband"],["orphan","adopt"],["neighbor","neighborhood","community"],["teenager","adolescence"],["elderly","old age"],["compromise","agree","apologize"],["loyalty","trust","respect","empathy","caring"],["jealousy","argue"],["upbringing","childhood","grow up"],["patience","support"],["good luck","congratulations","wish"],["photo","memories"],["hobby","tradition"],["secret","privacy"],["pain","hurt","toothache","sore throat","headache","stomachache","injury","wound"],["tooth","teeth","brush teeth","toothache","baby tooth","gums","toothbrush"],["sick","fever","cough","runny nose","sore throat","hiccups","vomit","dizzy","infection","virus","germs","symptom","allergy","sneeze","rash"],["medicine","vaccine","first aid","bandage","hospital","surgery","diagnosis","recovery","stethoscope","X-ray","cast","crutches"],["sleep","nap","yawn","sleepy","wake up","snore"],["eye","eyelid","blink","eyelash","eyebrow","sight"],["hand","right hand","left hand","clap","fist","thumb","finger","pinky","wrist"],["finger","pinky","thumb"],["nose","runny nose","smell","nostril"],["feel","touch","senses","smell","taste","hearing","sight"],["hair","haircut","bald","blond","curly"],["skin","scratch","itch","wrinkles","rash","tickle","bruise","scar","wound"],["cold","shiver"],["grow","healthy"],["ear","eardrum","hearing"],["blood","blood pressure","artery","vein","bleed","pulse","heart"],["bone","collarbone","fracture","skeleton","cast","rib","skull"],["stomach","intestines","digestion","stomachache"],["throat","sore throat"],["healthy","hygiene","nutrition","immune system","vaccine"],["injury","fracture","wound","scratch","disability","crutches"],["cell","organ"],["arm","armpit"],["virus","germs","infection","vaccine","immune system"],["TV","radio","remote control"],["bed","bunk bed","crib","mattress"],["toy","teddy bear","doll","puzzle"],["toilet","toilet paper","bathroom"],["tissue","napkin","toilet paper","towel"],["bottle","jar","box","vase","cup","bucket"],["box","mailbox","drawer"],["sponge","soap","dish soap","mop","cleaning","dust","tidy"],["stairs","elevator","ladder","upstairs","basement","attic"],["gate","door","fence","doorstep","doorbell","intercom"],["plant pot","vase","garden","lawn","garden hose","yard"],["computer","laptop"],["soap","shampoo","toothpaste"],["hairdryer","washing machine"],["lamp","flashlight","light bulb","chandelier","battery","switch","outlet","electricity"],["pot","pan","lid","ladle","kettle","bowl","plate","dishes","tray","spoon","toaster"],["closet","cupboard","pantry","storage room","shelf","drawer","basement"],["trash can","recycling bin","bucket"],["refrigerator","freezer","oven","microwave","dishwasher","household appliances","washing machine","toaster","blender","vacuum cleaner","heater","air conditioner"],["laundry basket","washing machine","hanger"],["corner","wall","ceiling","floor","room"],["apartment","house","rent","landlord","address","furniture","furnished","spacious"],["renovation","maintenance","decorate","interior design","wallpaper","tiles","plumbing","pipe","leak"],["faucet","sink","pipe","plumbing","leak"],["window","windowsill","curtain"],["wall","wallpaper"],["floor","tiles","carpet"],["smoke detector","chimney"],["matches","chimney"],["cub","puppy","kitten"],["pencil","colored pencils","crayons","sharpener","pencil case"],["art","drawing","color in","draw"],["glue","tape","sticker"],["scissors","cut out"],["homework","worksheet","exercise","assignment","practice"],["question","question mark","raise your hand","riddle","quiz"],["spelling","spell","alphabet","letter","capital letter","handwriting","pronounce"],["English","Hebrew","Arabic","French","Spanish","translate","vocabulary","grammar"],["school","school bus","school year","boarding school","high school","kindergarten"],["teacher","teachers' room","homeroom teacher","principal","counselor"],["geography","globe","atlas","map"],["computer","computer science","printer","projector"],["punctuation","comma","question mark","sentence","grammar"],["reading","story","book","literature","poem","textbook"],["line","underline","ruler","sentence"],["copy","memorize"],["excellent","correct","report card"],["attendance","absent"],["group work","project","presentation"],["curriculum","subject","schedule","semester"],["scholarship","tuition","university","campus","graduate","lecture","academic"],["evaluate","analyze","research","hypothesis","conclusion","theory","experiment","laboratory","science"],["philosophy","economics","civics","history","psychology","astronomy","science","biology","chemistry","physics"],["matriculation exams","test","quiz","report card"],["educational","academic","knowledge"],["diligent","concentrate","practice"],["instructions","explain"],["bell","break","schedule"],["sun","sunscreen","sunburn","shade","sun rays","sunshine","sunny","beach umbrella","solar energy","UV rays"],["rain","raindrop","rainy day","downpour","rainwater","drizzle","first rain","rainy","umbrella","raincoat","puddle","flood","flash flood"],["snow","snowball","sled","snowman","snowflake","snowplow","blizzard","snowy"],["cold","freeze","igloo","ice","ice cube","freezing","cold wave","cold drink","frost","icicle","thaw","cold front"],["hot","hot day","hot drink","heat wave","dry heat","warm","warm clothes","heating","scorching","heatstroke","sunburn"],["wet","soaked","muddy","slippery","splash","puddle"],["wind","weather vane","windmill","wind direction","kite","breeze","blow"],["summer","summer vacation","sandcastle","sunscreen"],["beach umbrella","umbrella"],["mild","pleasant","warm"],["temperature","Celsius","degrees","thermometer"],["weather","weather conditions","forecast","meteorology","meteorologist","barometer","air pressure","satellite image"],["climate","climate change","global warming","greenhouse effect","carbon dioxide","ozone layer","pollution"],["drought","arid","dehydration","dry"],["tropical","arctic","humid"],["lightning","lightning rod","thunder","thunderstorm"],["natural disaster","evacuation","earthquake","hurricane","tornado","flood","wildfire","shelter","warning"],["water cycle","evaporation","condensation","precipitation","rainwater"],["aurora","mirage","rainbow"],["wildfire","heat wave","drought"],["car","van","jeep","electric car","car seat","car wash","back seat","headlights","windshield","license plate"],["truck","van","tow truck","garbage truck"],["bus","minibus","double-decker bus","bus driver","bus stop"],["driver","bus driver","taxi driver"],["train","train tracks","wagon","locomotive","freight train","high-speed train","subway","light rail","conductor","platform"],["traffic","traffic jam","rush hour","commute","traffic light","traffic sign","traffic ticket"],["stop","brake","bus stop"],["turn","turn left","turn right","direction","detour","roundabout"],["seat","car seat","back seat","seat belt"],["bicycle","bike path","pedal"],["road","bike path","lane","route","highway","toll road","pothole","speed bump","street","sidewalk"],["walk","go by foot","pedestrian","sidewalk","crosswalk"],["airplane","flight","boarding pass","airport","layover","jet lag","turbulence","altitude","aviation","autopilot","takeoff","landing","runway","terminal","crew"],["security check","customs","passport"],["boat","rowboat","raft","canoe","sailboat","ferry","yacht","ship","life jacket","pier","lighthouse","port","anchor"],["tire","flat tire","wheel"],["scooter","electric scooter"],["timetable","departure","arrival","delay"],["trip","itinerary","route","commute","destination"],["accident","collision"],["driver's license","driving lesson","insurance","traffic ticket"],["transportation","public transportation","infrastructure"],["speed","acceleration","speed limit","speed bump"],["cook","chef","baker"],["guard","zookeeper"],["magician","clown","actor"],["ice cream seller","salesperson","grocer"],["work","job","worker","office","business","work hours","workplace","career","profession","earn","hire"],["police officer","police station","detective"],["firefighter","fire station"],["tools","hammer","screwdriver","workshop","carpenter","builder","mechanic","plumber","electrician"],["butcher","grocer","salesperson","shop","florist","cashier"],["farmer","cowboy","shepherd","beekeeper","gardener"],["sailor","fisherman"],["doctor","nurse","clinic","pediatrician","physiotherapist","paramedic","surgeon","dentist","pharmacist","vet"],["bank","money","salary","investor","economist","accountant","pension"],["robot","programmer","engineer","inventor"],["model","designer","photographer"],["poet","writer","editor","journalist","composer","musician","singer","illustrator","artist","painter"],["social worker","psychologist","volunteer"],["kindergarten teacher","teacher","babysitter"],["delivery person","mail carrier"],["news anchor","journalist","producer"],["chemist","biologist","archaeologist","scientist","researcher","professor"],["travel agent","tour guide","real estate agent","salesperson"],["diplomat","ambassador","minister","prime minister","president","mayor"],["consultant","psychologist","lawyer"],["startup","entrepreneur","business","investor"],["strike","resign","unemployed","retired","pension"],["resume","interview","qualifications","experience","skill","career"],["contract","negotiate","business","meeting"],["industry","factory","business"],["headquarters","office"],["overtime","shift","work hours"],["miner","worker"],["cleaner","worker"],["flower","rose","sunflower","tulip","daisy","pick flowers","petal","bloom","pollen","nectar"],["tree","palm tree","pine tree","oak tree","olive tree","plant a tree","log","branch","root","pinecone"],["lake","pond","swamp","stream","river","riverbank"],["stone","rock","pebble","cliff","mineral","crystal"],["stick","branch","log"],["moon","full moon"],["star","shooting star","constellation","meteor","comet","asteroid"],["fire","campfire","smoke"],["tent","camping","campfire"],["plant","plant a tree","water the plants","irrigation","weed","seed","grass","moss"],["ant","anthill"],["north","south","east","west","North Pole","equator","hemisphere","latitude"],["valley","canyon","cliff","cave"],["beach","coast","bay","sea","ocean","wave","shell","tide","island","archipelago","peninsula"],["vine","grapes"],["wheat","harvest","field","flour"],["nature","natural","wild","wildlife","environment","ecosystem","habitat","nature reserve","conservation","biodiversity","species"],["planet","Mars","solar system","space","universe","galaxy","black hole","orbit","Earth","satellite","telescope","gravity"],["photosynthesis","oxygen","leaf","plant"],["pollen","bloom"],["renewable energy","sustainable","recycle","environment"],["deforestation","forest","endangered","extinct"],["fertile","soil","harvest"],["evolution","fossil","species"],["food chain","habitat","ecosystem"],["game","jump rope","hide and seek","tag","dodgeball","marbles","frisbee","bowling"],["playground","swing","slide","sandbox"],["fans","spectators","cheer"],["ballet","gymnastics","yoga","stretch","flexibility"],["push-ups","sit-ups","training","fitness","warm-up","stretch","dumbbell","treadmill","weightlifting"],["running","jogging","race","marathon","sprint","relay race","lap","finish line","treadmill"],["first place","second place","winner","champion","victory","medal","trophy","prize","ranking"],["ball","bounce","dribble","pass","kick","free kick"],["fencing","archery","martial arts","karate","judo","boxing","wrestling"],["high jump","long jump","pole vault"],["handball","basketball","volleyball","soccer"],["kayak","rowing","sailing"],["offside","foul","penalty","free kick","referee"],["score a goal","goal","score","point"],["tie game","score","win","lose","victory","defeat"],["final","semifinal","tournament","championship","competition"],["bench","substitute"],["sportswear","helmet"],["sportsmanship","teamwork"],["doping","disqualify","foul"],["qualify","competition","tournament"],["agility","endurance","fitness","flexibility","coordination"],["tactics","strategy"],["amateur","professional","athlete","player"],["sponsor","transfer","league"],["personal record","world record"],["extra time","half-time"],["Paralympics","Olympics"],["arena","stadium","court","gym"],["fitness trainer","coach"],["week","this week","last week","next week","weekly","weekday","weekend"],["year","next year","last year","New Year","annual","leap year"],["night","tonight","late at night","midnight","bedtime"],["morning","this morning","early morning","dawn","good morning"],["day","every day","all day","daily","day off","school day","last day","the next day","weekday"],["minute","half an hour","quarter of an hour","hour","half past","quarter past","quarter to"],["noon","lunchtime","afternoon"],["one o'clock","what time is it?","hour","clock"],["last day","last year","last week"],["until","since","during","meanwhile"],["again","once","twice","often"],["then","later","after","soon","in a while","eventually"],["hurry","immediately","now","soon"],["holiday","day off","vacation","weekend","New Year"],["already","recently","before"],["a long time","forever","eternity","always","lifetime","how long","duration"],["stopwatch","hourglass","sundial","clock","alarm clock","countdown"],["nowadays","now","today","modern","contemporary","up to date"],["tomorrow","the next day","the day after tomorrow","future"],["date","date of birth","birthday","calendar"],["at first","before","begin"],["tomorrow morning","tomorrow","morning","the next day"],["chronological","timeline","history","period","era"],["simultaneously","meanwhile"],["occasionally","sometimes","rarely"],["outdated","ancient","old","past","prehistoric","Middle Ages"],["routine","daily","usually","schedule"],["procrastinate","postpone","delay","overdue"],["overdue","late","deadline","expire"],["time management","schedule","time","deadline"],["daylight saving time","time zone"],["interval","period","duration","break"],["weekday","weekend"],["see","look","look for","notice","find","recognize"],["speak","say","tell","shout","whisper","respond","ask"],["do","make","use","try"],["cut","break"],["wash","clean up"],["hit","push","throw","kick"],["look for","find","discover","hide","explore"],["come back","come","return","arrive","bring"],["go out","leave","enter","come"],["turn on","turn off","open","close"],["call","invite","shout"],["laugh","smile"],["fix","build","change","improve","solve"],["lie down","sleep","sit","rest","fall"],["get up","stand","wake up","climb"],["travel","fly","drive","ride","move","walk","run"],["move","push","pull","carry"],["pour","drink","fill"],["borrow","lend","take","receive","give"],["spend","buy","pay","sell","save"],["check","try","compare","test"],["follow","lead","meet","join","continue"],["happen","become","change"],["worry","fear","hesitate"],["obey","agree","allow","listen"],["shake","hold","catch"],["bake","cook","prepare"],["achieve","succeed","win","finish"],["require","need","want","insist"],["influence","change","persuade","encourage","suggest","support"],["criticize","complain","refuse","deny"],["admit","agree","believe","apologize"],["reveal","show","tell","discover"],["predict","guess","imagine","think"],["establish","build","begin","develop"],["manage","lead","decide","help"],["develop","improve","grow"],["struggle","try","fail","fight"],["adapt","change","learn"],["avoid","refuse","hide"],["pretend","imagine","play","lie"],["ugly","beautiful","awful"],["round","smooth","flat"],["closed","empty","quiet"],["broken","dirty","old"],["lucky","happy","rich"],["silly","funny","crazy","stupid","ridiculous"],["best","good","wonderful","excellent","favorite"],["real","honest","same"],["ready","prepared","early","busy"],["alive","young","healthy","awake"],["naughty","bad","rude","lazy"],["awake","tired","bored"],["lost","afraid","confused","strange"],["fun","funny","exciting","happy","wonderful"],["sticky","thick","soft"],["scary","dangerous","afraid","strange","mysterious"],["spicy","salty","sour","sweet","bitter","delicious","hot"],["crazy","strange","special"],["simple","easy","possible","ordinary","common"],["complicated","difficult","impossible"],["popular","famous","common"],["friendly","kind","nice","polite","generous"],["shy","embarrassed","nervous","quiet","modest"],["worried","nervous","afraid","sad"],["disappointed","sad","angry"],["grateful","happy","polite","kind"],["fair","honest","good","same"],["unfair","selfish","bad","jealous"],["rude","selfish","angry","arrogant"],["cheap","poor","special"],["expensive","rich","special","valuable"],["flat","thin","narrow","shallow","smooth"],["hidden","mysterious","special","strange","rare"],["rare","special","strange","different","unique"],["common","same","ordinary","similar"],["clumsy","slow","careful"],["ambitious","brave","confident","serious"],["responsible","careful","serious","reliable","mature","honest","patient"],["creative","smart","special","curious","unique"],["flexible","soft","patient"],["stubborn","serious","selfish","brave"],["modest","polite","kind"],["arrogant","confident","selfish"],["sensitive","careful","soft","kind","fragile"],["mature","serious","calm","old"],["obvious","easy","clear","possible"],["efficient","useful","fast","important"],["essential","necessary","important","useful","valuable"],["enormous","huge","big","wide"],["fragile","weak","thin","soft"],["optimistic","happy","confident"],["pessimistic","sad","afraid"],["unique","special","different","strange"],["boss","chef"],["today","all day","last day","nowadays"],["snow","ice cube"],["hail","cold wave"],["trip","flight"],["platform","pier"],["carriage","wagon"],["ticket","boarding pass","traffic ticket"],["route","runway","bike path"],["dry","dry heat"],["nest","anthill"],["stream","pebble"],["worker","social worker"],["job","tools"],["drive","driving lesson","driver's license"],["do","pretend"],["walk","follow"],["tomorrow","this morning"],["evening","tonight"],["hour","lunchtime","bedtime","daylight saving time","hourglass","sundial"],["time","how long","a long time","occasionally","in a while","lifetime","timeline","time management","what time is it?"],["moment","in a while"],["afternoon","sooner or later","later"],["sport","sports day","sportswear","athlete"],["game","tie game"],["hole","black hole"],["Earth","hemisphere"],["landscape","natural"],["science","computer science"],["ball","handball"],["moon","satellite"],["good","cheap"]
],
// Hebrew translations that mean (nearly) the same thing, used also for the player's own word lists
synHe: [
 ["גדול","ענק"],["קטן","זעיר","קטנטן"],["שמח","עליז","מאושר"],["יפה","נאה"],["מהיר","זריז"],["חכם","נבון","פיקח"],["חם","חמים"],
 ["קר","קריר"],["ים","אוקיינוס"],["הר","גבעה"],["כביש","רחוב","דרך"],["סירה","אונייה","ספינה"],["אמן","צייר"],["לשמוע","להקשיב"],
 ["לראות","להסתכל","לצפות"],["לדבר","לומר","להגיד","לספר"],["לסיים","לגמור"],["מפחד","מפוחד","פוחד"],["כועס","רוגז"],
 ["אבן","סלע"],["ילד","ילדים"],["ילדה","ילדים"],["עצוב","עצב"],["קשה","מסובך"],["קל","פשוט"],["מכונית","רכב"],["אופניים","רכיבה על אופניים"],
 ["מבחן","בחינה"],["שיעור","כיתה"],["ניצחון","לנצח"],["להפסיד","הפסד"],["אוכל","מזון"],["חבר","ידיד"],["אמא","אם"],["אבא","אב"]
]
};
})();
