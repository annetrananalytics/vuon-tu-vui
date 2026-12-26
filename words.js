/* TỪ VỰNG THEO CẤP ĐỘ
   Mỗi dòng: từ tiếng Anh | nghĩa tiếng Việt | tên hình (bỏ trống cũng được)
   Muốn thêm chủ đề: chép nguyên một khối { ... }, đổi id, level, name và các từ. */
const TOPICS = [
{ id: 'animals', level: 1, name: 'Con vật', words: `
cat | con mèo
dog | con chó
pig | con heo
cow | con bò
duck | con vịt
fish | con cá
bird | con chim
frog | con ếch` },
{ id: 'colors', level: 1, name: 'Màu sắc', words: `
red | màu đỏ
blue | màu xanh dương
pink | màu hồng
green | màu xanh lá
black | màu đen
white | màu trắng
yellow | màu vàng
orange | màu cam` },
{ id: 'numbers', level: 1, name: 'Số đếm', words: `
one | số 1
two | số 2
three | số 3
four | số 4
five | số 5
six | số 6
seven | số 7
eight | số 8
nine | số 9
ten | số 10` },

{ id: 'food', level: 2, name: 'Đồ ăn', words: `
apple | quả táo | red-apple
banana | quả chuối | banana
bread | bánh mì | bread
milk | sữa | glass-of-milk
rice | cơm | cooked-rice
cake | bánh kem | birthday-cake
cheese | phô mai | cheese-wedge
candy | kẹo | candy` },
{ id: 'school', level: 2, name: 'Trường học', words: `
school | trường học | school
book | quyển sách | green-book
pencil | bút chì | pencil
ruler | cây thước | straight-ruler
chair | cái ghế | chair
crayon | bút sáp màu | crayon
backpack | ba lô | backpack
teacher | giáo viên | teacher` },
{ id: 'body', level: 2, name: 'Cơ thể', words: `
eye | mắt | eye
ear | tai | ear
nose | mũi | nose
mouth | miệng | mouth
hand | bàn tay | raised-hand
foot | bàn chân | foot
leg | chân | leg
tooth | cái răng | tooth` },
{ id: 'clothes', level: 2, name: 'Quần áo', words: `
dress | đầm | dress
shirt | áo sơ mi | t-shirt
shorts | quần soóc | shorts
socks | đôi tất | socks
shoes | đôi giày | running-shoe
gloves | găng tay | gloves
scarf | khăn quàng | scarf
glasses | mắt kính | glasses` },

{ id: 'wild', level: 3, name: 'Thú hoang dã', words: `
monkey | con khỉ | monkey
tiger | con hổ | tiger
rabbit | con thỏ | rabbit
giraffe | hươu cao cổ | giraffe
penguin | chim cánh cụt | penguin
dolphin | cá heo | dolphin
elephant | con voi | elephant
crocodile | con cá sấu | crocodile` },
{ id: 'travel', level: 3, name: 'Đi lại', words: `
train | tàu hỏa | locomotive
truck | xe tải | delivery-truck
rocket | tên lửa | rocket
airplane | máy bay | airplane
bicycle | xe đạp | bicycle
sailboat | thuyền buồm | sailboat
motorcycle | xe máy | motorcycle
helicopter | trực thăng | helicopter` },
{ id: 'nature', level: 3, name: 'Thiên nhiên', words: `
star | ngôi sao | star
cloud | đám mây | cloud
flower | bông hoa | sunflower
rainbow | cầu vồng | rainbow
volcano | núi lửa | volcano
mountain | ngọn núi | snow-capped-mountain
butterfly | con bướm | butterfly
snowman | người tuyết | snowman` }
];
