import { ServiceOffer, BuffetItem, SeatingTable, GalleryItem } from "./types";

// Real natural photos provided by the client (Google Drive links)
export const IMAGES = {
 interior: "https://lh3.googleusercontent.com/d/1pyReoBiD3sKJSmx6A-aEpt6KACLWEmqA",
 kousha: "https://lh3.googleusercontent.com/d/1uEbHbF-I9pu2QJkCNvHI_y-3rB-ERh5H",
 buffet: "https://lh3.googleusercontent.com/d/1sCJeaNNxxRb1NW65fKmCjequj_O1Rl47",
 exterior: "https://lh3.googleusercontent.com/d/1VLCkbDSStW0ZkR76oa0Tcpkb5HI3NmpL"
};

export const CONTACT_INFO = {
  phone: "0546565410",
  phoneFormatted: "054-656-5410",
  whatsapp: "https://wa.me/966546565410",
  cityAr: "جدة",
  cityEn: "Jeddah",
  districtAr: "حي أبحر الشمالية",
  districtEn: "Abhur Al-Shamaliyah",
  streetAr: "طريق الملك سعود",
  streetEn: "King Saud Road",
  landmarkAr: "خلف محطة بترومين",
  landmarkEn: "Behind Petromin Station",
  locationAr: "جدة، حي أبحر الشمالية، طريق الملك سعود، خلف محطة بترومين",
  locationEn: "Jeddah, Abhur Al-Shamaliyah, King Saud Road, Behind Petromin Station",
  googleMapsUrl: "https://maps.google.com/?q=21.7589,39.1174",
  wazeUrl: "https://waze.com/ul?q=21.7589,39.1174",
  coordinateLink: "https://maps.google.com/?q=21.7589,39.1174",
  capacityTextAr: "مثالية للمناسبات وحفلات التخرج والأعراس وتتسع حتى 100 شخص",
  capacityTextEn: "Perfect for celebrations, graduation parties and weddings for up to 100 guests"
};

export const OFFERS: ServiceOffer[] = [
 {
 id: 1,
 name: "Offer 1: Basic Service Package",
 nameAr: "العرض الأول: باقة الخدمات الأساسية",
 tagline: "كل ما تحتاجه لتنظيم حفلتك بجودة عالية وسعر اقتصادي",
 priceMidWeek: 2800,
 priceWeekend: 3500,
 features: [
 "Main Kousha Stage decoration design included",
 "Special Graduates / Bride Suite with mirrors",
 "Hall Supervisor to coordinate the whole event",
 "Professional Service Staff (Female servers)",
 "Abaya Reception Worker for female guests",
 "Women's Hall Security Guard for complete privacy",
 "Traditional Hospitality: Red Tea & Arabic Coffee",
 "Fragrant Incense (Mabakhir) & charcoal throughout",
 "Procession Spotlight (Kashaf Al-Zaffah)",
 "Fog / Steam machine for atmospheric effects",
 "Lasers & Disco Light dancefloor setup",
 "High-end DJ operating throughout the party",
 "Restroom soap and high-quality table tissues",
 "Elegant fixed artificial flowers on all tables"
 ],
 featuresAr: [
 "كوشة القاعة الرئيسية الفاخرة الموجودة",
 "جناح خاص وخلفية تصوير مجهزة ومكيفة",
 "مشرفة القاعة للتنسيق والإشراف الكامل",
 "عاملات المباشرة والضيافة والخدمة الاحترافية",
 "عاملة مخصصة لاستلام العبايات والجاكيتات",
 "حارس أمن مخصص لباب قاعة النساء للخصوصية",
 "ضيافة مفتوحة: شاي أحمر ساخن وقهوة عربية أصيلة",
 "تبخير القاعة بالمباخر الفاخرة والفحم طوال الحفل",
 "كشاف الزفة الاحترافي لتسليط الضوء على الممر",
 "جهاز البخار والضباب لإضفاء أجواء ساحرة",
 "إضاءة الليزر والديسكولايت التفاعلية",
 "تشغيل وإدارة الدي جي (DJ) طوال فترة الحفلة",
 "صابون ومناديل معطرة للمغاسل وطاولات الضيوف",
 "فازات ورد وتنسيقات ثابتة وأنيقة على جميع الطاولات"
 ],
 hasSweetsAndSavory: false,
 hasJuices: false
 },
 {
 id: 2,
 name: "Offer 2: Premium Hospitality Package",
 nameAr: "العرض الثاني: باقة الضيافة الفاخرة",
 tagline: "باقة الخدمات الأساسية مضافاً إليها أرقى أنواع الضيافة والمقبلات",
 priceMidWeek: 3300,
 priceWeekend: 4000,
 features: [
 "All services included in the Basic Offer 1",
 "Luxury assorted Sweets and Savory snacks (Hala & Mawalih) for all tables",
 "Assorted fresh natural juices served chilled",
 "Complimentary cold mineral water bottles"
 ],
 featuresAr: [
 "جميع خدمات ومميزات العرض الأول بالكامل",
 "تقديم حلا وموالح مشكلة ومنسقة بعناية على جميع الطاولات",
 "عصيرات طبيعية طازجة مشكلة ومنعشة تُقدم باردة للضيوف",
 "توفير زجاجات المياه المعدنية الباردة باستمرار طوال الحفل"
 ],
 hasSweetsAndSavory: true,
 hasJuices: true
 },
 {
 id: 3,
 name: "Offer 3: Diamond Buffet (5 Meters)",
 nameAr: "العرض الثالث: باقة البوفيه الماسي (5 متر)",
 tagline: "الخدمات الكاملة مع بوفيه مفتوح بطول 5 أمتار من القائمة الماسية وتورتة دورين",
 priceMidWeek: 4800,
 priceWeekend: 5500,
 features: [
 "All services from Offer 1 & Offer 2",
 "5-Meter Open Buffet filled with luxury Diamond Menu items",
 "Beautiful 2-Tier Bride / Celebration Cake",
 "Elegant table settings with plates and silverware"
 ],
 featuresAr: [
 "جميع خدمات ومميزات العرض الأول والثاني بالكامل",
 "بوفيه مفتوح فاخر ومترع بطول 5 أمتار من الأطباق الماسية",
 "تورتة مناسبة أو تورتة عروسة مكونة من دورين بتصميم راقٍ",
 "أدوات طعام فضية وأطباق بوفيه أنيقة موزعة باحترافية"
 ],
 buffetLength: 5,
 cakeTiers: 2,
 hasSweetsAndSavory: true,
 hasJuices: true
 },
 {
 id: 4,
 name: "Offer 4: Diamond Buffet (7 Meters)",
 nameAr: "العرض الرابع: باقة البوفيه الماسي (7 متر)",
 tagline: "الباقة المثالية للمناسبات الكبيرة بوفيه 7 أمتار من القائمة الماسية وتورتة 3 أدوار",
 priceMidWeek: 5300,
 priceWeekend: 6000,
 features: [
 "All services from Offer 1 & Offer 2",
 "7-Meter Open Buffet filled with luxury Diamond Menu items",
 "Beautiful 3-Tier Bride / Celebration Cake",
 "Expanded variety of grills and main dishes"
 ],
 featuresAr: [
 "جميع خدمات ومميزات العرض الأول والثاني بالكامل",
 "بوفيه مفتوح ممتد بطول 7 أمتار غني بالمأكولات الماسية الفاخرة",
 "تورتة مناسبة أو تورتة عروسة مكونة من 3 أدوار مزينة بالورد",
 "تشكيلة أوسع ومضاعفة من المشويات الساخنة والأطباق الرئيسية"
 ],
 buffetLength: 7,
 cakeTiers: 3,
 hasSweetsAndSavory: true,
 hasJuices: true
 },
 {
 id: 5,
 name: "Offer 5: Ultimate Diamond Banquet (10 Meters)",
 nameAr: "العرض الخامس: وليمة الياقوت الملكية (10 متر)",
 tagline: "أقصى درجات الفخامة والمساحة بوفيه بطول 10 أمتار مع تورتة 3 أدوار فاخرة",
 priceMidWeek: 6300,
 priceWeekend: 7000,
 features: [
 "All services from Offer 1 & Offer 2",
 "Massive 10-Meter Open Buffet representing Al-Yaqout's best culinary selections",
 "Grand 3-Tier customized Bride / Celebration Cake",
 "Elite layout and royal service setup"
 ],
 featuresAr: [
 "جميع خدمات ومميزات العرض الأول والثاني بالكامل",
 "بوفيه مفتوح ملكي ضخم بطول 10 أمتار يحتوي على تشكيلة الطعام كاملة",
 "تورتة مناسبة كبرى فاخرة مكونة من 3 أدوار بتزيين وتصميم مخصص",
 "تنسيق ملكي خاص لبوفيه الطعام وخدمة كبار الشخصيات"
 ],
 buffetLength: 10,
 cakeTiers: 3,
 hasSweetsAndSavory: true,
 hasJuices: true
 }
];

export const BUFFET_ITEMS: BuffetItem[] = [
 // Grills
 { id: "g1", name: "Kebab Meat", nameAr: "كباب لحم بلدي فاخر", category: "grills", descriptionAr: "مشوي على الفحم بتتبيلة الياقوت الخاصة", image: "https://lh3.googleusercontent.com/d/1zHwi4_YyA90w3Ag72FQE-wzHUPNV-gmm" },
 { id: "g2", name: "Kebab Chicken", nameAr: "كباب دجاج متبل", category: "grills", descriptionAr: "أسياخ دجاج مشوية بنكهة الزعفران والليمون", image: "https://lh3.googleusercontent.com/d/1zHwi4_YyA90w3Ag72FQE-wzHUPNV-gmm" },
 { id: "g3", name: "Shish Taouk", nameAr: "شيش طاووق لبناني", category: "grills", descriptionAr: "مكعبات صدر الدجاج المشوية مع الثوم والبهارات", image: "https://lh3.googleusercontent.com/d/1sCJeaNNxxRb1NW65fKmCjequj_O1Rl47" },
 { id: "g4", name: "Meat Awsaal", nameAr: "أوصال لحم مشوية", category: "grills", descriptionAr: "قطع لحم مشوية على الفحم مع الفلفل والبصل", image: "https://lh3.googleusercontent.com/d/1zHwi4_YyA90w3Ag72FQE-wzHUPNV-gmm" },
 { id: "g5", name: "Crispy French Fries", nameAr: "بطاطس مقلية مقرمشة", category: "grills", descriptionAr: "أصابع بطاطس مقرمشة مرافقة للمشويات", image: "https://lh3.googleusercontent.com/d/1zHwi4_YyA90w3Ag72FQE-wzHUPNV-gmm" },

 // Mains
 { id: "m1", name: "Beef Lasagna", nameAr: "لازانيا باللحم والبشاميل", category: "mains", descriptionAr: "طبقات من الباستا الإيطالية، اللحم المفروم، والجبن الذائب", image: "https://lh3.googleusercontent.com/d/1sCJeaNNxxRb1NW65fKmCjequj_O1Rl47" },
 { id: "m2", name: "Rice with Nuts & Vegetables", nameAr: "أرز شرقي بالمكسرات والخضار", category: "mains", descriptionAr: "أرز بسمتي فاخر مزين باللوز المقشر والزبيب", image: "https://lh3.googleusercontent.com/d/1zHwi4_YyA90w3Ag72FQE-wzHUPNV-gmm" },
 { id: "m3", name: "Macaroni Bechamel", nameAr: "معكرونة بالبشاميل على الطريقة المنزلية", category: "mains", descriptionAr: "باستا مخبوزة بالصلصة البيضاء الغنية واللحم", image: "https://lh3.googleusercontent.com/d/1sCJeaNNxxRb1NW65fKmCjequj_O1Rl47" },
 { id: "m4", name: "Mixed Vegetables in Oven", nameAr: "صينية خضار مشكلة بالفرن", category: "mains", descriptionAr: "تشكيلة خضار طازجة مطهوة بالمرق والبهارات العربية", image: "https://lh3.googleusercontent.com/d/1zHwi4_YyA90w3Ag72FQE-wzHUPNV-gmm" },
 { id: "m5", name: "Golden Crispy Sambosa & Kibbeh", nameAr: "سمبوسة وكبة مقرمشة", category: "mains", descriptionAr: "سمبوسة جبن ولحم مع كبة شامية مقلية", image: "https://lh3.googleusercontent.com/d/1zHwi4_YyA90w3Ag72FQE-wzHUPNV-gmm" },

 // Appetizers
 { id: "a1", name: "Tabbouleh", nameAr: "تبولة شامية بالرمان", category: "appetizers", descriptionAr: "بقدونس طازج مفروم مع البرغل، الطماطم وزيت الزيتون", image: "https://lh3.googleusercontent.com/d/1sCJeaNNxxRb1NW65fKmCjequj_O1Rl47" },
 { id: "a2", name: "Fattoush", nameAr: "فتوش بالخبز المقرمش", category: "appetizers", descriptionAr: "خضار طازجة مع دبس الرمان والسماق والخبز المقلي", image: "https://lh3.googleusercontent.com/d/1sCJeaNNxxRb1NW65fKmCjequj_O1Rl47" },
 { id: "a3", name: "Hummus", nameAr: "حمص بيروتي ناعم", category: "appetizers", descriptionAr: "حمص مطحون بالطحينة وعصير الليمون والزيت", image: "https://lh3.googleusercontent.com/d/1sCJeaNNxxRb1NW65fKmCjequj_O1Rl47" },
 { id: "a4", name: "Mutabbal", nameAr: "متبل باذنجان مشوي", category: "appetizers", descriptionAr: "باذنجان مشوي ومهروس مع الطحينة والثوم", image: "https://lh3.googleusercontent.com/d/1sCJeaNNxxRb1NW65fKmCjequj_O1Rl47" },
 { id: "a5", name: "Stuffed Grape Leaves", nameAr: "ورق عنب فاخر بدبس الرمان", category: "appetizers", descriptionAr: "محشو بالأرز المتبل والليمون وزيت الزيتون", image: "https://lh3.googleusercontent.com/d/1sCJeaNNxxRb1NW65fKmCjequj_O1Rl47" },
 { id: "a6", name: "Arugula Salad with Pomegranate", nameAr: "سلطة جرجير منعشة بالرمان", category: "appetizers", descriptionAr: "جرجير طازج مع قطع الرمان والجبن والصوص الحامض", image: "https://lh3.googleusercontent.com/d/1sCJeaNNxxRb1NW65fKmCjequj_O1Rl47" },

 // Desserts
 { id: "d1", name: "Luxury French Gateaux", nameAr: "تشكيلة جاتوه فرنسي سواريه", category: "desserts", descriptionAr: "قطع جاتوه مصغرة بنكهات الشوكولاتة، الكراميل، والفراولة", image: "https://lh3.googleusercontent.com/d/1tFux1WBcE9m4mawxL8gKjU-aQZzuLptJ" },
 { id: "d2", name: "Oriental Baklava & Basbousa", nameAr: "حلويات شرقية (بقلاوة وبسبوسة)", category: "desserts", descriptionAr: "بقلاوة مقرمشة بالفستق وبسبوسة سمن بلدي محشوة", image: "https://lh3.googleusercontent.com/d/1tFux1WBcE9m4mawxL8gKjU-aQZzuLptJ" },
 { id: "d3", name: "Chocolate Fountain", nameAr: "نافورة الشوكولاتة السائلة", category: "desserts", descriptionAr: "شوكولاتة بلجيكية ذائبة تقدم مع أعواد الفواكه والمارشميلو", image: "https://lh3.googleusercontent.com/d/1tFux1WBcE9m4mawxL8gKjU-aQZzuLptJ" },
 { id: "d4", name: "Fresh Fruit Pyramid", nameAr: "هرم الفواكه الموسمية المشكلة", category: "desserts", descriptionAr: "تنسيق فني رائع للفواكه الطازجة: عنب، أناناس، فراولة، تفاح", image: "https://lh3.googleusercontent.com/d/1tFux1WBcE9m4mawxL8gKjU-aQZzuLptJ" },

 // Beverages
 { id: "b1", name: "Assorted Soft Drinks", nameAr: "مشروبات غازية مشكلة (كينزا وغيرها)", category: "beverages", image: "https://lh3.googleusercontent.com/d/1tFux1WBcE9m4mawxL8gKjU-aQZzuLptJ" },
 { id: "b2", name: "Fresh Mixed Juices", nameAr: "عصائر طبيعية طازجة ومبردة", category: "beverages", image: "https://lh3.googleusercontent.com/d/1tFux1WBcE9m4mawxL8gKjU-aQZzuLptJ" },
 { id: "b3", name: "Chilled Mineral Water", nameAr: "مياه معدنية نقية ومبردة", category: "beverages", image: "https://lh3.googleusercontent.com/d/1tFux1WBcE9m4mawxL8gKjU-aQZzuLptJ" }
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 1,
    title: "قاعة الياقوت الداخلية والتنسيق الفاخر للطاولات والكراسي",
    titleEn: "Grand Al-Yaqout Hall Interior Seating & Golden Tables Setup",
    image: "https://lh3.googleusercontent.com/d/1pyReoBiD3sKJSmx6A-aEpt6KACLWEmqA",
    driveId: "1pyReoBiD3sKJSmx6A-aEpt6KACLWEmqA",
    link: "https://drive.google.com/file/d/1pyReoBiD3sKJSmx6A-aEpt6KACLWEmqA/view?usp=drive_link",
    category: "interior"
  },
  {
    id: 2,
    title: "أركان الديكور الفاخرة ولمسات النباتات الخضراء المضاءة",
    titleEn: "Elegant Corner Decor & Spotlight Green Plant Details",
    image: "https://lh3.googleusercontent.com/d/1uEbHbF-I9pu2QJkCNvHI_y-3rB-ERh5H",
    driveId: "1uEbHbF-I9pu2QJkCNvHI_y-3rB-ERh5H",
    link: "https://drive.google.com/file/d/1uEbHbF-I9pu2QJkCNvHI_y-3rB-ERh5H/view?usp=drive_link",
    category: "decor"
  },
  {
    id: 3,
    title: "بوفيه الياقوت الماسي المفتوح المتكامل",
    titleEn: "Complete Diamond Majestic Open Buffet",
    image: "https://lh3.googleusercontent.com/d/1sCJeaNNxxRb1NW65fKmCjequj_O1Rl47",
    driveId: "1sCJeaNNxxRb1NW65fKmCjequj_O1Rl47",
    link: "https://drive.google.com/file/d/1sCJeaNNxxRb1NW65fKmCjequj_O1Rl47/view?usp=drive_link",
    category: "catering"
  },
  {
    id: 4,
    title: "إضاءات ليلية مبهرة لواجهة الاستراحة والفيلا",
    titleEn: "Scenic Night External Lighting & Facade glow",
    image: "https://lh3.googleusercontent.com/d/1VLCkbDSStW0ZkR76oa0Tcpkb5HI3NmpL",
    driveId: "1VLCkbDSStW0ZkR76oa0Tcpkb5HI3NmpL",
    link: "https://drive.google.com/file/d/1VLCkbDSStW0ZkR76oa0Tcpkb5HI3NmpL/view?usp=drive_link",
    category: "exterior"
  },
  {
    id: 5,
    title: "المجلس الداخلي الأنيق المجهز لاستقبال كبار الشخصيات والضيوف",
    titleEn: "Chic Indoor Majlis & Salon Suite for VIP Guests",
    image: "https://lh3.googleusercontent.com/d/17ynaNXmwy5DrnPo1uwsvO9wMoEDe1pNW",
    driveId: "17ynaNXmwy5DrnPo1uwsvO9wMoEDe1pNW",
    link: "https://drive.google.com/file/d/17ynaNXmwy5DrnPo1uwsvO9wMoEDe1pNW/view?usp=drive_link",
    category: "interior"
  },
  {
    id: 6,
    title: "الضيافة الملكية بالقهوة والحلويات والموالح",
    titleEn: "Royal Hospitality Coffee, Sweets & Savories",
    image: "https://lh3.googleusercontent.com/d/1tFux1WBcE9m4mawxL8gKjU-aQZzuLptJ",
    driveId: "1tFux1WBcE9m4mawxL8gKjU-aQZzuLptJ",
    link: "https://drive.google.com/file/d/1tFux1WBcE9m4mawxL8gKjU-aQZzuLptJ/view?usp=drive_link",
    category: "catering"
  },
  {
    id: 7,
    title: "مدخل استقبال الضيوف الفاخر وممر المرايا الأنيق",
    titleEn: "Welcome Reception Lobby & Mirror Displays",
    image: "https://lh3.googleusercontent.com/d/11QsUL4wkn-NRTA_ygmX8xc_meHStWPHC",
    driveId: "11QsUL4wkn-NRTA_ygmX8xc_meHStWPHC",
    link: "https://drive.google.com/file/d/11QsUL4wkn-NRTA_ygmX8xc_meHStWPHC/view?usp=drive_link",
    category: "interior"
  },
  {
    id: 8,
    title: "سخانات البوفيه المفتوح والمأكولات الساخنة الشهية",
    titleEn: "Delectable Buffet Hot Mains & Fried Appetizers",
    image: "https://lh3.googleusercontent.com/d/1zHwi4_YyA90w3Ag72FQE-wzHUPNV-gmm",
    driveId: "1zHwi4_YyA90w3Ag72FQE-wzHUPNV-gmm",
    link: "https://drive.google.com/file/d/1zHwi4_YyA90w3Ag72FQE-wzHUPNV-gmm/view?usp=drive_link",
    category: "catering"
  },
  {
    id: 9,
    title: "مساحات المسطحات الخضراء وجلسات الهواء الطلق",
    titleEn: "Lush Landscaped Green Lawns & Seating areas",
    image: "https://lh3.googleusercontent.com/d/1u698sHYxPuQE6bAdFeCGkCaloh0-IMFn",
    driveId: "1u698sHYxPuQE6bAdFeCGkCaloh0-IMFn",
    link: "https://drive.google.com/file/d/1u698sHYxPuQE6bAdFeCGkCaloh0-IMFn/view?usp=drive_link",
    category: "exterior"
  },
  {
    id: 10,
    title: "بوابات الدخول ومواقف السيارات المؤمنة لضيوفنا",
    titleEn: "Secure Private Parking Fields & Guard Post",
    image: "https://lh3.googleusercontent.com/d/1lvk3IhW3aXuZi5DvpRmXiffErw4JMQUw",
    driveId: "1lvk3IhW3aXuZi5DvpRmXiffErw4JMQUw",
    link: "https://drive.google.com/file/d/1lvk3IhW3aXuZi5DvpRmXiffErw4JMQUw/view?usp=drive_link",
    category: "exterior"
  },
  {
    id: 11,
    title: "حوامل الشموع الكلاسيكية والشمعدانات الفضية",
    titleEn: "Classic Silver Candlesticks & Table Decor",
    image: "https://lh3.googleusercontent.com/d/1SED2cQu6gvqI-SWjEsTotPeLbNU1DcVj",
    driveId: "1SED2cQu6gvqI-SWjEsTotPeLbNU1DcVj",
    link: "https://drive.google.com/file/d/1SED2cQu6gvqI-SWjEsTotPeLbNU1DcVj/view?usp=drive_link",
    category: "decor"
  },
  {
    id: 12,
    title: "كراسي نابليون البيضاء والزرقاء وتنسيق المقاعد",
    titleEn: "Napoleon White & Royal Blue Chair Styling",
    image: "https://lh3.googleusercontent.com/d/1Y3wmpg0C1XATbSZDVJTETFPZhXzFGFJ5",
    driveId: "1Y3wmpg0C1XATbSZDVJTETFPZhXzFGFJ5",
    link: "https://drive.google.com/file/d/1Y3wmpg0C1XATbSZDVJTETFPZhXzFGFJ5/view?usp=drive_link",
    category: "decor"
  },
  {
    id: 13,
    title: "تنسيق قاعة الياقوت والديكورات العصرية الفاخرة",
    titleEn: "Al-Yaqout Hall Modern Decor & Setup",
    image: "https://lh3.googleusercontent.com/d/1KPdAMZFb0uo0189hM9_Nr-vH1mob2mKR",
    driveId: "1KPdAMZFb0uo0189hM9_Nr-vH1mob2mKR",
    link: "https://drive.google.com/file/d/1KPdAMZFb0uo0189hM9_Nr-vH1mob2mKR/view?usp=drive_link",
    category: "decor"
  },
  {
    id: 14,
    title: "إطلالة القاعة الملكية والتجهيزات الفاخرة للضيوف",
    titleEn: "Royal Hall Overview & Luxury Guest Setup",
    image: "https://lh3.googleusercontent.com/d/1GDlwVU-F4Q9c4UUYYQVWopxNJou4O9XS",
    driveId: "1GDlwVU-F4Q9c4UUYYQVWopxNJou4O9XS",
    link: "https://drive.google.com/file/d/1GDlwVU-F4Q9c4UUYYQVWopxNJou4O9XS/view?usp=drive_link",
    category: "interior"
  }
];

export const DEFAULT_TABLES: SeatingTable[] = [
 // Key Anchors
 { id: 101, x: 50, y: 8, seats: 3, label: "الكوشة الرئيسية (Kousha Stage)", type: "kousha" },
 { id: 102, x: 50, y: 38, seats: 0, label: "الممر المضيء (Mirrored Walkway)", type: "aisle" },
 { id: 103, x: 50, y: 92, seats: 0, label: "بوابة الدخول الرئيسية (Main Entrance)", type: "entrance" },
 { id: 104, x: 8, y: 50, seats: 0, label: "طاولة البوفيه (Buffet)", type: "buffet" },
 { id: 105, x: 88, y: 8, seats: 4, label: "جناح VIP (VIP Suite)", type: "couch" },

 // Guest Tables Left Side
 { id: 1, x: 25, y: 24, seats: 6, label: "طاولة 1", type: "round" },
 { id: 2, x: 25, y: 48, seats: 6, label: "طاولة 2", type: "round" },
 { id: 3, x: 25, y: 72, seats: 6, label: "طاولة 3", type: "round" },

 // Guest Tables Right Side
 { id: 4, x: 75, y: 24, seats: 6, label: "طاولة 4", type: "round" },
 { id: 5, x: 75, y: 48, seats: 6, label: "طاولة 5", type: "round" },
 { id: 6, x: 75, y: 72, seats: 6, label: "طاولة 6", type: "round" },

 // Center Royal Table
 { id: 7, x: 50, y: 72, seats: 8, label: "طاولة ملكية 7", type: "round" }
];
