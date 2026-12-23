// =====================================================================
//  המילים של המשחק "מילים באנגלית" – the words for english-words.html
//  Every line is one word:   english | עברית | picture
//    dog | כלב | 🐶        a clear picture: only the picture is shown
//    fly | זבוב | ~🪰     a picture that only helps: the Hebrew is shown too
//    idea | רעיון          no picture: the Hebrew is shown instead
//  To add a word, add a line under its topic (cat) and level:
//    1 = easy, 2 = medium, 3 = hard.
//  Each English word and each Hebrew meaning should appear only once.
//  Words that could both be right for one question go in SIMILAR below.
// =====================================================================
const EN_WORD_LISTS = [
  // ---------- animals ----------
  { cat: 'animals', level: 1, words: `
cat | חתול | 🐱
dog | כלב | 🐶
lion | אריה | 🦁
elephant | פיל | 🐘
fish | דג | 🐟
bee | דבורה | 🐝
frog | צפרדע | 🐸
horse | סוס | 🐴
monkey | קוף | 🐵
owl | ינשוף | 🦉
pig | חזיר | 🐷
rabbit | ארנב | 🐰
turtle | צב | 🐢
zebra | זברה | 🦓
duck | ברווז | 🦆
cow | פרה | 🐮
giraffe | ג'ירפה | 🦒
snake | נחש | 🐍
bear | דוב | 🐻
mouse | עכבר | 🐭
bird | ציפור | ~🐦
hen | תרנגולת | ~🐔
fox | שועל | 🦊
tiger | טיגריס | 🐯
panda | פנדה | 🐼
sheep | כבשה | 🐑
goat | עז | 🐐
camel | גמל | 🐫
ant | נמלה | 🐜
spider | עכביש | 🕷️
butterfly | פרפר | 🦋
shark | כריש | 🦈
whale | לווייתן | 🐳
crab | סרטן (בים) | 🦀
snail | חילזון | 🐌
koala | קואלה | 🐨
bat | עטלף | 🦇
fly | זבוב | ~🪰
puppy | גור כלבים | ~🐕
kitten | גור חתולים | ~🐈
chick | אפרוח | ~🐥
` },
  { cat: 'animals', level: 2, words: `
wolf | זאב | 🐺
donkey | חמור
penguin | פינגווין | 🐧
dolphin | דולפין | 🐬
octopus | תמנון | 🐙
parrot | תוכי | 🦜
eagle | נשר | ~🦅
swan | ברבור | 🦢
deer | צבי | 🦌
rat | עכברוש | ~🐀
turkey | תרנגול הודו | ~🦃
rooster | תרנגול | 🐓
gorilla | גורילה | 🦍
kangaroo | קנגורו | 🦘
crocodile | תנין | 🐊
lizard | לטאה | 🦎
dinosaur | דינוזאור | 🦕
dragon | דרקון | 🐉
unicorn | חד קרן | 🦄
squirrel | סנאי | ~🐿️
lamb | טלה
calf | עגל
goose | אווז
worm | תולעת | ~🪱
mosquito | יתוש | 🦟
ladybug | פרת משה רבנו | 🐞
cricket | צרצר | ~🦗
hippo | היפופוטם | 🦛
rhino | קרנף | 🦏
pet | חיית מחמד | ~🐾
wing | כנף
tail | זנב
` },
  { cat: 'animals', level: 3, words: `
hedgehog | קיפוד | 🦔
flamingo | פלמינגו | 🦩
peacock | טווס | 🦚
leopard | נמר | ~🐆
cheetah | ברדלס
scorpion | עקרב | 🦂
lobster | לובסטר | 🦞
shrimp | חסילון | ~🦐
squid | דיונון | ~🦑
seal | כלב ים
otter | לוטרה | ~🦦
beaver | בונה (חיה) | ~🦫
sloth | עצלן (חיה) | ~🦥
hamster | אוגר | 🐹
raccoon | דביבון | 🦝
skunk | בואש | ~🦨
badger | גירית | ~🦡
llama | למה (חיה) | ~🦙
pigeon | יונה | ~🕊️
crow | עורב
stork | חסידה
ostrich | יען
caterpillar | זחל | 🐛
beetle | חיפושית | ~🪲
jellyfish | מדוזה
feather | נוצה | 🪶
claw | טופר
insect | חרק
buffalo | תאו | ~🐃
` },

  // ---------- food ----------
  { cat: 'food', level: 1, words: `
apple | תפוח | 🍎
banana | בננה | 🍌
grapes | ענבים | 🍇
lemon | לימון | 🍋
orange | תפוז | 🍊
carrot | גזר | 🥕
corn | תירס | 🌽
pear | אגס | 🍐
tomato | עגבנייה | 🍅
cherry | דובדבן | 🍒
egg | ביצה | 🥚
bread | לחם | 🍞
watermelon | אבטיח | 🍉
pizza | פיצה | 🍕
milk | חלב | 🥛
honey | דבש | 🍯
cake | עוגה | 🎂
candy | סוכרייה | 🍬
cookie | עוגייה | 🍪
cheese | גבינה | 🧀
rice | אורז | ~🍚
soup | מרק | ~🍲
salad | סלט | 🥗
water | מים | ~💧
juice | מיץ | ~🧃
tea | תה | ~🍵
salt | מלח | ~🧂
sugar | סוכר
meat | בשר | ~🥩
melon | מלון (פרי) | ~🍈
peach | אפרסק | 🍑
kiwi | קיווי | 🥝
potato | תפוח אדמה | 🥔
onion | בצל | 🧅
burger | המבורגר | 🍔
fries | צ'יפס | 🍟
food | אוכל | ~🍽️
` },
  { cat: 'food', level: 2, words: `
strawberry | תות | 🍓
pineapple | אננס | 🍍
mango | מנגו | 🥭
coconut | קוקוס | 🥥
avocado | אבוקדו | 🥑
cucumber | מלפפון | 🥒
pepper | פלפל | ~🫑
garlic | שום | 🧄
mushroom | פטרייה | 🍄
broccoli | ברוקולי | 🥦
lettuce | חסה | ~🥬
bean | שעועית
olive | זית | ~🫒
butter | חמאה | 🧈
yogurt | יוגורט
cream | שמנת
chocolate | שוקולד | 🍫
donut | סופגנייה עם חור | 🍩
pancake | פנקייק | 🥞
waffle | ופל בלגי | 🧇
popcorn | פופקורן | 🍿
sandwich | כריך | 🥪
pasta | פסטה | ~🍝
sausage | נקניקייה | ~🌭
chicken | עוף (לאכול) | ~🍗
coffee | קפה | ☕
lemonade | לימונדה
jam | ריבה
nut | אגוז | ~🥜
pie | פאי | 🥧
sushi | סושי | 🍣
taco | טאקו | 🌮
toast | טוסט
cereal | דגני בוקר | ~🥣
fruit | פרי
vegetable | ירק
breakfast | ארוחת בוקר | ~🍳
lunch | ארוחת צהריים
dinner | ארוחת ערב
snack | חטיף
` },
  { cat: 'food', level: 3, words: `
blueberry | אוכמנייה | 🫐
raspberry | פטל
apricot | משמש
plum | שזיף
fig | תאנה
pomegranate | רימון
eggplant | חציל | 🍆
pumpkin | דלעת | 🎃
cabbage | כרוב
spinach | תרד
celery | סלרי
radish | צנונית
zucchini | קישוא
peas | אפונה
almond | שקד
cinnamon | קינמון
vanilla | וניל
flour | קמח
dough | בצק
sauce | רוטב
mustard | חרדל
ketchup | קטשופ
noodles | אטריות | ~🍜
steak | סטייק
salmon | סלמון
tuna | טונה
dessert | קינוח | ~🍨
cupcake | קאפקייק | 🧁
pretzel | בייגלה | ~🥨
croissant | קרואסון | 🥐
lollipop | סוכרייה על מקל | 🍭
milkshake | מילקשייק
recipe | מתכון
meal | ארוחה
` },

  // ---------- body ----------
  { cat: 'body', level: 1, words: `
nose | אף | 👃
eye | עין | 👁️
ear | אוזן | 👂
hand | יד | ✋
leg | רגל | 🦵
foot | כף רגל | 🦶
mouth | פה | ~👄
tooth | שן | 🦷
hair | שיער
head | ראש
face | פנים
arm | זרוע | ~💪
finger | אצבע | ~☝️
heart | לב | ❤️
back | גב
neck | צוואר
body | גוף
toe | בוהן (ברגל)
` },
  { cat: 'body', level: 2, words: `
tongue | לשון | 👅
bone | עצם | 🦴
brain | מוח | 🧠
knee | ברך
shoulder | כתף
elbow | מרפק
stomach | בטן
chin | סנטר
cheek | לחי
lips | שפתיים
thumb | אגודל | ~👍
skin | עור
blood | דם | ~🩸
beard | זקן (על הפנים) | ~🧔
tear | דמעה | ~😢
` },
  { cat: 'body', level: 3, words: `
forehead | מצח
eyebrow | גבה
eyelash | ריס
throat | גרון
chest | חזה
waist | מותניים
wrist | פרק כף היד
ankle | קרסול
heel | עקב
muscle | שריר
lungs | ריאות
skeleton | שלד
fist | אגרוף | ~✊
mustache | שפם
voice | קול
` },

  // ---------- people ----------
  { cat: 'people', level: 1, words: `
queen | מלכה | 👸
king | מלך | ~🤴
mother | אימא | ~👩
father | אבא | ~👨
sister | אחות
brother | אח
baby | תינוק | 👶
boy | ילד | 👦
girl | ילדה | 👧
man | גבר
woman | אישה
grandma | סבתא | 👵
grandpa | סבא | 👴
family | משפחה | 👪
friend | חבר
teacher | מורה | ~🧑‍🏫
doctor | רופא | ~🧑‍⚕️
name | שם (של אדם)
clown | ליצן | 🤡
robot | רובוט | 🤖
` },
  { cat: 'people', level: 2, words: `
son | בן
daughter | בת
aunt | דודה
uncle | דוד
cousin | בן דוד
parents | הורים
child | ילד או ילדה
people | אנשים | ~👥
nurse | אח או אחות בבית חולים
police | משטרה | ~👮
firefighter | כבאי | ~🧑‍🚒
farmer | חקלאי | ~🧑‍🌾
cook | טבח | ~🧑‍🍳
driver | נהג
pilot | טייס | ~🧑‍✈️
singer | זמר | ~🧑‍🎤
dancer | רקדנית | ~💃
artist | אמן | ~🧑‍🎨
student | תלמיד
prince | נסיך
princess | נסיכה
pirate | פיראט
witch | מכשפה | ~🧙‍♀️
fairy | פיה | 🧚
ghost | רוח רפאים | 👻
monster | מפלצת | ~👹
mermaid | בת ים | 🧜‍♀️
ninja | נינג'ה | 🥷
soldier | חייל
neighbor | שכן
` },
  { cat: 'people', level: 3, words: `
astronaut | אסטרונאוט | 🧑‍🚀
scientist | מדען | ~🧑‍🔬
dentist | רופא שיניים
engineer | מהנדס
builder | בנאי | ~👷
lawyer | עורך דין
judge | שופט (בבית משפט) | ~🧑‍⚖️
waiter | מלצר
baker | אופה
barber | סַפָּר | ~💈
writer | סופר
actor | שחקן (בסרט)
magician | קוסם
detective | בלש | 🕵️
hero | גיבור | ~🦸
giant | ענק (דמות)
twins | תאומים | ~👯
husband | בעל
wife | רעיה
guest | אורח
captain | קפטן
leader | מנהיג
stranger | אדם זר
crowd | קהל
` },

  // ---------- home ----------
  { cat: 'home', level: 1, words: `
house | בית | 🏠
key | מפתח | 🔑
umbrella | מטרייה | ☂️
door | דלת | 🚪
bed | מיטה | 🛏️
chair | כיסא | 🪑
table | שולחן
lamp | מנורה
cup | ספל
glass | כוס זכוכית
plate | צלחת
spoon | כף | 🥄
fork | מזלג
knife | סכין
clock | שעון קיר | ~🕒
phone | טלפון | ~📱
room | חדר
bath | אמבטיה | 🛁
soap | סבון | 🧼
window | חלון | ~🪟
wall | קיר
floor | רצפה
box | קופסה | 📦
bag | תיק | ~👜
` },
  { cat: 'home', level: 2, words: `
kitchen | מטבח
bedroom | חדר שינה
bathroom | חדר אמבטיה
garden | גינה | ~🏡
roof | גג
stairs | מדרגות
sofa | ספה | 🛋️
shelf | מדף
mirror | מראה | ~🪞
pillow | כרית
blanket | שמיכה
towel | מגבת
carpet | שטיח
curtain | וילון
oven | תנור
fridge | מקרר
sink | כיור
shower | מקלחת | 🚿
toilet | שירותים | 🚽
brush | מברשת
toothbrush | מברשת שיניים | 🪥
comb | מסרק
bottle | בקבוק | ~🍼
bowl | קערה
pot | סיר
candle | נר | 🕯️
basket | סל | 🧺
broom | מטאטא | 🧹
bucket | דלי | ~🪣
television | טלוויזיה | 📺
radio | רדיו | 📻
` },
  { cat: 'home', level: 3, words: `
ceiling | תקרה
basement | מרתף
attic | עליית גג
balcony | מרפסת
chimney | ארובה
fence | גדר
gate | שער
doorbell | פעמון דלת
drawer | מגירה
closet | ארון בגדים
cupboard | ארון מטבח
mattress | מזרן
faucet | ברז | ~🚰
kettle | קומקום | ~🫖
microwave | מיקרוגל
dishwasher | מדיח כלים
vacuum | שואב אבק
sponge | ספוג | ~🧽
trash | אשפה | ~🗑️
furniture | רהיטים
lightbulb | נורה | 💡
battery | סוללה | 🔋
keyboard | מקלדת | ⌨️
screen | מסך | ~🖥️
camera | מצלמה | 📷
` },

  // ---------- clothes ----------
  { cat: 'clothes', level: 1, words: `
hat | כובע | 🎩
shirt | חולצה | 👕
pants | מכנסיים | 👖
dress | שמלה | 👗
shoe | נעל | ~👟
sock | גרב | 🧦
coat | מעיל | ~🧥
skirt | חצאית
ring | טבעת | 💍
cap | כובע מצחייה | 🧢
` },
  { cat: 'clothes', level: 2, words: `
boots | מגפיים | ~👢
gloves | כפפות | 🧤
scarf | צעיף | 🧣
belt | חגורה
glasses | משקפיים | 👓
sunglasses | משקפי שמש | 🕶️
watch | שעון יד | ⌚
crown | כתר | 👑
pocket | כיס
button | כפתור
shorts | מכנסיים קצרים | 🩳
sweater | סוודר
jacket | ז'קט
pajamas | פיג'מה
tie | עניבה | 👔
swimsuit | בגד ים | ~🩱
sandals | סנדלים | ~👡
clothes | בגדים
` },
  { cat: 'clothes', level: 3, words: `
necklace | שרשרת | ~📿
bracelet | צמיד
earring | עגיל
sleeve | שרוול
collar | צווארון
zipper | רוכסן
shoelace | שרוך
slippers | נעלי בית
sneakers | נעלי ספורט
helmet | קסדה | ~⛑️
apron | סינר
uniform | מדים
costume | תחפושת
mask | מסכה | ~🎭
wallet | ארנק | ~👛
jewelry | תכשיטים
fashion | אופנה
` },

  // ---------- school ----------
  { cat: 'school', level: 1, words: `
book | ספר | 📖
pen | עט | 🖊️
pencil | עיפרון | ✏️
school | בית ספר | 🏫
class | כיתה
desk | שולחן כתיבה
paper | נייר | ~📄
ruler | סרגל | 📏
page | עמוד
word | מילה
letter | אות (או מכתב)
number | מספר | ~🔢
map | מפה | 🗺️
line | קו
test | מבחן | ~📝
` },
  { cat: 'school', level: 2, words: `
scissors | מספריים | ✂️
glue | דבק
eraser | מחק
crayon | צבע שעווה | 🖍️
backpack | תרמיל | 🎒
notebook | מחברת | 📓
computer | מחשב | 💻
lesson | שיעור
homework | שיעורי בית
question | שאלה | ~❓
answer | תשובה
story | סיפור
picture | תמונה | ~🖼️
circle | עיגול | ~🔵
square | ריבוע | ~🟦
triangle | משולש | ~🔺
sentence | משפט
math | חשבון | ~🧮
science | מדע | ~🔬
history | היסטוריה
English | אנגלית
Hebrew | עברית
board | לוח
chalk | גיר
break | הפסקה
library | ספרייה
` },
  { cat: 'school', level: 3, words: `
dictionary | מילון
alphabet | אלפבית | ~🔤
calculator | מחשבון
calendar | לוח שנה | 📅
envelope | מעטפה | ✉️
magnet | מגנט | 🧲
telescope | טלסקופ | 🔭
globe | גלובוס | ~🌍
rectangle | מלבן
angle | זווית
language | שפה
grammar | דקדוק
spelling | איות
exercise | תרגיל
mistake | טעות
example | דוגמה
project | פרויקט
knowledge | ידע
education | חינוך
geography | גאוגרפיה
diploma | תעודה
printer | מדפסת | 🖨️
newspaper | עיתון | 📰
stapler | שדכן
` },

  // ---------- places ----------
  { cat: 'places', level: 1, words: `
park | פארק
zoo | גן חיות
shop | חנות | ~🏪
farm | חווה
home | הבית שלי
city | עיר | ~🏙️
street | רחוב
beach | חוף הים | 🏖️
pool | בריכה | ~🏊
tent | אוהל | ⛺
road | כביש | ~🛣️
` },
  { cat: 'places', level: 2, words: `
hospital | בית חולים | 🏥
restaurant | מסעדה
hotel | בית מלון | 🏨
bank | בנק | ~🏦
market | שוק
museum | מוזיאון
castle | טירה | 🏰
bridge | גשר | ~🌉
village | כפר
country | מדינה
airport | שדה תעופה
station | תחנה | ~🚉
playground | גן שעשועים
circus | קרקס | 🎪
cinema | קולנוע
bakery | מאפייה
office | משרד
tower | מגדל | ~🗼
corner | פינה
world | עולם | ~🌎
` },
  { cat: 'places', level: 3, words: `
stadium | אצטדיון | ~🏟️
factory | מפעל | 🏭
theater | תיאטרון
supermarket | סופרמרקט
pharmacy | בית מרקחת
university | אוניברסיטה
lighthouse | מגדלור
harbor | נמל
palace | ארמון
temple | מקדש
statue | פסל | ~🗽
fountain | מזרקה | ⛲
sidewalk | מדרכה
highway | כביש מהיר
tunnel | מנהרה
elevator | מעלית | ~🛗
building | בניין | ~🏢
apartment | דירה
capital | עיר בירה
border | גבול
entrance | כניסה
exit | יציאה
` },

  // ---------- transport ----------
  { cat: 'transport', level: 1, words: `
car | מכונית | 🚗
train | רכבת | 🚂
boat | סירה | ⛵
bus | אוטובוס | 🚌
bike | אופניים | 🚲
truck | משאית | 🚚
plane | מטוס | ✈️
ship | אונייה | 🚢
taxi | מונית | 🚕
rocket | רקטה | 🚀
van | טנדר סגור
` },
  { cat: 'transport', level: 2, words: `
helicopter | מסוק | 🚁
tractor | טרקטור | 🚜
scooter | קורקינט | 🛴
motorcycle | אופנוע | 🏍️
ambulance | אמבולנס | 🚑
wheel | גלגל
ticket | כרטיס | 🎫
traffic | תנועה בכביש
anchor | עוגן | ⚓
trip | טיול
suitcase | מזוודה | 🧳
engine | מנוע
seat | מושב
sail | מפרש
` },
  { cat: 'transport', level: 3, words: `
submarine | צוללת
spaceship | חללית | ~🛸
canoe | קאנו | ~🛶
wagon | עגלה
carriage | כרכרה
parachute | מצנח | 🪂
passenger | נוסע
passport | דרכון | ~🛂
journey | מסע
compass | מצפן | 🧭
luggage | מטען
fuel | דלק | ~⛽
brake | בלם
crosswalk | מעבר חציה
vehicle | כלי רכב
` },

  // ---------- play, sport and music ----------
  { cat: 'play', level: 1, words: `
ball | כדור | ⚽
kite | עפיפון | 🪁
violin | כינור | 🎻
game | משחק | ~🎮
toy | צעצוע | ~🧸
doll | בובה | ~🪆
drum | תוף | 🥁
song | שיר | ~🎵
balloon | בלון | 🎈
party | מסיבה | ~🎉
swing | נדנדה
goal | שער (גול) | ~🥅
` },
  { cat: 'play', level: 2, words: `
guitar | גיטרה | 🎸
piano | פסנתר | 🎹
trumpet | חצוצרה | 🎺
puzzle | פאזל | 🧩
soccer | כדורגל
basketball | כדורסל | 🏀
tennis | טניס | 🎾
chess | שחמט | ~♟️
dice | קוביית משחק | 🎲
cards | קלפים | ~🃏
slide | מגלשה
team | קבוצה
winner | מנצח
prize | פרס | ~🏆
medal | מדליה | 🏅
music | מוזיקה | ~🎶
movie | סרט | ~🎬
birthday | יום הולדת
holiday | חג
magic | קסם | ~🪄
joke | בדיחה
paint | צבע (לציור) | ~🎨
` },
  { cat: 'play', level: 3, words: `
microphone | מיקרופון | 🎤
saxophone | סקסופון | 🎷
flute | חליל
harp | נבל
orchestra | תזמורת
volleyball | כדורעף | 🏐
baseball | בייסבול | ⚾
bowling | באולינג | 🎳
skateboard | סקייטבורד | 🛹
gymnastics | התעמלות | ~🤸
karate | קרטה | ~🥋
surfing | גלישת גלים | 🏄
skiing | סקי | ~⛷️
wrestling | היאבקות
marathon | מרתון
champion | אלוף
player | שחקן (במשחק)
referee | שופט (במשחק)
whistle | משרוקית
hobby | תחביב
adventure | הרפתקה
fireworks | זיקוקים | 🎆
carousel | קרוסלה | 🎠
trampoline | טרמפולינה
` },

  // ---------- things and nature ----------
  { cat: 'nature', level: 1, words: `
sun | שמש | ☀️
moon | ירח | 🌙
star | כוכב | ⭐
tree | עץ | 🌳
flower | פרח | 🌻
rainbow | קשת | 🌈
gift | מתנה | 🎁
sea | ים
sky | שמיים
rain | גשם | ~🌧️
snow | שלג | ~❄️
wind | רוח | ~🌬️
cloud | ענן | ☁️
fire | אש | 🔥
leaf | עלה | ~🍃
grass | דשא
sand | חול
rock | סלע | ~🪨
hill | גבעה
river | נהר
bell | פעמון | 🔔
flag | דגל | ~🚩
money | כסף | ~💰
` },
  { cat: 'nature', level: 2, words: `
mountain | הר | ~⛰️
forest | יער
lake | אגם
island | אי | 🏝️
desert | מדבר | 🏜️
wave | גל | 🌊
stone | אבן
storm | סערה | ~⛈️
lightning | ברק | ~⚡
thunder | רעם
fog | ערפל | ~🌫️
ice | קרח | ~🧊
snowman | איש שלג | ⛄
rose | ורד | 🌹
tulip | צבעוני | 🌷
cactus | קקטוס | 🌵
branch | ענף
root | שורש
seed | זרע
plant | צמח | ~🌱
bush | שיח
earth | כדור הארץ | ~🌏
space | חלל | ~🌌
planet | כוכב לכת | 🪐
hammer | פטיש | 🔨
ladder | סולם | 🪜
rope | חבל | ~🪢
nail | מסמר
wood | עץ (חומר) | ~🪵
gold | זהב
silver | כסף (מתכת)
weather | מזג אוויר
shadow | צל
smoke | עשן
air | אוויר
` },
  { cat: 'nature', level: 3, words: `
volcano | הר געש | 🌋
waterfall | מפל מים
earthquake | רעידת אדמה
tornado | טורנדו | 🌪️
hurricane | הוריקן
ocean | אוקיינוס
valley | עמק
cave | מערה
jungle | ג'ונגל
swamp | ביצה (עם בוץ)
puddle | שלולית
mud | בוץ
dust | אבק
icicle | נטיף קרח
sunrise | זריחה | ~🌅
sunset | שקיעה | ~🌇
temperature | טמפרטורה | ~🌡️
nature | טבע
season | עונה
seashell | צדף | 🐚
pinecone | אצטרובל
palm | דקל | 🌴
petal | עלה כותרת
diamond | יהלום | 💎
treasure | אוצר
metal | מתכת
plastic | פלסטיק
screwdriver | מברג | ~🪛
shovel | את חפירה
axe | גרזן | 🪓
saw | מסור | ~🪚
needle | מחט | ~🪡
thread | חוט | ~🧵
machine | מכונה
electricity | חשמל | ~🔌
flashlight | פנס | 🔦
` },

  // ---------- actions ----------
  { cat: 'actions', level: 1, words: `
run | לרוץ | ~🏃
walk | ללכת | ~🚶
jump | לקפוץ
eat | לאכול
drink | לשתות
sleep | לישון | ~😴
sit | לשבת
stand | לעמוד | ~🧍
play | לשחק
read | לקרוא
write | לכתוב | ~✍️
draw | לצייר
sing | לשיר
dance | לרקוד
swim | לשחות
look | להסתכל | ~👀
see | לראות
hear | לשמוע
go | ללכת או לנסוע
come | לבוא
stop | לעצור | ~🛑
open | לפתוח
close | לסגור
give | לתת
take | לקחת
like | לחבב
love | לאהוב | ~😍
want | לרצות
help | לעזור
say | לומר
cry | לבכות | ~😭
laugh | לצחוק | ~😂
smile | לחייך | ~😊
make | להכין
have | יש (שייך למישהו)
` },
  { cat: 'actions', level: 2, words: `
throw | לזרוק
catch | לתפוס
kick | לבעוט
climb | לטפס | ~🧗
ride | לרכוב | ~🚴
drive | לנהוג
wash | לשטוף
clean | לנקות
cut | לגזור
build | לבנות
buy | לקנות
sell | למכור
pay | לשלם
ask | לשאול
tell | לספר
speak | לדבר | ~🗣️
listen | להקשיב
think | לחשוב | ~🤔
know | לדעת
learn | ללמוד
teach | ללמד
work | לעבוד
wait | לחכות
start | להתחיל
finish | לסיים
find | למצוא
lose | לאבד
win | לנצח
push | לדחוף
pull | למשוך
carry | לסחוב
bring | להביא
send | לשלוח
show | להראות
put | לשים
turn | לפנות
fall | ליפול
sneeze | להתעטש | ~🤧
hug | לחבק | ~🤗
kiss | לנשק | ~😘
hide | להתחבא
count | לספור
live | לחיות
need | להזדקק
try | לנסות
use | להשתמש
wear | ללבוש
wake | להתעורר
fix | לתקן | ~🔧
call | להתקשר | ~📞
visit | לבקר
travel | לטייל
meet | לפגוש
` },
  { cat: 'actions', level: 3, words: `
remember | לזכור
forget | לשכוח
understand | להבין
believe | להאמין
decide | להחליט
choose | לבחור
explain | להסביר
describe | לתאר
compare | להשוות
solve | לפתור
guess | לנחש
imagine | לדמיין
dream | לחלום | ~💭
hope | לקוות
promise | להבטיח
agree | להסכים
argue | להתווכח
share | לשתף
borrow | לשאול (חפץ)
return | להחזיר
follow | לעקוב
arrive | להגיע
leave | לעזוב
stay | להישאר
continue | להמשיך
practice | להתאמן
improve | להשתפר
protect | להגן
save | להציל
collect | לאסוף
discover | לגלות
invent | להמציא
create | ליצור
change | לשנות
grow | לגדול
breathe | לנשום
whisper | ללחוש
shout | לצעוק
yawn | לפהק | ~🥱
scratch | לגרד
crawl | לזחול
dig | לחפור
bake | לאפות
boil | להרתיח
fry | לטגן
mix | לערבב
taste | לטעום
smell | להריח
touch | לגעת
celebrate | לחגוג | ~🥳
` },

  // ---------- describing words and colors ----------
  { cat: 'describe', level: 1, words: `
red | אדום | ~🔴
blue | כחול
green | ירוק | ~🟢
yellow | צהוב | ~🟡
black | שחור | ~⚫
white | לבן | ~⚪
pink | ורוד
brown | חום (צבע) | ~🟤
big | גדול
small | קטן
hot | חם | ~🥵
cold | קר | ~🥶
good | טוב
bad | רע
happy | שמח | ~😀
sad | עצוב | ~🙁
new | חדש
old | ישן
fast | מהיר
slow | איטי
long | ארוך
short | קצר
nice | נחמד
funny | מצחיק
wet | רטוב
dry | יבש
` },
  { cat: 'describe', level: 2, words: `
purple | סגול | ~🟣
gray | אפור
tall | גבוה
young | צעיר
strong | חזק
weak | חלש
heavy | כבד
light | קל (לא כבד)
hard | קשה
soft | רך
easy | פשוט וקל
full | מלא
empty | ריק
dirty | מלוכלך
angry | כועס | ~😠
tired | עייף
hungry | רעב
thirsty | צמא
scared | מפוחד | ~😨
brave | אמיץ
smart | חכם
silly | טיפשי | ~🤪
pretty | יפה
ugly | מכוער
loud | רועש
quiet | שקט | ~🤫
sweet | מתוק
sour | חמוץ
sick | חולה | ~🤒
rich | עשיר
poor | עני
round | עגול
dark | חשוך
bright | בהיר
warm | חמים
cool | קריר
kind | אדיב
great | נהדר
different | שונה
same | אותו דבר
ready | מוכן
busy | עסוק
free | חופשי
` },
  { cat: 'describe', level: 3, words: `
beautiful | יפהפה
delicious | טעים | ~😋
dangerous | מסוכן | ~⚠️
careful | זהיר
important | חשוב
interesting | מעניין
boring | משעמם
difficult | לא קל
expensive | יקר
cheap | זול
famous | מפורסם
favorite | הכי אהוב
excited | נרגש | ~🤩
surprised | מופתע | ~😮
worried | מודאג | ~😟
nervous | לחוץ
proud | גאה
jealous | מקנא
lonely | בודד
shy | ביישן
polite | מנומס
rude | גס רוח
honest | ישר (לא משקר)
lazy | עצלן
curious | סקרן
patient | סבלני
friendly | חברותי
healthy | בריא
special | מיוחד
strange | מוזר
wonderful | נפלא
terrible | נורא
perfect | מושלם
possible | אפשרי
modern | מודרני
ancient | עתיק
wide | רחב
narrow | צר
deep | עמוק
thick | עבה
thin | דק
sharp | חד
smooth | חלק
bitter | מר
spicy | חריף | ~🌶️
sticky | דביק
colorful | צבעוני מאוד
frozen | קפוא
` },

  // ---------- numbers and time ----------
  { cat: 'time', level: 1, words: `
one | אחת | ~1️⃣
two | שתיים | ~2️⃣
three | שלוש | ~3️⃣
four | ארבע | ~4️⃣
five | חמש | ~5️⃣
six | שש | ~6️⃣
seven | שבע | ~7️⃣
eight | שמונה | ~8️⃣
nine | תשע | ~9️⃣
ten | עשר | ~🔟
day | יום
night | לילה | ~🌃
today | היום
now | עכשיו
zero | אפס | ~0️⃣
` },
  { cat: 'time', level: 2, words: `
eleven | אחת עשרה (11)
twelve | שתים עשרה (12)
thirteen | שלוש עשרה (13)
fifteen | חמש עשרה (15)
twenty | עשרים (20)
thirty | שלושים (30)
fifty | חמישים (50)
hundred | מאה | ~💯
morning | בוקר
evening | ערב
noon | צהריים
week | שבוע
month | חודש
year | שנה
hour | שעה
minute | דקה
time | זמן | ~⏳
tomorrow | מחר
yesterday | אתמול
Sunday | יום ראשון
Monday | יום שני
Tuesday | יום שלישי
Wednesday | יום רביעי
Thursday | יום חמישי
Friday | יום שישי
Saturday | יום שבת
summer | קיץ
winter | חורף
spring | אביב
autumn | סתיו
first | ראשון
last | אחרון
` },
  { cat: 'time', level: 3, words: `
fourteen | ארבע עשרה (14)
sixteen | שש עשרה (16)
seventeen | שבע עשרה (17)
eighteen | שמונה עשרה (18)
nineteen | תשע עשרה (19)
forty | ארבעים (40)
sixty | שישים (60)
seventy | שבעים (70)
eighty | שמונים (80)
ninety | תשעים (90)
thousand | אלף
million | מיליון
half | חצי
quarter | רבע
second | שנייה
January | ינואר
February | פברואר
March | מרץ
April | אפריל
May | מאי
June | יוני
July | יולי
August | אוגוסט
September | ספטמבר
October | אוקטובר
November | נובמבר
December | דצמבר
midnight | חצות
weekend | סוף שבוע
century | מאה שנים
future | עתיד
past | עבר
` },

  // ---------- little words ----------
  { cat: 'little', level: 1, words: `
yes | כן | ~✅
no | לא | ~❌
hello | שלום | ~👋
you | אתה או את
he | הוא
she | היא
we | אנחנו
they | הם או הן
my | שלי
in | בתוך
on | על
up | למעלה | ~⬆️
down | למטה | ~⬇️
and | וגם
` },
  { cat: 'little', level: 2, words: `
what | מה
who | מי
where | איפה
when | מתי
why | למה
how | איך
please | בבקשה | ~🙏
thanks | תודה
sorry | סליחה
goodbye | להתראות
under | מתחת
behind | מאחורי
between | בין
near | ליד
left | שמאל | ~⬅️
right | ימין | ~➡️
here | כאן
there | שם (במקום ההוא)
with | עם
without | בלי
before | לפני
after | אחרי
always | תמיד
never | אף פעם
maybe | אולי
because | כי
more | עוד
all | הכול
many | הרבה
very | מאוד
again | שוב
` },
  { cat: 'little', level: 3, words: `
sometimes | לפעמים
usually | בדרך כלל
often | לעיתים קרובות
already | כבר
almost | כמעט
enough | מספיק
together | ביחד
alone | לבד
inside | בפנים
outside | בחוץ
above | מעל
through | דרך (לעבור בתוך)
around | מסביב
against | נגד
during | במשך
until | עד
although | למרות
however | אבל בכל זאת
everyone | כולם
someone | מישהו
nobody | אף אחד
something | משהו
nothing | שום דבר
everywhere | בכל מקום
which | איזה
whose | של מי
` }
];

// The lists above as one array of { word, he, emoji, showHe, cat, level }.
const EN_WORDS = EN_WORD_LISTS.flatMap(({ cat, level, words }) =>
  words.trim().split('\n').map(line => {
    const [word, he, pic = ''] = line.split('|').map(s => s.trim());
    return { word, he, emoji: pic.replace('~', ''), showHe: !pic || pic.startsWith('~'), cat, level };
  }));

// Words close enough in meaning (or picture) that they are never offered together as answers.
const SIMILAR = [
  'dog puppy', 'cat kitten', 'mouse rat hamster', 'hen rooster chick', 'duck goose swan', 'sheep lamb', 'cow calf buffalo',
  'tiger leopard cheetah', 'monkey gorilla', 'ladybug beetle insect', 'worm caterpillar', 'octopus squid', 'lobster shrimp crab',
  'candy lollipop', 'cake cupcake', 'pasta noodles', 'juice lemonade', 'bread toast', 'meat steak', 'lunch dinner meal', 'peas bean',
  'mouth lips', 'foot leg heel', 'face cheek', 'toe finger thumb', 'arm hand', 'skeleton bone',
  'queen princess', 'king prince', 'boy child son', 'girl child daughter', 'man husband', 'woman wife', 'mother father parents', 'people crowd',
  'closet cupboard', 'cup glass bowl', 'lamp lightbulb candle', 'brush broom comb', 'bath bathroom shower', 'sink faucet', 'television screen',
  'hat cap', 'coat jacket sweater', 'shoe sneakers boots sandals slippers', 'pants shorts', 'dress skirt', 'glasses sunglasses', 'clothes uniform costume',
  'book notebook', 'pen pencil crayon', 'paper page', 'word letter', 'test exercise', 'square rectangle', 'map globe',
  'shop market supermarket', 'road street highway', 'castle palace', 'city village capital', 'building tower apartment home',
  'boat ship sail canoe', 'rocket spaceship', 'car vehicle', 'van truck', 'bike motorcycle', 'trip journey', 'suitcase luggage',
  'game puzzle', 'song music', 'party birthday holiday', 'winner champion', 'prize medal',
  'sea ocean wave', 'rock stone', 'hill mountain', 'forest jungle', 'tree plant wood', 'flower rose tulip plant', 'flower petal', 'storm rain thunder lightning',
  'tornado hurricane storm', 'snow ice', 'sun sunrise sunset', 'thread rope needle', 'planet earth', 'space planet star', 'mud swamp', 'bush plant tree', 'wind air',
  'look see', 'hear listen', 'say speak tell', 'go leave', 'walk go', 'come arrive', 'stop finish', 'make build create', 'like love', 'cry shout',
  'give share', 'take borrow', 'bring carry', 'wash clean', 'find discover', 'learn know understand', 'choose decide', 'wait stay', 'return give bring', 'cut saw',
  'fix solve', 'invent create', 'think imagine guess', 'help save protect', 'use take', 'visit travel', 'explain describe tell', 'throw put', 'play practice',
  'big tall great', 'small short thin', 'cold cool frozen', 'hot warm', 'good nice great wonderful', 'bad terrible', 'fast busy', 'happy excited', 'old ancient', 'new modern young',
  'hard difficult', 'pretty beautiful', 'scared worried nervous', 'nice kind friendly polite', 'brave strong', 'silly funny', 'light bright easy', 'thin narrow', 'wide thick',
  'great wonderful perfect', 'different strange special', 'quiet shy', 'sweet delicious', 'important special', 'easy possible',
  'night evening midnight', 'noon day', 'time hour', 'autumn winter', 'second minute', 'hundred century',
  'in inside', 'on above up', 'under down', 'many more all enough', 'hello goodbye', 'please thanks', 'always usually often sometimes', 'nobody never no nothing', 'here near',
  'everyone all they', 'what which', 'who whose', 'with together', 'without alone', 'before already'
].map(g => g.split(' '));
