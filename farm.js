/* TRANG TRẠI: mỗi dòng là một món, mở ra khi bé tự viết được đủ số từ ở cột đầu.
   [số từ, từ tiếng Anh, kiểu, vị trí ngang %, chân ở độ cao %, cỡ, hình hoặc quãng đi]
   Kiểu: dung = đứng yên, di = đi lại, bay = bay lượn, xe = chạy, ruong = luống cây, boi = bơi trong ao */
const FARM = [
 [0,'house','dung',25,50,27,'NHA'],
 [1,'chicken','di',30,88,10,'rooster'],
 [2,'tree','dung',10,56,24,'deciduous-tree'],
 [3,'bee','bay',22,40,6,'honeybee'],
 [5,'cow','di',44,82,17,'cow'],
 [7,'butterfly','bay',52,58,7,'butterfly'],
 [9,'tractor','xe',4,70,18,'tractor'],
 [12,'pig','di',14,94,13,'pig'],
 [15,'carrot','ruong',60,60,8,'carrot'],
 [18,'duck','boi',79,63,8,'duck'],
 [22,'flower','dung',38,55,8,'tulip'],
 [26,'sheep','di',62,92,14,'ewe'],
 [30,'barn','dung',47,49,29,'KHO'],
 [35,'dog','di',36,78,11,'dog'],
 [40,'goat','di',78,86,14,'goat'],
 [46,'corn','ruong',72,58,11,'ear-of-corn'],
 [52,'horse','di',24,82,19,'horse'],
 [58,'windmill','dung',67,47,33,'COI'],
 [65,'cat','di',8,82,10,'cat'],
 [72,'rabbit','di',52,96,10,'rabbit'],
 [80,'apple','dung',93,54,24,'TAO'],
 [88,'fish','boi',81,69,6,'fish'],
 [97,'sunflower','ruong',37,64,13,'sunflower'],
 [106,'turkey','di',80,97,11,'turkey'],
 [116,'strawberry','ruong',57,66,6,'strawberry'],
 [127,'donkey','di',68,80,17,'donkey'],
 [138,'truck','xe',60,74,17,'delivery-truck'],
 [150,'frog','dung',75,70,7,'frog'],
 [165,'bird','bay',74,16,7,'bird'],
 [180,'swan','boi',87,66,10,'swan'],
 [200,'snail','di',30,97,6,'snail'],
 [220,'pumpkin','ruong',12,63,9,'jack-o-lantern'],
 [245,'mouse','di',45,90,6,'mouse'],
 [270,'tortoise','di',74,97,8,'turtle'],
 [300,'parrot','bay',42,22,8,'parrot'],
 [330,'grape','ruong',21,60,8,'grapes'],
 [370,'castle','dung',80,43,22,'castle'],
 [410,'rocket','dung',3,48,20,'rocket'],
 [460,'camel','di',4,90,17,'camel'],
 [520,'elephant','di',90,93,23,'elephant'],
 [580,'dinosaur','di',88,52,26,'sauropod'],
 [640,'rainbow','dung',47,46,60,'CAUVONG']];
/* Từ chỉ có ở trang trại, không nằm trong bài học */
const FARMWORDS = { barn:'nhà kho', windmill:'cối xay gió', corn:'cây bắp', sunflower:'hoa hướng dương', turkey:'gà tây', pumpkin:'bí ngô' };
/* Hình tự vẽ */
const FARMART = {
 NHA:'<svg viewBox="0 0 120 120"><path d="M20 58h80v54H20z" fill="#fff3d6"/><path d="M20 58h80v10H20z" fill="#000" opacity=".08"/><path d="M8 62 60 16l52 46-8 7-44-39-44 39z" fill="#d92f1f"/><path d="M82 22h12v24L82 35z" fill="#a8412f"/><path d="M50 78h22v34H50z" fill="#8c5543"/><circle cx="67" cy="96" r="2.500" fill="#ffc928"/><path d="M28 76h15v15H28zM79 76h15v15H79z" fill="#8fd3ff"/><path d="M35.500 76v15M28 83.500h15M86.500 76v15M79 83.500h15" stroke="#fff" stroke-width="2.500"/><path d="M27 92h17v5H27zM78 92h17v5H78z" fill="#8c5543"/><circle cx="31" cy="91" r="3" fill="#ff6f91"/><circle cx="37" cy="90" r="3" fill="#ffc928"/><circle cx="83" cy="90" r="3" fill="#ffc928"/><circle cx="90" cy="91" r="3" fill="#ff6f91"/><circle cx="60" cy="50" r="7" fill="#8fd3ff"/></svg>',
 KHO:'<svg viewBox="0 0 130 120"><path d="M14 52 32 24 65 10l33 14 18 28v60H14z" fill="#c8372b"/><path d="M6 56 28 21 65 5l37 16 22 35-8 4-20-32-31-13-31 13-20 32z" fill="#7d2018"/><path d="M42 66h46v46H42z" fill="#fff3d6"/><path d="M46 70h17v38H46zM67 70h17v38H67z" fill="#c8372b"/><path d="M46 70l17 38M63 70 46 108M67 70l17 38M84 70 67 108" stroke="#fff3d6" stroke-width="3"/><path d="M53 34h24v18H53z" fill="#fff3d6"/><path d="M56 37h18v12H56z" fill="#5b2c00"/><path d="M56 49q9-9 18 0z" fill="#f0c04a"/></svg>',
 COI:'<svg viewBox="0 0 120 150"><path d="M42 58h36l10 88H32z" fill="#f6ead2"/><path d="M72 58h6l10 88H74z" fill="#000" opacity=".08"/><path d="M38 60q22-34 44 0z" fill="#1b5fd9"/><path d="M52 118h16v28H52z" fill="#8c5543"/><path d="M54 80h12v13H54z" fill="#8fd3ff"/><g class="quat"><g fill="#fff" stroke="#8c5543" stroke-width="2.500"><path d="M58 50V4h15v34z"/><path d="M62 48h46v15H74z"/><path d="M62 52v46H47V64z"/><path d="M58 54H12V39h34z"/></g></g><circle cx="60" cy="51" r="6" fill="#8c5543"/></svg>',
 TAO:'<svg viewBox="0 0 110 120"><path d="M48 70h14l5 46H43z" fill="#8c5543"/><circle cx="55" cy="38" r="32" fill="#2e9e4f"/><circle cx="29" cy="56" r="23" fill="#2e9e4f"/><circle cx="81" cy="56" r="23" fill="#2e9e4f"/><circle cx="47" cy="30" r="18" fill="#4fbf6c"/><g fill="#d92f1f"><circle cx="38" cy="48" r="6"/><circle cx="68" cy="36" r="6"/><circle cx="78" cy="60" r="6"/><circle cx="54" cy="64" r="6"/><circle cx="24" cy="62" r="6"/><circle cx="50" cy="24" r="6"/></g></svg>',
 CAUVONG:'<svg viewBox="0 0 240 125"><g fill="none" stroke-width="9"><path d="M12 122a108 108 0 0 1 216 0" stroke="#f0483a"/><path d="M21 122a99 99 0 0 1 198 0" stroke="#ff9a3d"/><path d="M30 122a90 90 0 0 1 180 0" stroke="#ffd52e"/><path d="M39 122a81 81 0 0 1 162 0" stroke="#3fbf5f"/><path d="M48 122a72 72 0 0 1 144 0" stroke="#3b8cff"/><path d="M57 122a63 63 0 0 1 126 0" stroke="#9a5be0"/></g></svg>'
};
