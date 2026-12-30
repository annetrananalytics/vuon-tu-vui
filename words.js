/* KHUNG TỪ VỰNG: chặng 1 Starters, 2 Movers, 3 Flyers.
   Cấp của từ đối chiếu với danh sách từ Cambridge cho kỳ thi thiếu nhi, chia chủ đề và dịch nghĩa riêng cho app này.
   Mỗi dòng: từ tiếng Anh | nghĩa tiếng Việt | tên hình (bỏ trống cũng được)
   Muốn thêm chủ đề: chép nguyên một dòng T(...), đổi mã, chặng, tên và các từ. */
const TOPICS = [], T = (id, level, name, words) => TOPICS.push({ id, level, name, words });
const LEVELS = { 1: 'Starters', 2: 'Movers', 3: 'Flyers', 4: 'Ở trung tâm', 5: 'Bài thêm' };

/* ===== CHẶNG 1: STARTERS ===== */
T('animals',1,'Con vật',`cat|con mèo
dog|con chó
pig|con heo
cow|con bò
duck|con vịt
fish|con cá
bird|con chim
frog|con ếch`);
T('colors',1,'Màu sắc',`red|màu đỏ
blue|màu xanh dương
pink|màu hồng
green|màu xanh lá
black|màu đen
white|màu trắng
yellow|màu vàng
orange|màu cam
brown|màu nâu
purple|màu tím
grey|màu xám`);
T('numbers',1,'Số đếm',`one|số 1
two|số 2
three|số 3
four|số 4
five|số 5
six|số 6
seven|số 7
eight|số 8
nine|số 9
ten|số 10`);
T('farm',1,'Nông trại',`horse|con ngựa|horse
sheep|con cừu|ewe
goat|con dê|goat
donkey|con lừa|donkey
chicken|con gà|rooster
bee|con ong|honeybee
mouse|con chuột|mouse
spider|con nhện|spider
lizard|thằn lằn|lizard`);
T('zoo',1,'Sở thú',`bear|con gấu|bear
hippo|hà mã|hippopotamus
zebra|ngựa vằn|zebra
tiger|con hổ|tiger
snake|con rắn|snake
monkey|con khỉ|monkey
giraffe|hươu cao cổ|giraffe
elephant|con voi|elephant
crocodile|cá sấu|crocodile
polar bear|gấu trắng|polar-bear`);
T('family',1,'Gia đình',`mum|mẹ|woman
dad|ba|man
baby|em bé|baby
sister|chị, em gái|girl
brother|anh, em trai|boy
grandma|bà|old-woman
grandpa|ông|old-man
cousin|anh chị em họ|
friend|bạn|people-hugging
family|gia đình|`);
T('body',1,'Cơ thể',`eye|mắt|eye
ear|tai|ear
nose|mũi|nose
mouth|miệng|mouth
hand|bàn tay|raised-hand
foot|bàn chân|foot
leg|chân|leg
arm|cánh tay|flexed-biceps
head|cái đầu|bust-in-silhouette
hair|tóc|woman-curly-hair`);
T('fruit',1,'Trái cây',`apple|quả táo|red-apple
pear|quả lê|pear
lemon|quả chanh vàng|lemon
lime|quả chanh xanh|lime
kiwi|quả kiwi|kiwi-fruit
grape|quả nho|grapes
mango|quả xoài|mango
banana|quả chuối|banana
coconut|quả dừa|coconut
pineapple|quả dứa|pineapple
watermelon|dưa hấu|watermelon`);
T('food',1,'Đồ ăn',`egg|quả trứng|egg
rice|cơm|cooked-rice
meat|thịt|cut-of-meat
cake|bánh kem|birthday-cake
bread|bánh mì|bread
candy|kẹo|candy
burger|bánh burger|hamburger
sausage|xúc xích|hot-dog
ice cream|kem|ice-cream
chocolate|sô cô la|chocolate-bar`);
T('veg',1,'Rau củ và bữa ăn',`bean|hạt đậu|beans
pea|đậu Hà Lan|pea-pod
onion|củ hành|onion
carrot|cà rốt|carrot
potato|khoai tây|potato
tomato|cà chua|tomato
milk|sữa|glass-of-milk
juice|nước ép|beverage-box
water|nước|droplet
lunch|bữa trưa|bento-box
dinner|bữa tối|fork-and-knife-with-plate
breakfast|bữa sáng|cooking`);
T('clothes',1,'Quần áo',`hat|cái mũ|womans-hat
sock|chiếc tất|socks
shoe|chiếc giày|running-shoe
dress|cái đầm|dress
shirt|áo sơ mi|t-shirt
skirt|chân váy|
jeans|quần jean|jeans
boots|đôi ủng|womans-boot
jacket|áo khoác|coat
shorts|quần soóc|shorts
glasses|mắt kính|glasses
trousers|quần dài|`);
T('house',1,'Ngôi nhà',`house|ngôi nhà|house
door|cánh cửa|door
wall|bức tường|brick
floor|sàn nhà|
window|cửa sổ|window
garden|khu vườn|house-with-garden
kitchen|nhà bếp|
bedroom|phòng ngủ|person-in-bed
bathroom|phòng tắm|bathtub
living room|phòng khách|`);
T('things',1,'Đồ trong nhà',`bed|cái giường|bed
lamp|cái đèn|light-bulb
sofa|ghế sofa|couch-and-lamp
chair|cái ghế|chair
table|cái bàn|
clock|đồng hồ|mantelpiece-clock
phone|điện thoại|mobile-phone
mirror|cái gương|mirror
camera|máy ảnh|camera
cupboard|tủ có cánh|file-cabinet
computer|máy tính|laptop
television|tivi|television`);
T('school',1,'Trường học',`pen|bút mực|pen
book|quyển sách|green-book
desk|bàn học|
board|cái bảng|
ruler|cây thước|straight-ruler
pencil|bút chì|pencil
crayon|bút sáp màu|crayon
eraser|cục tẩy|
school|trường học|school
teacher|giáo viên|teacher`);
T('classwords',1,'Trong lớp học',`page|trang giấy|page-facing-up
word|từ|
name|tên|name-badge
class|lớp học|
paper|giấy|scroll
story|câu chuyện|open-book
letter|chữ cái, lá thư|envelope
lesson|bài học|
picture|bức tranh|framed-picture
question|câu hỏi|thinking-face
alphabet|bảng chữ cái|`);
T('toys',1,'Đồ chơi',`toy|đồ chơi|yo-yo
ball|quả bóng|soccer-ball
doll|búp bê|nesting-dolls
kite|con diều|kite
game|trò chơi|video-game
robot|rô bốt|robot
teddy|gấu bông|teddy-bear
guitar|đàn ghi ta|guitar
balloon|bóng bay|balloon
piano|đàn piano|musical-keyboard
monster|quái vật|alien-monster`);
T('sport',1,'Thể thao',`tennis|quần vợt|tennis
hockey|khúc côn cầu|field-hockey
football|bóng đá|soccer-ball
baseball|bóng chày|baseball
badminton|cầu lông|badminton
basketball|bóng rổ|basketball
skateboard|ván trượt|skateboard
fishing|câu cá|fishing-pole`);
T('go',1,'Xe cộ',`car|xe hơi|automobile
bus|xe buýt|bus
bike|xe đạp|bicycle
boat|chiếc thuyền|sailboat
ship|tàu thủy|ship
truck|xe tải|delivery-truck
train|tàu hỏa|locomotive
plane|máy bay|airplane
motorbike|xe máy|motorcycle
helicopter|trực thăng|helicopter`);
T('places',1,'Đi chơi',`sun|mặt trời|sun
sea|biển|water-wave
sand|cát|
tree|cái cây|deciduous-tree
park|công viên|national-park
shop|cửa hàng|convenience-store
shell|vỏ sò|spiral-shell
beach|bãi biển|beach-with-umbrella
flower|bông hoa|tulip
street|con đường|motorway
playground|sân chơi|playground-slide`);
T('time',1,'Thời gian',`day|ngày|
year|năm|
night|đêm|night-with-stars
today|hôm nay|
morning|buổi sáng|sunrise
evening|buổi tối|cityscape-at-dusk
birthday|sinh nhật|birthday-cake
afternoon|buổi chiều|`);
T('act1',1,'Hành động 1',`run|chạy|person-running
sit|ngồi|
eat|ăn|face-savoring-food
jump|nhảy|
walk|đi bộ|person-walking
read|đọc|
write|viết|writing-hand
drink|uống|cup-with-straw
sleep|ngủ|sleeping-face
stand|đứng|person-standing`);
T('act2',1,'Hành động 2',`fly|bay|
sing|hát|microphone
draw|vẽ|
swim|bơi|person-swimming
ride|cưỡi, lái xe|person-biking
kick|đá|
play|chơi|
paint|tô, sơn|paintbrush
throw|ném|
catch|bắt lấy|`);
T('act3',1,'Hành động 3',`add|cộng, thêm vào|plus
look|nhìn|eyes
open|mở|
clap|vỗ tay|clapping-hands
wave|vẫy tay|waving-hand
talk|nói chuyện|speaking-head
close|đóng|
count|đếm|abacus
smile|mỉm cười|slightly-smiling-face
learn|học|
listen|lắng nghe|ear-with-hearing-aid
choose|chọn|`);
T('adj1',1,'Tả người và vật 1',`big|to|
old|già, cũ|
new|mới|
sad|buồn|crying-face
long|dài|
short|ngắn, thấp|
small|nhỏ|
happy|vui|grinning-face
angry|tức giận|angry-face
young|trẻ|`);
T('adj2',1,'Tả người và vật 2',`good|tốt|thumbs-up
nice|dễ thương, tốt|
ugly|xấu|
cool|ngầu|smiling-face-with-sunglasses
clean|sạch|sparkles
dirty|dơ|
funny|vui nhộn|face-with-tears-of-joy
silly|ngốc nghếch|zany-face
scary|đáng sợ|ghost
beautiful|đẹp|`);

/* ===== CHẶNG 2: MOVERS ===== */
T('wild',2,'Thú hoang dã',`lion|sư tử|lion
bat|con dơi|bat
panda|gấu trúc|panda
whale|cá voi|spouting-whale
shark|cá mập|shark
snail|ốc sên|snail
rabbit|con thỏ|rabbit
parrot|con vẹt|parrot
dolphin|cá heo|dolphin
penguin|chim cánh cụt|penguin
kangaroo|chuột túi|kangaroo`);
T('nature',2,'Nông thôn',`farm|nông trại|
leaf|chiếc lá|leaf-fluttering-in-wind
lake|cái hồ|
plant|cây trồng|potted-plant
grass|cỏ|
field|cánh đồng|sheaf-of-rice
river|con sông|
forest|khu rừng|evergreen-tree
island|hòn đảo|desert-island
village|ngôi làng|houses
mountain|ngọn núi|snow-capped-mountain`);
T('weather',2,'Thời tiết',`sky|bầu trời|
ice|băng, nước đá|ice
rain|mưa|cloud-with-rain
snow|tuyết|snowflake
wind|gió|wind-face
moon|mặt trăng|crescent-moon
star|ngôi sao|star
cloud|đám mây|cloud
sunny|nắng|sun-with-face
windy|có gió|
cloudy|nhiều mây|sun-behind-large-cloud
rainbow|cầu vồng|rainbow`);
T('food2',2,'Món ngon',`tea|trà|teacup-without-handle
soup|canh, súp|pot-of-food
pasta|mì Ý|spaghetti
salad|món rau trộn|green-salad
sauce|nước xốt|
cheese|phô mai|cheese-wedge
coffee|cà phê|hot-beverage
noodles|mì sợi|steaming-bowl
pancake|bánh kếp|pancakes
sandwich|bánh mì kẹp|sandwich
vegetable|rau|leafy-green`);
T('table2',2,'Trên bàn ăn',`cup|cái tách|
bowl|cái bát|bowl-with-spoon
glass|cái ly|
plate|cái đĩa|fork-and-knife-with-plate
bottle|cái chai|baby-bottle
picnic|buổi dã ngoại|basket
hungry|đói|
thirsty|khát|
party|bữa tiệc|party-popper
present|món quà|wrapped-gift`);
T('people2',2,'Gia đình và mọi người',`son|con trai|
aunt|cô, dì|
uncle|chú, cậu|
parent|ba hoặc mẹ|
daughter|con gái|
grandson|cháu trai|
grandparent|ông hoặc bà|
beard|râu quai nón|person-beard
blond|tóc vàng|
curly|tóc xoăn|woman-curly-hair
moustache|ria mép|disguised-face`);
T('jobs2',2,'Nghề nghiệp',`cook|đầu bếp, nấu ăn|cook
nurse|y tá|
clown|chú hề|clown-face
pirate|cướp biển|pirate-flag
doctor|bác sĩ|health-worker
driver|tài xế|
farmer|nông dân|farmer
dentist|nha sĩ|
pop star|ca sĩ nhạc pop|singer
film star|ngôi sao điện ảnh|`);
T('health2',2,'Sức khỏe',`ill|bị ốm|face-with-thermometer
back|cái lưng|
neck|cái cổ|
cold|lạnh, cảm lạnh|cold-face
cough|ho|
tooth|cái răng|tooth
stomach|cái bụng|
earache|đau tai|
shoulder|cái vai|
headache|đau đầu|face-with-head-bandage
toothache|đau răng|
temperature|nhiệt độ, sốt|thermometer`);
T('city2',2,'Trong thành phố',`map|bản đồ|world-map
road|con đường|motorway
market|cái chợ|
cinema|rạp phim|cinema
library|thư viện|books
station|nhà ga|station
hospital|bệnh viện|hospital
bus stop|trạm xe buýt|bus-stop
car park|bãi đậu xe|
building|tòa nhà|office-building
supermarket|siêu thị|shopping-cart`);
T('home2',2,'Nhà cửa và vệ sinh',`roof|mái nhà|
lift|thang máy|elevator
stairs|cầu thang|
towel|khăn tắm|
shower|vòi sen|shower
blanket|cái chăn|
balcony|ban công|
basement|tầng hầm|
toothbrush|bàn chải răng|toothbrush
toothpaste|kem đánh răng|`);
T('days',2,'Các ngày trong tuần',`monday|thứ hai|
tuesday|thứ ba|
wednesday|thứ tư|
thursday|thứ năm|
friday|thứ sáu|
saturday|thứ bảy|
sunday|chủ nhật|
week|tuần lễ|calendar
weekend|cuối tuần|`);
T('fun2',2,'Đi chơi và nghỉ lễ',`coat|áo măng tô|coat
scarf|khăn quàng|scarf
helmet|nón bảo hiểm|rescue-workers-helmet
sweater|áo len|
swimsuit|đồ bơi|one-piece-swimsuit
trip|chuyến đi|
ticket|tấm vé|ticket
circus|rạp xiếc|circus-tent
funfair|hội chợ vui chơi|ferris-wheel
holiday|kỳ nghỉ|
treasure|kho báu|gem-stone
tractor|máy cày|tractor`);
T('act4',2,'Hành động 1',`hop|nhảy lò cò|
buy|mua|shopping-bags
cry|khóc|loudly-crying-face
fix|sửa|wrench
wash|rửa|
skip|nhảy dây|
climb|leo trèo|person-climbing
dance|khiêu vũ|woman-dancing
skate|trượt băng|ice-skate
carry|mang, vác|
build|xây|building-construction`);
T('act5',2,'Hành động 2',`call|gọi|telephone-receiver
drop|làm rơi|
help|giúp đỡ|handshake
hide|trốn|see-no-evil-monkey
wait|chờ đợi|hourglass-not-done
send|gửi|incoming-envelope
bring|mang tới|
laugh|cười|rolling-on-the-floor-laughing
shout|la hét|
dream|mơ|thought-balloon
think|suy nghĩ|thinking-face
teach|dạy|
travel|du lịch|luggage`);
T('adj3',2,'Tả người và vật 1',`fat|mập|
wet|ướt|sweat-droplets
dry|khô|
hot|nóng|hot-face
tall|cao|
thin|ốm, mỏng|
slow|chậm|turtle
weak|yếu|
loud|ồn, to tiếng|loudspeaker
strong|khỏe|flexed-biceps
quick|nhanh|
quiet|yên lặng|shushing-face
tired|mệt|tired-face`);
T('adj4',2,'Tả người và vật 2',`easy|dễ|
safe|an toàn|
busy|bận rộn|
brave|dũng cảm|
round|tròn|
clever|thông minh|nerd-face
pretty|xinh xắn|
famous|nổi tiếng|glowing-star
afraid|sợ|fearful-face
naughty|nghịch ngợm|smiling-face-with-horns
careful|cẩn thận|
difficult|khó|
dangerous|nguy hiểm|`);

/* ===== CHẶNG 3: FLYERS ===== */
T('animals3',3,'Động vật và côn trùng',`nest|tổ chim|nest-with-eggs
wing|cái cánh|
swan|thiên nga|swan
eagle|đại bàng|eagle
camel|lạc đà|camel
beetle|bọ cánh cứng|beetle
insect|côn trùng|ant
octopus|bạch tuộc|octopus
tortoise|rùa cạn|turtle
dinosaur|khủng long|sauropod
butterfly|con bướm|butterfly`);
T('nature3',3,'Trái Đất và vũ trụ',`hill|ngọn đồi|
cave|hang động|
pond|cái ao|
wood|gỗ, khu rừng nhỏ|wood
stone|hòn đá|rock
ocean|đại dương|water-wave
earth|Trái Đất|globe-showing-asia-australia
space|vũ trụ|milky-way
desert|sa mạc|desert
stream|con suối|
planet|hành tinh|ringed-planet
rocket|tên lửa|rocket`);
T('season3',3,'Bốn mùa',`fog|sương mù|fog
storm|cơn bão|cloud-with-lightning-and-rain
warm|ấm áp|
spring|mùa xuân|cherry-blossom
summer|mùa hè|sun-with-face
autumn|mùa thu|fallen-leaf
winter|mùa đông|snowflake
snowman|người tuyết|snowman
umbrella|cái ô|umbrella
snowball|quả cầu tuyết|`);
T('months3',3,'Các tháng',`january|tháng 1|
february|tháng 2|
march|tháng 3|
april|tháng 4|
may|tháng 5|
june|tháng 6|
july|tháng 7|
august|tháng 8|
september|tháng 9|
october|tháng 10|
november|tháng 11|
december|tháng 12|`);
T('food3',3,'Nguyên liệu và món ăn',`jam|mứt|
salt|muối|salt
honey|mật ong|honey-pot
sugar|đường|
flour|bột mì|
pizza|bánh pizza|pizza
butter|bơ|butter
pepper|tiêu, ớt chuông|bell-pepper
cookie|bánh quy|cookie
cereal|ngũ cốc|
snack|bữa ăn nhẹ|popcorn
strawberry|dâu tây|strawberry`);
T('kitchen3',3,'Đồ dùng hằng ngày',`fork|cái nĩa|fork-and-knife
oven|lò nướng|
knife|con dao|
spoon|cái muỗng|spoon
shelf|cái kệ|
fridge|tủ lạnh|
key|chìa khóa|key
comb|cái lược|
soap|xà phòng|soap
torch|đèn pin|flashlight
brush|bàn chải|
scissors|cái kéo|scissors
chopsticks|đôi đũa|chopsticks`);
T('jobs3',3,'Nghề nghiệp',`actor|diễn viên|performing-arts
pilot|phi công|pilot
artist|họa sĩ|artist
singer|ca sĩ|singer
waiter|bồi bàn|
engineer|kỹ sư|factory-worker
mechanic|thợ máy|mechanic
astronaut|phi hành gia|astronaut
journalist|nhà báo|
firefighter|lính cứu hỏa|firefighter
photographer|nhiếp ảnh gia|camera-with-flash
police officer|cảnh sát|police-officer`);
T('places3',3,'Địa điểm',`bank|ngân hàng|bank
hotel|khách sạn|hotel
bridge|cây cầu|bridge-at-night
castle|lâu đài|castle
museum|bảo tàng|classical-building
airport|sân bay|airplane-departure
factory|nhà máy|factory
theatre|nhà hát|performing-arts
stadium|sân vận động|stadium
pyramid|kim tự tháp|
restaurant|nhà hàng|
skyscraper|nhà chọc trời|cityscape
university|trường đại học|`);
T('travel3',3,'Phương tiện và chuyến đi',`taxi|xe taxi|taxi
tent|cái lều|tent
wheel|bánh xe|wheel
gate|cái cổng|
traffic|giao thông|vertical-traffic-light
bicycle|xe đạp|bicycle
railway|đường sắt|railway-track
suitcase|va li|luggage
ambulance|xe cứu thương|ambulance
passenger|hành khách|
spaceship|tàu vũ trụ|flying-saucer
fire engine|xe cứu hỏa|fire-engine`);
T('wear3',3,'Trang phục và cơ thể',`toe|ngón chân|
knee|đầu gối|
ring|chiếc nhẫn|ring
belt|thắt lưng|
crown|vương miện|crown
glove|găng tay|gloves
elbow|khuỷu tay|
finger|ngón tay|index-pointing-up
pocket|cái túi|
uniform|đồng phục|
pyjamas|đồ ngủ|
necklace|dây chuyền|
sunglasses|kính mát|sunglasses`);
T('study3',3,'Môn học và học tập',`art|mỹ thuật|artist-palette
glue|keo dán|
maths|môn toán|abacus
prize|giải thưởng|trophy
student|học sinh|student
history|lịch sử|
science|khoa học|microscope
subject|môn học|
language|ngôn ngữ|
geography|địa lý|world-map
timetable|thời khóa biểu|spiral-calendar
dictionary|từ điển|blue-book`);
T('hobby3',3,'Nhạc, thể thao và trò chơi',`ski|trượt tuyết|skis
drum|cái trống|drum
golf|chơi gôn|flag-in-hole
flag|lá cờ|triangular-flag
team|đội|
race|cuộc đua|chequered-flag
chess|cờ vua|chess-pawn
violin|đàn vi ô lông|violin
puzzle|câu đố, xếp hình|puzzle-piece
winner|người chiến thắng|1st-place-medal
festival|lễ hội|fireworks
volleyball|bóng chuyền|volleyball
snowboard|ván trượt tuyết|snowboarder`);
T('stuff3',3,'Chất liệu và thời gian',`gold|vàng|coin
wool|len|yarn
metal|kim loại|
silver|bạc|2nd-place-medal
plastic|nhựa|
hour|giờ|hourglass-done
month|tháng|
minute|phút|stopwatch
century|thế kỷ|
tonight|tối nay|
tomorrow|ngày mai|
midnight|nửa đêm|
calendar|quyển lịch|calendar`);
T('act6',3,'Hành động 1',`cut|cắt|
win|chiến thắng|trophy
pull|kéo|
push|đẩy|
sell|bán|
burn|đốt, cháy|fire
smell|ngửi|nose
touch|chạm vào|
speak|nói|speaking-head
taste|nếm|tongue
finish|hoàn thành|chequered-flag
follow|đi theo|footprints
whisper|thì thầm|
whistle|huýt sáo|`);
T('act7',3,'Hành động 2',`join|tham gia|
save|cứu, tiết kiệm|
guess|đoán|
forget|quên|
repair|sửa chữa|hammer
repeat|lặp lại|
decide|quyết định|
invent|phát minh|light-bulb
borrow|mượn|
explore|khám phá|compass
explain|giải thích|
collect|sưu tầm|
improve|tiến bộ|
believe|tin tưởng|
remember|ghi nhớ|brain`);
T('adj5',3,'Tả người và vật 1',`fast|nhanh|high-voltage
dark|tối|
deep|sâu|
full|đầy|
rich|giàu|money-with-wings
soft|mềm|
lazy|lười biếng|sloth
heavy|nặng|
cheap|rẻ|
light|nhẹ, sáng|
empty|trống rỗng|
lucky|may mắn|four-leaf-clover
noisy|ồn ào|megaphone
lovely|đáng yêu|`);
T('adj6',3,'Tả người và vật 2',`tidy|gọn gàng|
furry|nhiều lông|
strange|kỳ lạ|
special|đặc biệt|
striped|có sọc|
popular|được yêu thích|
unhappy|không vui|slightly-frowning-face
friendly|thân thiện|smiling-face-with-smiling-eyes
enormous|khổng lồ|
delicious|ngon|face-savoring-food
excellent|xuất sắc|hundred-points
expensive|đắt tiền|money-bag
important|quan trọng|
wonderful|tuyệt vời|star-struck
interesting|thú vị|`);
if (typeof module !== 'undefined') module.exports = { TOPICS, LEVELS };
