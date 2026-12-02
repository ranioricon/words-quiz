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
cat("food", "אוכל", "🍎",
`apple=תפוח; banana=בננה; bread=לחם; milk=חלב; egg=ביצה; water=מים; cake=עוגה; cheese=גבינה; pizza=פיצה; orange=תפוז;
 juice=מיץ; ice cream=גלידה; chocolate=שוקולד; tomato=עגבנייה; cucumber=מלפפון; carrot=גזר; potato=תפוח אדמה; rice=אורז;
 soup=מרק; chicken=עוף; salad=סלט; sandwich=כריך; cookie=עוגייה; grapes=ענבים; strawberry=תות; lemon=לימון; candy=ממתק;
 tea=תה; fruit=פרי; hamburger=המבורגר`,
`onion=בצל; watermelon=אבטיח; pineapple=אננס; sugar=סוכר; salt=מלח; honey=דבש; butter=חמאה; breakfast=ארוחת בוקר;
 lunch=ארוחת צהריים; dinner=ארוחת ערב; vegetables=ירקות; pear=אגס; peach=אפרסק; cherry=דובדבן; plum=שזיף; corn=תירס;
 peas=אפונה; pepper=פלפל; mushroom=פטרייה; jam=ריבה; yogurt=יוגורט; cereal=דגני בוקר; pasta=פסטה; meat=בשר; coffee=קפה;
 popcorn=פופקורן; pancake=פנקייק; dessert=קינוח; snack=חטיף; olive=זית`,
`flour=קמח; garlic=שום; eggplant=חציל; cabbage=כרוב; lettuce=חסה; spinach=תרד; cauliflower=כרובית; broccoli=ברוקולי;
 zucchini=קישוא; avocado=אבוקדו; pomegranate=רימון; fig=תאנה; apricot=משמש; mango=מנגו; coconut=קוקוס; nuts=אגוזים;
 almond=שקד; peanut=בוטן; vinegar=חומץ; oil=שמן; sauce=רוטב; spices=תבלינים; recipe=מתכון; meal=ארוחה; steak=סטייק;
 sausage=נקניקייה; pickle=מלפפון חמוץ; dough=בצק; cinnamon=קינמון; lentils=עדשים; beans=שעועית; chickpeas=גרגרי חומוס`),
cat("clothes", "ביגוד", "👕",
`shirt=חולצה; pants=מכנסיים; dress=שמלה; shoes=נעליים; hat=כובע; socks=גרביים; coat=מעיל; skirt=חצאית; pajamas=פיג'מה;
 boots=מגפיים; glasses=משקפיים; gloves=כפפות; scarf=צעיף; sweater=סוודר; jeans=ג'ינס; belt=חגורה; sandals=סנדלים;
 slippers=נעלי בית; swimsuit=בגד ים; shorts=מכנסיים קצרים; jacket=ז'קט; sneakers=נעלי ספורט; bag=תיק; T-shirt=חולצת טי;
 clothes=בגדים; cap=כובע מצחייה; button=כפתור; pocket=כיס; costume=תחפושת; wear=ללבוש`,
`tie=עניבה; sunglasses=משקפי שמש; zipper=רוכסן; necklace=שרשרת; earrings=עגילים; bracelet=צמיד; uniform=מדים;
 wristwatch=שעון יד; wallet=ארנק; vest=אפודה; hoodie=קפוצ'ון; nightgown=כותונת לילה; hair clip=סיכת שיער; bathrobe=חלוק רחצה;
 apron=סינר; sleeve=שרוול; collar=צווארון; hood=ברדס; shoelace=שרוך; high heels=נעלי עקב; suit=חליפה; tights=גרביונים;
 leggings=טייץ; crown=כתר; jewelry=תכשיטים; fashion=אופנה; laundry=כביסה; hanger=קולב; tracksuit=אימונית; overalls=סרבל`,
`fabric=בד; cotton=כותנה; wool=צמר; silk=משי; leather=עור; thread=חוט; needle=מחט; sewing machine=מכונת תפירה;
 pattern=דוגמה; tailor=חייט; outfit=תלבושת; wardrobe=מלתחה; accessories=אביזרים; brooch=סיכה; sweatshirt=סווטשירט;
 cardigan=קרדיגן; blazer=בלייזר; poncho=פונצ'ו; beanie=כובע גרב; flip-flops=כפכפים; loose=רפוי; tight=צמוד; comfortable=נוח;
 elegant=אלגנטי; dressing room=תא מדידה; mask=מסכה; embroidery=רקמה; fold=לקפל; try on=למדוד; waterproof=עמיד במים`),
cat("animals", "בעלי חיים", "🐶",
`dog=כלב; cat=חתול; fish=דג; bird=ציפור; horse=סוס; cow=פרה; sheep=כבשה; lion=אריה; monkey=קוף; elephant=פיל; duck=ברווז;
 rabbit=ארנב; mouse=עכבר; bear=דוב; tiger=טיגריס; giraffe=ג'ירפה; zebra=זברה; snake=נחש; frog=צפרדע; pig=חזיר; goat=עז;
 donkey=חמור; turtle=צב; butterfly=פרפר; bee=דבורה; ant=נמלה; hen=תרנגולת; puppy=גור כלבים; kitten=חתלתול; spider=עכביש`,
`dolphin=דולפין; whale=לווייתן; shark=כריש; crocodile=תנין; camel=גמל; kangaroo=קנגורו; owl=ינשוף; parrot=תוכי; wolf=זאב;
 fox=שועל; squirrel=סנאי; penguin=פינגווין; rooster=תרנגול; deer=צבי; hippo=היפופוטם; rhino=קרנף; gorilla=גורילה;
 panda=פנדה; koala=קואלה; cheetah=ברדלס; leopard=נמר; hedgehog=קיפוד; snail=חילזון; worm=תולעת; ladybug=פרת משה רבנו;
 mosquito=יתוש; octopus=תמנון; seal=כלב ים; lamb=טלה; goose=אווז`,
`swan=ברבור; pigeon=יונה; crab=סרטן; jellyfish=מדוזה; flamingo=פלמינגו; peacock=טווס; ostrich=יען; hawk=נץ;
 woodpecker=נקר; bull=שור; pony=פוני; beaver=בונה; raccoon=דביבון; skunk=בואש; otter=לוטרה; lizard=לטאה; chameleon=זיקית;
 scorpion=עקרב; beetle=חיפושית; grasshopper=חגב; caterpillar=זחל; seahorse=סוסון ים; shrimp=שרימפס; polar bear=דוב קוטב;
 reindeer=אייל הצפון; hyena=צבוע; porcupine=דורבן; feather=נוצה; tail=זנב; beak=מקור; lobster=לובסטר; tadpole=ראשן;
 mole=חפרפרת; llama=לאמה`),
cat("colors", "צבעים", "🎨",
`red=אדום; blue=כחול; green=ירוק; yellow=צהוב; black=שחור; white=לבן; orange=כתום; pink=ורוד; purple=סגול; brown=חום;
 gray=אפור; light blue=תכלת; golden=זהוב; silver=כסוף; color=צבע; colorful=צבעוני; dark=כהה; light=בהיר; dark blue=כחול כהה;
 light green=ירוק בהיר; dark green=ירוק כהה`,
`beige=בז'; turquoise=טורקיז; bright=בוהק; pale=חיוור; shiny=מבריק; striped=מפוספס; dotted=מנוקד; transparent=שקוף;
 cream=קרם; maroon=בורדו; olive green=ירוק זית; lilac=לילך; plain=חד-גוני; checkered=משובץ; spotted=מנומר; neon=ניאון;
 faded=דהוי; glowing=זוהר; paint=לצבוע; brush=מכחול; crayons=צבעי פנדה; marker=טוש`,
`mix=לערבב; palette=פלטה; lavender=לבנדר; scarlet=ארגמן; emerald=ירוק אזמרגד; ivory=שנהב; khaki=חאקי; mustard=חרדל;
 magenta=מג'נטה; copper=נחושת; bronze=ארד; multicolored=רב-גוני; contrast=ניגודיות; vivid=עז; opaque=אטום; matte=מט;
 sparkly=נוצץ; camouflage=הסוואה; ink=דיו; watercolors=צבעי מים; spectrum=ספקטרום`),
cat("numbers", "מספרים", "🔢",
`zero=אפס; one=אחת; two=שתיים; three=שלוש; four=ארבע; five=חמש; six=שש; seven=שבע; eight=שמונה; nine=תשע; ten=עשר;
 eleven=אחת עשרה; twelve=שתים עשרה; thirteen=שלוש עשרה; fourteen=ארבע עשרה; fifteen=חמש עשרה; sixteen=שש עשרה;
 seventeen=שבע עשרה; eighteen=שמונה עשרה; nineteen=תשע עשרה; twenty=עשרים; thirty=שלושים; forty=ארבעים; fifty=חמישים;
 sixty=שישים; seventy=שבעים; eighty=שמונים; ninety=תשעים; one hundred=מאה; number=מספר`,
`first=ראשון; second=שני; third=שלישי; fourth=רביעי; fifth=חמישי; sixth=שישי; seventh=שביעי; eighth=שמיני; ninth=תשיעי;
 tenth=עשירי; half=חצי; quarter=רבע; one thousand=אלף; plus=ועוד; minus=פחות; equals=שווה; count=לספור; add=לחבר;
 many=הרבה; few=מעט; more=יותר; last=אחרון; pair=זוג; dozen=תריסר; twice=פעמיים; once=פעם אחת; double=כפול; even=זוגי;
 odd=אי-זוגי; twenty-five=עשרים וחמש`,
`subtract=לחסר; multiply=לכפול; divide=לחלק; million=מיליון; billion=מיליארד; percent=אחוז; digit=ספרה; total=סך הכול;
 average=ממוצע; fraction=שבר; equation=משוואה; calculate=לחשב; estimate=להעריך; amount=כמות; infinity=אינסוף;
 negative=שלילי; positive=חיובי; decimal=עשרוני; remainder=שארית; measure=למדוד; approximately=בערך; exactly=בדיוק;
 maximum=מקסימום; minimum=מינימום; result=תוצאה; times table=לוח הכפל; sum=סכום; difference=הפרש; thirty-three=שלושים ושלוש;
 seventy-five=שבעים וחמש; ninety-nine=תשעים ותשע`),
cat("family", "משפחה", "👨‍👩‍👧",
`mother=אמא; father=אבא; brother=אח; sister=אחות; baby=תינוק; grandmother=סבתא; grandfather=סבא; family=משפחה; boy=ילד;
 girl=ילדה; friend=חבר; son=בן; daughter=בת; parents=הורים; uncle=דוד; aunt=דודה; children=ילדים; man=גבר; woman=אישה;
 people=אנשים; name=שם; age=גיל; birthday=יום הולדת; love=אהבה; kiss=נשיקה; hug=חיבוק; twins=תאומים; cousin=בן דוד;
 together=ביחד; party=מסיבה`,
`husband=בעל; grandson=נכד; granddaughter=נכדה; grandchildren=נכדים; nephew=אחיין; niece=אחיינית; neighbor=שכן;
 bride=כלה; groom=חתן; wedding=חתונה; guest=אורח; teenager=מתבגר; adult=מבוגר; babysitter=בייביסיטר;
 best friend=חבר הכי טוב; relatives=קרובי משפחה; generation=דור; married=נשוי; family tree=עץ משפחה; last name=שם משפחה;
 nickname=כינוי; visit=ביקור; gift=מתנה; celebrate=לחגוג; share=לחלוק; grow up=לגדול; lady=גברת; pet=חיית מחמד;
 born=נולד; only child=בן יחיד`,
`ancestors=אבות קדמונים; descendant=צאצא; sibling=אח או אחות; adopt=לאמץ; heritage=מורשת; tradition=מסורת;
 household=משק בית; responsibility=אחריות; relationship=קשר; trust=אמון; respect=כבוד; argue=להתווכח; apologize=להתנצל;
 forgive=לסלוח; support=תמיכה; independent=עצמאי; toddler=פעוט; grandparents=סבא וסבתא; great-grandmother=סבתא רבה;
 anniversary=יום נישואים; honeymoon=ירח דבש; engaged=מאורס; similar=דומה; childhood=ילדות; memories=זיכרונות;
 reunion=מפגש משפחתי; chores=מטלות הבית; proud=גאה; elderly=קשישים; caring=אכפתי`),
cat("body", "גוף האדם", "🖐️",
`head=ראש; eye=עין; ear=אוזן; nose=אף; mouth=פה; hand=יד; leg=רגל; hair=שיער; face=פנים; tooth=שן; finger=אצבע;
 foot=כף רגל; arm=זרוע; back=גב; neck=צוואר; knee=ברך; shoulder=כתף; tongue=לשון; lips=שפתיים; stomach=בטן; heart=לב;
 body=גוף; toe=אצבע רגל; cheek=לחי; chin=סנטר; sick=חולה; pain=כאב; smile=חיוך; skin=עור; bone=עצם`,
`elbow=מרפק; eyebrow=גבה; blood=דם; brain=מוח; thumb=אגודל; fingernail=ציפורן; chest=חזה; ankle=קרסול; wrist=שורש כף היד;
 eyelash=ריס; forehead=מצח; throat=גרון; lungs=ריאות; muscle=שריר; heel=עקב; thigh=ירך; beard=זקן; mustache=שפם;
 healthy=בריא; fever=חום; cough=שיעול; headache=כאב ראש; stomachache=כאב בטן; medicine=תרופה; bandage=תחבושת;
 breath=נשימה; voice=קול; sweat=זיעה; tears=דמעות; belly button=טבור`,
`skeleton=שלד; skull=גולגולת; spine=עמוד השדרה; rib=צלע; liver=כבד; kidney=כליה; vein=וריד; nerve=עצב; joint=מפרק;
 pulse=דופק; digestion=עיכול; senses=חושים; sight=ראייה; hearing=שמיעה; taste=טעם; touch=מגע; organ=איבר; allergy=אלרגיה;
 injury=פציעה; wound=פצע; bruise=חבורה; scar=צלקת; freckles=נמשים; dimple=גומת חן; nostril=נחיר; gums=חניכיים; jaw=לסת;
 waist=מותן; posture=יציבה; sneeze=עיטוש`),
cat("home", "בבית", "🏠",
`house=בית; door=דלת; window=חלון; table=שולחן; chair=כיסא; bed=מיטה; room=חדר; kitchen=מטבח; TV=טלוויזיה; phone=טלפון;
 cup=כוס; clock=שעון; lamp=מנורה; bathroom=חדר אמבטיה; bedroom=חדר שינה; living room=סלון; sofa=ספה; plate=צלחת;
 spoon=כף; fork=מזלג; knife=סכין; shower=מקלחת; towel=מגבת; pillow=כרית; blanket=שמיכה; key=מפתח; floor=רצפה;
 wall=קיר; garden=גינה; toy=צעצוע`,
`refrigerator=מקרר; oven=תנור; mirror=מראה; stairs=מדרגות; roof=גג; carpet=שטיח; closet=ארון; ceiling=תקרה;
 toilet=שירותים; sink=כיור; bathtub=אמבטיה; shelf=מדף; drawer=מגירה; curtain=וילון; armchair=כורסה; desk=שולחן כתיבה;
 light bulb=נורה; soap=סבון; toothbrush=מברשת שיניים; toothpaste=משחת שיניים; broom=מטאטא; bucket=דלי; trash can=פח אשפה;
 balcony=מרפסת; yard=חצר; fence=גדר; pot=סיר; pan=מחבת; bowl=קערה; kettle=קומקום`,
`microwave=מיקרוגל; washing machine=מכונת כביסה; dishwasher=מדיח כלים; vacuum cleaner=שואב אבק; switch=מתג; outlet=שקע;
 faucet=ברז; basement=מרתף; attic=עליית גג; hallway=מסדרון; doorbell=פעמון; chimney=ארובה; apartment=דירה;
 furniture=רהיטים; cupboard=ארון מטבח; heater=תנור חימום; air conditioner=מזגן; tablecloth=מפה; napkin=מפית;
 mattress=מזרן; bed sheet=סדין; lock=מנעול; handle=ידית; decorate=לקשט; tidy=מסודר; messy=מבולגן; dust=אבק; mop=מגב;
 cutting board=קרש חיתוך; blender=בלנדר`),
cat("school", "בית ספר", "🎒",
`school=בית ספר; teacher=מורה; student=תלמיד; book=ספר; pen=עט; pencil=עיפרון; eraser=מחק; ruler=סרגל; notebook=מחברת;
 backpack=ילקוט; class=כיתה; paper=נייר; lesson=שיעור; homework=שיעורי בית; test=מבחן; board=לוח; scissors=מספריים;
 glue=דבק; computer=מחשב; break=הפסקה; question=שאלה; answer=תשובה; word=מילה; letter=אות; English=אנגלית; math=חשבון;
 story=סיפור; page=עמוד; map=מפה; sharpener=מחדד`,
`principal=מנהל בית הספר; library=ספרייה; pencil case=קלמר; playground=מגרש משחקים; dictionary=מילון; sentence=משפט;
 science=מדעים; history=היסטוריה; geography=גאוגרפיה; art=אמנות; music=מוזיקה; Hebrew=עברית; quiz=חידון; vacation=חופשה;
 chalk=גיר; calculator=מחשבון; lunchbox=קופסת אוכל; schedule=מערכת שעות; subject=מקצוע; spelling=איות; grammar=דקדוק;
 vocabulary=אוצר מילים; explain=להסביר; practice=לתרגל; mistake=טעות; correct=נכון; class trip=טיול שנתי;
 highlighter=מרקר; folder=תיקייה; stapler=שדכן`,
`biology=ביולוגיה; chemistry=כימיה; physics=פיזיקה; literature=ספרות; assignment=מטלה; project=פרויקט; presentation=מצגת;
 report card=תעודה; essay=חיבור; paragraph=פסקה; summary=סיכום; title=כותרת; chapter=פרק; textbook=ספר לימוד;
 encyclopedia=אנציקלופדיה; laboratory=מעבדה; experiment=ניסוי; research=מחקר; knowledge=ידע; concentrate=להתרכז;
 memorize=לשנן; discuss=לדון; graduate=לסיים את הלימודים; university=אוניברסיטה; high school=תיכון; kindergarten=גן ילדים;
 absent=נעדר; counselor=יועץ; semester=סמסטר; lecture=הרצאה`),
cat("weather", "מזג אוויר", "🌦️",
`sun=שמש; rain=גשם; cloud=ענן; wind=רוח; snow=שלג; hot=חם; cold=קר; sky=שמיים; rainbow=קשת בענן; umbrella=מטרייה;
 summer=קיץ; winter=חורף; spring=אביב; autumn=סתיו; weather=מזג אוויר; warm=חמים; cool=קריר; wet=רטוב; dry=יבש;
 storm=סערה; ice=קרח; sunny=שמשי; rainy=גשום; cloudy=מעונן; season=עונה; snowman=איש שלג; raincoat=מעיל גשם;
 puddle=שלולית; outside=בחוץ; inside=בפנים`,
`thunder=רעם; lightning=ברק; fog=ערפל; hail=ברד; flood=שיטפון; temperature=טמפרטורה; forecast=תחזית; degrees=מעלות;
 snowflake=פתית שלג; breeze=משב רוח; heat wave=גל חום; frost=כפור; drizzle=טפטוף; humid=לח; foggy=ערפילי; stormy=סוער;
 snowy=מושלג; thermometer=מדחום; drought=בצורת; melt=להימס; shine=לזרוח; blow=לנשוב; thunderstorm=סופת רעמים;
 sunshine=אור שמש; freezing=קפוא; dew=טל; rain boots=מגפי גשם; clear sky=שמיים בהירים; pleasant=נעים; warm up=להתחמם`,
`tornado=טורנדו; hurricane=הוריקן; blizzard=סופת שלגים; climate=אקלים; humidity=לחות; precipitation=משקעים;
 evaporation=התאדות; condensation=התעבות; atmosphere=אטמוספרה; partly cloudy=מעונן חלקית; gloomy=קודר; scorching=לוהט;
 haze=אובך; sandstorm=סופת חול; earthquake=רעידת אדמה; avalanche=מפולת שלגים; global warming=התחממות כדור הארץ;
 pollution=זיהום; meteorologist=חזאי; seasonal=עונתי; unpredictable=בלתי צפוי; extreme=קיצוני; shelter=מחסה;
 warning=אזהרה; visibility=ראות; icicle=נטיף קרח; rainy season=עונת הגשמים; heatstroke=מכת חום; frostbite=כוויית קור;
 monsoon=מונסון`),
cat("transport", "תחבורה", "🚌",
`car=מכונית; bus=אוטובוס; train=רכבת; airplane=מטוס; bicycle=אופניים; boat=סירה; ship=אונייה; truck=משאית; taxi=מונית;
 motorcycle=אופנוע; road=כביש; helicopter=מסוק; street=רחוב; traffic light=רמזור; ticket=כרטיס; driver=נהג; wheel=גלגל;
 station=תחנה; airport=שדה תעופה; scooter=קורקינט; ambulance=אמבולנס; fire truck=כבאית; tractor=טרקטור;
 police car=ניידת משטרה; drive=לנהוג; ride=לרכוב; bus stop=תחנת אוטובוס; trip=נסיעה; seat=מושב; rocket=רקטה`,
`bridge=גשר; seat belt=חגורת בטיחות; passenger=נוסע; parking lot=חניון; gas station=תחנת דלק; sidewalk=מדרכה;
 crosswalk=מעבר חצייה; highway=כביש מהיר; subway=רכבת תחתית; engine=מנוע; tire=צמיג; horn=צופר; brake=בלם;
 sailboat=סירת מפרש; submarine=צוללת; tunnel=מנהרה; traffic jam=פקק; port=נמל; passport=דרכון; suitcase=מזוודה;
 light rail=רכבת קלה; skateboard=סקייטבורד; roller skates=גלגיליות; hot-air balloon=כדור פורח; spaceship=חללית;
 steering wheel=הגה; speed=מהירות; direction=כיוון; turn=לפנות; accident=תאונה`,
`vehicle=רכב; transportation=תחבורה; pedestrian=הולך רגל; intersection=צומת; roundabout=כיכר; traffic sign=תמרור;
 driver's license=רישיון נהיגה; fuel=דלק; garage=מוסך; destination=יעד; departure=יציאה; arrival=הגעה; delay=עיכוב;
 platform=רציף; terminal=טרמינל; runway=מסלול המראה; takeoff=המראה; landing=נחיתה; cargo=מטען; ferry=מעבורת; yacht=יאכטה;
 canoe=קאנו; anchor=עוגן; speed limit=מהירות מותרת; navigation=ניווט; electric car=מכונית חשמלית; carriage=כרכרה;
 cable car=רכבל; overtake=לעקוף; one-way street=רחוב חד-סטרי`),
cat("jobs", "מקצועות", "👩‍🚒",
`doctor=רופא; nurse=אחות; police officer=שוטר; firefighter=כבאי; farmer=חקלאי; cook=טבח; baker=אופה; pilot=טייס;
 singer=זמר; dancer=רקדן; dentist=רופא שיניים; vet=וטרינר; teacher=מורה; artist=אמן; actor=שחקן; writer=סופר;
 builder=בנאי; waiter=מלצר; soldier=חייל; painter=צייר; mail carrier=דוור; cashier=קופאי; clown=ליצן; job=עבודה;
 worker=עובד; office=משרד; boss=בוס; money=כסף; shop=חנות; fisherman=דייג`,
`engineer=מהנדס; lawyer=עורך דין; programmer=מתכנת; barber=ספר; photographer=צלם; astronaut=אסטרונאוט; carpenter=נגר;
 plumber=שרברב; gardener=גנן; journalist=עיתונאי; librarian=ספרן; scientist=מדען; mechanic=מכונאי; judge=שופט;
 salesperson=מוכר; secretary=מזכיר; pharmacist=רוקח; architect=אדריכל; electrician=חשמלאי; musician=מוזיקאי;
 lifeguard=מציל; guard=שומר; tour guide=מדריך טיולים; flight attendant=דייל; president=נשיא; manager=מנהל;
 inventor=ממציא; designer=מעצב; salary=משכורת; interview=ראיון`,
`accountant=רואה חשבון; psychologist=פסיכולוג; surgeon=מנתח; professor=פרופסור; researcher=חוקר; detective=בלש;
 ambassador=שגריר; mayor=ראש העיר; prime minister=ראש הממשלה; economist=כלכלן; translator=מתרגם; volunteer=מתנדב;
 employer=מעסיק; career=קריירה; profession=מקצוע; unemployed=מובטל; retired=פנסיונר; colleague=עמית לעבודה;
 experience=ניסיון; skill=מיומנות; factory=מפעל; business=עסק; customer=לקוח; meeting=פגישה; shift=משמרת;
 promotion=קידום; entrepreneur=יזם; paramedic=חובש; editor=עורך; producer=מפיק`),
cat("nature", "טבע", "🌳",
`tree=עץ; flower=פרח; sea=ים; river=נהר; mountain=הר; moon=ירח; star=כוכב; grass=דשא; leaf=עלה; forest=יער; beach=חוף;
 sand=חול; stone=אבן; lake=אגם; island=אי; fire=אש; air=אוויר; plant=צמח; wave=גל; mud=בוץ; hill=גבעה; desert=מדבר;
 cave=מערה; seed=זרע; nature=טבע; world=עולם; park=פארק; root=שורש; branch=ענף; sunset=שקיעה`,
`waterfall=מפל; volcano=הר געש; ocean=אוקיינוס; valley=עמק; field=שדה; nest=קן; sunrise=זריחה; Earth=כדור הארץ;
 jungle=ג'ונגל; stream=נחל; cliff=צוק; soil=אדמה; log=בול עץ; bush=שיח; thorn=קוץ; petal=עלה כותרת; space=חלל;
 planet=כוכב לכת; universe=יקום; smoke=עשן; shell=צדף; hole=חור; path=שביל; oasis=נווה מדבר; meadow=אחו; bloom=לפרוח;
 wild=פראי; environment=סביבה; recycle=למחזר; cactus=קקטוס`,
`glacier=קרחון; peninsula=חצי אי; continent=יבשת; equator=קו המשווה; horizon=אופק; galaxy=גלקסיה; comet=שביט;
 eclipse=ליקוי; coral reef=שונית אלמוגים; ecosystem=מערכת אקולוגית; habitat=בית גידול; erosion=סחף; fossil=מאובן;
 mineral=מינרל; crystal=גביש; lava=לבה; crater=מכתש; dune=דיונה; tide=גאות; conservation=שמירת הטבע;
 endangered=בסכנת הכחדה; extinct=נכחד; oxygen=חמצן; gravity=כוח המשיכה; orbit=מסלול; meteor=מטאור; moss=טחב;
 harvest=קציר; landscape=נוף; summit=פסגה`),
cat("sports", "ספורט", "⚽",
`ball=כדור; soccer=כדורגל; basketball=כדורסל; tennis=טניס; swimming=שחייה; running=ריצה; game=משחק; team=קבוצה;
 player=שחקן; goal=שער; sport=ספורט; pool=בריכה; win=לנצח; lose=להפסיד; race=מרוץ; prize=פרס; medal=מדליה; coach=מאמן;
 volleyball=כדורעף; baseball=בייסבול; kick=לבעוט; champion=אלוף; winner=מנצח; helmet=קסדה; net=רשת; whistle=משרוקית;
 karate=קראטה; judo=ג'ודו; gym=חדר כושר; ping-pong=טניס שולחן`,
`referee=שופט; stadium=אצטדיון; gymnastics=התעמלות; skiing=סקי; ice skating=החלקה על קרח; chess=שחמט; court=מגרש;
 cycling=רכיבה על אופניים; surfing=גלישה; trophy=גביע; score=תוצאה; hockey=הוקי; golf=גולף; boxing=אגרוף;
 wrestling=היאבקות; sailing=שיט; diving=צלילה; hiking=טיול רגלי; climbing=טיפוס; marathon=מרתון; Olympics=אולימפיאדה;
 athlete=ספורטאי; training=אימון; goalkeeper=שוער; half-time=מחצית; point=נקודה; rules=חוקים; penalty=פנדל;
 tournament=טורניר; racket=מחבט`,
`league=ליגה; foul=עבירה; captain=קפטן; cheer=לעודד; stretch=להתמתח; opponent=יריב; victory=ניצחון; defeat=הפסד;
 spectators=צופים; competition=תחרות; championship=אליפות; world record=שיא עולם; strategy=אסטרטגיה;
 teamwork=עבודת צוות; fitness=כושר גופני; endurance=סיבולת; sprint=ריצה קצרה; javelin=כידון; high jump=קפיצה לגובה;
 long jump=קפיצה לרוחק; hurdles=משוכות; weightlifting=הרמת משקולות; rowing=חתירה; horse riding=רכיבה על סוסים;
 badminton=בדמינטון; rugby=רוגבי; snowboarding=סנובורד; trampoline=טרמפולינה; scoreboard=לוח תוצאות;
 substitute=שחקן מחליף`),
cat("time", "זמן (ימים וחודשים)", "📅",
`day=יום; night=לילה; morning=בוקר; today=היום; tomorrow=מחר; yesterday=אתמול; week=שבוע; month=חודש; year=שנה;
 Sunday=יום ראשון; Monday=יום שני; Tuesday=יום שלישי; Wednesday=יום רביעי; Thursday=יום חמישי; Friday=יום שישי;
 Saturday=שבת; evening=ערב; hour=שעה; minute=דקה; weekend=סוף שבוע; now=עכשיו; later=אחר כך; time=זמן; noon=צהריים;
 afternoon=אחר הצהריים; before=לפני; after=אחרי; always=תמיד; never=אף פעם; soon=בקרוב`,
`January=ינואר; February=פברואר; March=מרץ; April=אפריל; May=מאי; June=יוני; July=יולי; August=אוגוסט;
 September=ספטמבר; October=אוקטובר; November=נובמבר; December=דצמבר; second=שנייה; calendar=לוח שנה; date=תאריך;
 holiday=חג; half an hour=חצי שעה; midnight=חצות; daily=יומי; weekly=שבועי; sometimes=לפעמים; usually=בדרך כלל;
 often=לעיתים קרובות; past=עבר; future=עתיד; next week=בשבוע הבא; last year=בשנה שעברה; moment=רגע;
 the day after tomorrow=מחרתיים; the day before yesterday=שלשום`,
`century=מאה; decade=עשור; millennium=מילניום; era=עידן; period=תקופה; deadline=מועד אחרון; appointment=תור;
 punctual=דייקן; annual=שנתי; temporary=זמני; permanent=קבוע; eventually=בסופו של דבר; meanwhile=בינתיים;
 recently=לאחרונה; immediately=מיד; rarely=לעיתים רחוקות; previous=קודם; leap year=שנה מעוברת; time zone=אזור זמן;
 stopwatch=שעון עצר; alarm clock=שעון מעורר; dawn=שחר; dusk=בין ערביים; postpone=לדחות; in advance=מראש; on time=בזמן;
 duration=משך זמן; ancient=עתיק; modern=מודרני; monthly=חודשי`),
cat("verbs", "פעלים נפוצים", "🏃",
`eat=לאכול; drink=לשתות; sleep=לישון; run=לרוץ; walk=ללכת; jump=לקפוץ; swim=לשחות; play=לשחק; read=לקרוא; write=לכתוב;
 sing=לשיר; see=לראות; open=לפתוח; close=לסגור; dance=לרקוד; hear=לשמוע; speak=לדבר; sit=לשבת; stand=לעמוד; come=לבוא;
 give=לתת; take=לקחת; buy=לקנות; cook=לבשל; wash=לשטוף; help=לעזור; love=לאהוב; draw=לצייר; laugh=לצחוק; cry=לבכות;
 want=לרצות`,
`know=לדעת; think=לחשוב; learn=ללמוד; teach=ללמד; climb=לטפס; throw=לזרוק; catch=לתפוס; build=לבנות; listen=להקשיב;
 find=למצוא; forget=לשכוח; remember=לזכור; begin=להתחיל; finish=לסיים; carry=לסחוב; push=לדחוף; pull=למשוך;
 wait=לחכות; ask=לשאול; fly=לעוף; sell=למכור; send=לשלוח; show=להראות; tell=לספר; try=לנסות; use=להשתמש;
 need=להזדקק; hide=להתחבא; hold=להחזיק; fall=ליפול; meet=לפגוש; bring=להביא; put=לשים; shout=לצעוק`,
`decide=להחליט; describe=לתאר; compare=להשוות; choose=לבחור; prefer=להעדיף; improve=לשפר; imagine=לדמיין;
 believe=להאמין; understand=להבין; allow=להרשות; refuse=לסרב; agree=להסכים; complain=להתלונן; lend=להשאיל;
 protect=להגן; prepare=להכין; invite=להזמין; notice=לשים לב; suggest=להציע; solve=לפתור; receive=לקבל;
 succeed=להצליח; fail=להיכשל; continue=להמשיך; change=לשנות; collect=לאסוף; breathe=לנשום; promise=להבטיח;
 guess=לנחש; discover=לגלות`),
cat("adjectives", "תארים נפוצים", "✨",
`big=גדול; small=קטן; happy=שמח; sad=עצוב; good=טוב; bad=רע; new=חדש; old=ישן, זקן; tall=גבוה; long=ארוך; fast=מהיר;
 slow=איטי; beautiful=יפה; short=נמוך, קצר; clean=נקי; dirty=מלוכלך; easy=קל; difficult=קשה; strong=חזק; weak=חלש;
 full=מלא; empty=ריק; heavy=כבד; soft=רך; hungry=רעב; tired=עייף; nice=נחמד; funny=מצחיק; young=צעיר; cute=חמוד`,
`rich=עשיר; poor=עני; loud=רועש; quiet=שקט; angry=כועס; afraid=מפחד; brave=אמיץ; smart=חכם; wide=רחב; narrow=צר;
 early=מוקדם; late=מאוחר; sweet=מתוק; sour=חמוץ; thirsty=צמא; busy=עסוק; bored=משועמם; lazy=עצלן; kind=אדיב;
 polite=מנומס; careful=זהיר; dangerous=מסוכן; safe=בטוח; famous=מפורסם; special=מיוחד; strange=מוזר; different=שונה;
 same=זהה; excited=נרגש; surprised=מופתע`,
`deep=עמוק; thick=עבה; thin=דק; sharp=חד; shallow=רדוד; smooth=חלק; rough=מחוספס; honest=ישר; generous=נדיב;
 selfish=אנוכי; patient=סבלני; curious=סקרן; jealous=מקנא; embarrassed=נבוך; nervous=לחוץ; confident=בטוח בעצמו;
 calm=רגוע; serious=רציני; huge=ענק; tiny=זעיר; useful=שימושי; possible=אפשרי; impossible=בלתי אפשרי; necessary=הכרחי;
 important=חשוב; delicious=טעים; awful=נורא; wonderful=נפלא; fresh=טרי; crowded=צפוף`)
],
// English words close enough in meaning (or a whole and its part) that one must not be a wrong answer for the other
syn: [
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
 ["old","ancient"],["dangerous","afraid"],["same","similar"],["hungry","thirsty"],["sour","sweet"]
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
