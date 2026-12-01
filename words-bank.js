// English Words Quiz – ready-made word bank for children.
// Each word: [English (American spelling), simple common Hebrew translation, level 1 easy · 2 medium · 3 hard].
// Within a category every English word and every Hebrew translation is unique (checked by a test script).
// syn / synHe: words that mean (nearly) the same thing, so one is never offered as a wrong answer for the other.
const BANK = {
cats: [
{id:"food", he:"אוכל", emoji:"🍎", words:[
 ["apple","תפוח",1],["banana","בננה",1],["bread","לחם",1],["milk","חלב",1],["egg","ביצה",1],["water","מים",1],["cake","עוגה",1],
 ["cheese","גבינה",1],["pizza","פיצה",1],["orange","תפוז",1],["juice","מיץ",1],["ice cream","גלידה",1],["chocolate","שוקולד",1],
 ["tomato","עגבנייה",2],["cucumber","מלפפון",2],["carrot","גזר",2],["potato","תפוח אדמה",2],["rice","אורז",2],["soup","מרק",2],
 ["chicken","עוף",2],["salad","סלט",2],["sandwich","כריך",2],["cookie","עוגייה",2],["grapes","ענבים",2],["strawberry","תות",2],["lemon","לימון",2],
 ["onion","בצל",3],["watermelon","אבטיח",3],["pineapple","אננס",3],["sugar","סוכר",3],["salt","מלח",3],["honey","דבש",3],
 ["butter","חמאה",3],["breakfast","ארוחת בוקר",3],["lunch","ארוחת צהריים",3],["dinner","ארוחת ערב",3],["vegetables","ירקות",3],["flour","קמח",3]]},
{id:"clothes", he:"ביגוד", emoji:"👕", words:[
 ["shirt","חולצה",1],["pants","מכנסיים",1],["dress","שמלה",1],["shoes","נעליים",1],["hat","כובע",1],["socks","גרביים",1],
 ["coat","מעיל",1],["skirt","חצאית",1],["pajamas","פיג'מה",1],["boots","מגפיים",1],["glasses","משקפיים",1],
 ["gloves","כפפות",2],["scarf","צעיף",2],["sweater","סוודר",2],["jeans","ג'ינס",2],["belt","חגורה",2],["sandals","סנדלים",2],
 ["slippers","נעלי בית",2],["swimsuit","בגד ים",2],["shorts","מכנסיים קצרים",2],["jacket","ז'קט",2],["sneakers","נעלי ספורט",2],["bag","תיק",2],
 ["tie","עניבה",3],["sunglasses","משקפי שמש",3],["pocket","כיס",3],["button","כפתור",3],["zipper","רוכסן",3],["ring","טבעת",3],
 ["necklace","שרשרת",3],["earrings","עגילים",3],["uniform","מדים",3],["watch","שעון יד",3],["clothes","בגדים",3]]},
{id:"animals", he:"בעלי חיים", emoji:"🐶", words:[
 ["dog","כלב",1],["cat","חתול",1],["fish","דג",1],["bird","ציפור",1],["horse","סוס",1],["cow","פרה",1],["sheep","כבשה",1],
 ["lion","אריה",1],["monkey","קוף",1],["elephant","פיל",1],["duck","ברווז",1],["rabbit","ארנב",1],["mouse","עכבר",1],
 ["bear","דוב",2],["tiger","טיגריס",2],["giraffe","ג'ירפה",2],["zebra","זברה",2],["snake","נחש",2],["frog","צפרדע",2],["pig","חזיר",2],
 ["goat","עז",2],["donkey","חמור",2],["turtle","צב",2],["butterfly","פרפר",2],["bee","דבורה",2],["ant","נמלה",2],
 ["spider","עכביש",3],["dolphin","דולפין",3],["whale","לווייתן",3],["shark","כריש",3],["crocodile","תנין",3],["camel","גמל",3],
 ["kangaroo","קנגורו",3],["owl","ינשוף",3],["parrot","תוכי",3],["wolf","זאב",3],["fox","שועל",3],["squirrel","סנאי",3],["penguin","פינגווין",3]]},
{id:"colors", he:"צבעים", emoji:"🎨", words:[
 ["red","אדום",1],["blue","כחול",1],["green","ירוק",1],["yellow","צהוב",1],["black","שחור",1],["white","לבן",1],
 ["orange","כתום",1],["pink","ורוד",1],["purple","סגול",1],["brown","חום",1],["gray","אפור",1],
 ["light blue","תכלת",2],["golden","זהוב",2],["silver","כסוף",2],["color","צבע",2],["colorful","צבעוני",2],["dark","כהה",2],
 ["light","בהיר",2],["beige","בז'",2],["turquoise","טורקיז",2],["dark blue","כחול כהה",2],
 ["bright","בוהק",3],["pale","חיוור",3],["shiny","מבריק",3],["striped","מפוספס",3],["dotted","מנוקד",3],["transparent","שקוף",3],
 ["cream","קרם",3],["maroon","בורדו",3],["olive green","ירוק זית",3],["light green","ירוק בהיר",3]]},
{id:"numbers", he:"מספרים", emoji:"🔢", words:[
 ["zero","אפס",1],["one","אחת",1],["two","שתיים",1],["three","שלוש",1],["four","ארבע",1],["five","חמש",1],
 ["six","שש",1],["seven","שבע",1],["eight","שמונה",1],["nine","תשע",1],["ten","עשר",1],
 ["eleven","אחת עשרה",2],["twelve","שתים עשרה",2],["thirteen","שלוש עשרה",2],["fourteen","ארבע עשרה",2],["fifteen","חמש עשרה",2],
 ["sixteen","שש עשרה",2],["seventeen","שבע עשרה",2],["eighteen","שמונה עשרה",2],["nineteen","תשע עשרה",2],["twenty","עשרים",2],
 ["thirty","שלושים",3],["forty","ארבעים",3],["fifty","חמישים",3],["sixty","שישים",3],["seventy","שבעים",3],["eighty","שמונים",3],
 ["ninety","תשעים",3],["one hundred","מאה",3],["one thousand","אלף",3],["first","ראשון",3],["second","שני",3],["third","שלישי",3],
 ["half","חצי",3],["number","מספר",3]]},
{id:"family", he:"משפחה", emoji:"👨‍👩‍👧", words:[
 ["mother","אמא",1],["father","אבא",1],["brother","אח",1],["sister","אחות",1],["baby","תינוק",1],["grandmother","סבתא",1],
 ["grandfather","סבא",1],["family","משפחה",1],["boy","ילד",1],["girl","ילדה",1],["friend","חבר",1],
 ["son","בן",2],["daughter","בת",2],["parents","הורים",2],["uncle","דוד",2],["aunt","דודה",2],["cousin","בן דוד / בת דודה",2],
 ["twins","תאומים",2],["children","ילדים",2],["man","גבר",2],["woman","אישה",2],["people","אנשים",2],
 ["husband","בעל",3],["grandson","נכד",3],["granddaughter","נכדה",3],["nephew","אחיין",3],["niece","אחיינית",3],["neighbor","שכן",3],
 ["bride","כלה",3],["groom","חתן",3],["birthday","יום הולדת",3],["name","שם",3],["age","גיל",3],["together","ביחד",3]]},
{id:"body", he:"גוף האדם", emoji:"🖐️", words:[
 ["head","ראש",1],["eye","עין",1],["ear","אוזן",1],["nose","אף",1],["mouth","פה",1],["hand","יד",1],
 ["leg","רגל",1],["hair","שיער",1],["face","פנים",1],["tooth","שן",1],["finger","אצבע",1],["foot","כף רגל",1],
 ["arm","זרוע",2],["back","גב",2],["neck","צוואר",2],["knee","ברך",2],["shoulder","כתף",2],["tongue","לשון",2],
 ["lips","שפתיים",2],["stomach","בטן",2],["heart","לב",2],["body","גוף",2],["toe","אצבע רגל",2],["cheek","לחי",2],
 ["chin","סנטר",3],["elbow","מרפק",3],["eyebrow","גבה",3],["skin","עור",3],["bone","עצם",3],["blood","דם",3],
 ["brain","מוח",3],["thumb","אגודל",3],["nail","ציפורן",3],["chest","חזה",3],["ankle","קרסול",3],["wrist","שורש כף היד",3]]},
{id:"home", he:"בבית", emoji:"🏠", words:[
 ["house","בית",1],["door","דלת",1],["window","חלון",1],["table","שולחן",1],["chair","כיסא",1],["bed","מיטה",1],["room","חדר",1],
 ["kitchen","מטבח",1],["TV","טלוויזיה",1],["phone","טלפון",1],["cup","כוס",1],["clock","שעון",1],["lamp","מנורה",1],
 ["bathroom","חדר אמבטיה",2],["bedroom","חדר שינה",2],["living room","סלון",2],["sofa","ספה",2],["plate","צלחת",2],["spoon","כף",2],
 ["fork","מזלג",2],["knife","סכין",2],["shower","מקלחת",2],["towel","מגבת",2],["pillow","כרית",2],["blanket","שמיכה",2],["key","מפתח",2],
 ["refrigerator","מקרר",3],["oven","תנור",3],["mirror","מראה",3],["stairs","מדרגות",3],["floor","רצפה",3],["wall","קיר",3],
 ["roof","גג",3],["garden","גינה",3],["carpet","שטיח",3],["closet","ארון",3],["ceiling","תקרה",3],["toilet","שירותים",3],["sink","כיור",3]]},
{id:"school", he:"בית ספר", emoji:"🎒", words:[
 ["school","בית ספר",1],["teacher","מורה",1],["student","תלמיד",1],["book","ספר",1],["pen","עט",1],["pencil","עיפרון",1],
 ["eraser","מחק",1],["ruler","סרגל",1],["notebook","מחברת",1],["backpack","ילקוט",1],["class","כיתה",1],["paper","נייר",1],
 ["lesson","שיעור",2],["homework","שיעורי בית",2],["test","מבחן",2],["board","לוח",2],["scissors","מספריים",2],["glue","דבק",2],
 ["computer","מחשב",2],["break","הפסקה",2],["question","שאלה",2],["answer","תשובה",2],["word","מילה",2],["letter","אות",2],
 ["principal","מנהל בית הספר",3],["library","ספרייה",3],["map","מפה",3],["sharpener","מחדד",3],["pencil case","קלמר",3],["page","עמוד",3],
 ["story","סיפור",3],["English","אנגלית",3],["math","חשבון",3],["playground","מגרש משחקים",3],["dictionary","מילון",3],["sentence","משפט",3]]},
{id:"weather", he:"מזג אוויר", emoji:"🌦️", words:[
 ["sun","שמש",1],["rain","גשם",1],["cloud","ענן",1],["wind","רוח",1],["snow","שלג",1],["hot","חם",1],
 ["cold","קר",1],["sky","שמיים",1],["rainbow","קשת בענן",1],["umbrella","מטרייה",1],["summer","קיץ",1],["winter","חורף",1],
 ["weather","מזג אוויר",2],["sunny","שמשי",2],["rainy","גשום",2],["cloudy","מעונן",2],["storm","סערה",2],["warm","חמים",2],
 ["cool","קריר",2],["wet","רטוב",2],["dry","יבש",2],["spring","אביב",2],["autumn","סתיו",2],["ice","קרח",2],
 ["thunder","רעם",3],["lightning","ברק",3],["fog","ערפל",3],["puddle","שלולית",3],["raincoat","מעיל גשם",3],["snowman","איש שלג",3],
 ["hail","ברד",3],["flood","שיטפון",3],["season","עונה",3],["temperature","טמפרטורה",3],["forecast","תחזית",3],["degrees","מעלות",3]]},
{id:"transport", he:"תחבורה", emoji:"🚌", words:[
 ["car","מכונית",1],["bus","אוטובוס",1],["train","רכבת",1],["airplane","מטוס",1],["bicycle","אופניים",1],["boat","סירה",1],
 ["ship","אונייה",1],["truck","משאית",1],["taxi","מונית",1],["motorcycle","אופנוע",1],["road","כביש",1],["helicopter","מסוק",1],
 ["street","רחוב",2],["traffic light","רמזור",2],["ticket","כרטיס",2],["driver","נהג",2],["wheel","גלגל",2],["station","תחנה",2],
 ["airport","שדה תעופה",2],["subway","רכבת תחתית",2],["scooter","קורקינט",2],["ambulance","אמבולנס",2],["fire truck","כבאית",2],["tractor","טרקטור",2],
 ["rocket","רקטה",3],["bridge","גשר",3],["seat belt","חגורת בטיחות",3],["passenger","נוסע",3],["parking lot","חניון",3],["gas station","תחנת דלק",3],
 ["sidewalk","מדרכה",3],["crosswalk","מעבר חצייה",3],["highway","כביש מהיר",3],["trip","נסיעה",3],["police car","ניידת משטרה",3],["engine","מנוע",3]]},
{id:"jobs", he:"מקצועות", emoji:"👩‍🚒", words:[
 ["doctor","רופא",1],["nurse","אחות",1],["police officer","שוטר",1],["firefighter","כבאי",1],["farmer","חקלאי",1],["cook","טבח",1],
 ["baker","אופה",1],["pilot","טייס",1],["singer","זמר",1],["dancer","רקדן",1],["dentist","רופא שיניים",1],["vet","וטרינר",1],
 ["artist","אמן",2],["actor","שחקן",2],["writer","סופר",2],["builder","בנאי",2],["waiter","מלצר",2],["mechanic","מכונאי",2],
 ["scientist","מדען",2],["soldier","חייל",2],["judge","שופט",2],["painter","צייר",2],["mail carrier","דוור",2],["cashier","קופאי",2],
 ["engineer","מהנדס",3],["lawyer","עורך דין",3],["programmer","מתכנת",3],["barber","ספר",3],["photographer","צלם",3],["astronaut","אסטרונאוט",3],
 ["carpenter","נגר",3],["plumber","שרברב",3],["gardener","גנן",3],["journalist","עיתונאי",3],["librarian","ספרן",3],["job","עבודה",3]]},
{id:"nature", he:"טבע", emoji:"🌳", words:[
 ["tree","עץ",1],["flower","פרח",1],["sea","ים",1],["river","נהר",1],["mountain","הר",1],["moon","ירח",1],
 ["star","כוכב",1],["grass","דשא",1],["leaf","עלה",1],["forest","יער",1],["beach","חוף",1],["sand","חול",1],
 ["stone","אבן",2],["lake","אגם",2],["island","אי",2],["desert","מדבר",2],["hill","גבעה",2],["cave","מערה",2],
 ["fire","אש",2],["air","אוויר",2],["plant","צמח",2],["seed","זרע",2],["wave","גל",2],["mud","בוץ",2],
 ["waterfall","מפל",3],["root","שורש",3],["branch","ענף",3],["volcano","הר געש",3],["ocean","אוקיינוס",3],["valley","עמק",3],
 ["field","שדה",3],["nest","קן",3],["sunset","שקיעה",3],["sunrise","זריחה",3],["world","עולם",3],["nature","טבע",3]]},
{id:"sports", he:"ספורט", emoji:"⚽", words:[
 ["ball","כדור",1],["soccer","כדורגל",1],["basketball","כדורסל",1],["tennis","טניס",1],["swimming","שחייה",1],["running","ריצה",1],
 ["game","משחק",1],["team","קבוצה",1],["player","שחקן",1],["goal","שער",1],["sport","ספורט",1],["pool","בריכה",1],
 ["coach","מאמן",2],["referee","שופט",2],["volleyball","כדורעף",2],["baseball","בייסבול",2],["race","מרוץ",2],["medal","מדליה",2],
 ["prize","פרס",2],["trophy","גביע",2],["score","תוצאה",2],["net","רשת",2],["helmet","קסדה",2],["whistle","משרוקית",2],
 ["stadium","אצטדיון",3],["champion","אלוף",3],["fan","אוהד",3],["gymnastics","התעמלות",3],["skiing","סקי",3],["ice skating","החלקה על קרח",3],
 ["chess","שחמט",3],["karate","קראטה",3],["judo","ג'ודו",3],["court","מגרש",3],["cycling","רכיבה על אופניים",3],["surfing","גלישה",3]]},
{id:"time", he:"זמן (ימים וחודשים)", emoji:"📅", words:[
 ["day","יום",1],["night","לילה",1],["morning","בוקר",1],["today","היום",1],["tomorrow","מחר",1],["yesterday","אתמול",1],
 ["week","שבוע",1],["month","חודש",1],["year","שנה",1],["Sunday","יום ראשון",1],["Monday","יום שני",1],["Saturday","שבת",1],
 ["Tuesday","יום שלישי",2],["Wednesday","יום רביעי",2],["Thursday","יום חמישי",2],["Friday","יום שישי",2],["evening","ערב",2],["hour","שעה",2],
 ["minute","דקה",2],["weekend","סוף שבוע",2],["January","ינואר",2],["February","פברואר",2],["March","מרץ",2],["April","אפריל",2],
 ["May","מאי",3],["June","יוני",3],["July","יולי",3],["August","אוגוסט",3],["September","ספטמבר",3],["October","אוקטובר",3],
 ["November","נובמבר",3],["December","דצמבר",3],["afternoon","אחר הצהריים",3],["second","שנייה",3],["calendar","לוח שנה",3],["date","תאריך",3]]},
{id:"verbs", he:"פעלים נפוצים", emoji:"🏃", words:[
 ["eat","לאכול",1],["drink","לשתות",1],["sleep","לישון",1],["run","לרוץ",1],["walk","ללכת",1],["jump","לקפוץ",1],["swim","לשחות",1],
 ["play","לשחק",1],["read","לקרוא",1],["write","לכתוב",1],["sing","לשיר",1],["see","לראות",1],["open","לפתוח",1],["close","לסגור",1],
 ["dance","לרקוד",2],["hear","לשמוע",2],["speak","לדבר",2],["sit","לשבת",2],["stand","לעמוד",2],["come","לבוא",2],["give","לתת",2],
 ["take","לקחת",2],["buy","לקנות",2],["cook","לבשל",2],["wash","לשטוף",2],["help","לעזור",2],["love","לאהוב",2],
 ["want","לרצות",3],["know","לדעת",3],["think","לחשוב",3],["learn","ללמוד",3],["teach","ללמד",3],["draw","לצייר",3],["climb","לטפס",3],
 ["cry","לבכות",3],["laugh","לצחוק",3],["throw","לזרוק",3],["catch","לתפוס",3],["build","לבנות",3],["listen","להקשיב",3]]},
{id:"adjectives", he:"תארים נפוצים", emoji:"✨", words:[
 ["big","גדול",1],["small","קטן",1],["happy","שמח",1],["sad","עצוב",1],["good","טוב",1],["bad","רע",1],["new","חדש",1],
 ["old","ישן, זקן",1],["tall","גבוה",1],["long","ארוך",1],["fast","מהיר",1],["slow","איטי",1],["beautiful","יפה",1],
 ["short","נמוך, קצר",2],["clean","נקי",2],["dirty","מלוכלך",2],["easy","קל",2],["difficult","קשה",2],["strong","חזק",2],["weak","חלש",2],
 ["full","מלא",2],["empty","ריק",2],["heavy","כבד",2],["soft","רך",2],["hungry","רעב",2],["tired","עייף",2],
 ["young","צעיר",3],["rich","עשיר",3],["poor","עני",3],["loud","רועש",3],["quiet","שקט",3],["funny","מצחיק",3],["angry","כועס",3],
 ["afraid","מפחד",3],["brave","אמיץ",3],["smart","חכם",3],["wide","רחב",3],["narrow","צר",3],["early","מוקדם",3],["late","מאוחר",3]]}
],
// English words that are close enough in meaning that one must not be a wrong answer for the other
syn: [
 ["hot","warm"],["cold","cool"],["boat","ship"],["road","street","highway"],["sea","ocean","lake"],["mountain","hill"],["stone","rock"],
 ["artist","painter"],["hear","listen"],["see","look","watch"],["speak","talk","say","tell"],["start","begin"],["finish","end"],
 ["big","large","huge"],["small","little","tiny"],["happy","glad"],["beautiful","pretty"],["smart","clever"],["difficult","hard"],
 ["fast","quick"],["afraid","scared"],["angry","mad"],["shoes","sneakers","slippers","boots","sandals"],["glasses","sunglasses"],
 ["pants","jeans","shorts"],["coat","jacket","raincoat"],["hat","cap"],["cook","chef"],["doctor","dentist","vet"],["cup","mug"],
 ["bathroom","toilet","shower"],["sofa","couch"],["train","subway"],["truck","fire truck"],["car","police car","taxi"],["running","race"],
 ["prize","trophy","medal"],["finger","thumb","toe"],["foot","leg"],["hand","arm","wrist"],["mouth","lips"],["world","earth"],
 ["test","exam"],["bicycle","bike","cycling"],["airplane","plane"],["mother","mom"],["father","dad"],["children","kids","boy"],["children","girl"],
 ["evening","night"],["afternoon","evening"],["dark","dark blue"],["light","light blue","light green"],["light blue","turquoise"],
 ["bright","shiny"],["gold","golden"],["cream","beige"],["street","sidewalk"],["court","stadium","playground"],["teacher","principal"],
 ["sun","sunny"],["rain","rainy"],["cloud","cloudy"],["day","today"],["hair","eyebrow"],["stomach","body"]
],
// Hebrew translations that mean (nearly) the same thing, used also for the player's own word lists
synHe: [
 ["גדול","ענק"],["קטן","זעיר","קטנטן"],["שמח","עליז","מאושר"],["יפה","נאה"],["מהיר","זריז"],["חכם","נבון","פיקח"],["חם","חמים"],
 ["קר","קריר"],["ים","אוקיינוס"],["הר","גבעה"],["כביש","רחוב","דרך"],["סירה","אונייה","ספינה"],["אמן","צייר"],["לשמוע","להקשיב"],
 ["לראות","להסתכל","לצפות"],["לדבר","לומר","להגיד"],["לסיים","לגמור"],["מפחד","מפוחד","פוחד"],["כועס","רוגז"],
 ["אבן","סלע"],["ילד","ילדים"],["ילדה","ילדים"],["עצוב","עצב"],["קשה","מסובך"],["קל","פשוט"],["מכונית","רכב"],["אופניים","רכיבה על אופניים"]
]
};
