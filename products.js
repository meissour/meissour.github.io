// باش تزيد منتج جديد: نسخ شي بلوك من هادو وبدل المعلومات. الرابط اللي ما كاينش، ما تكتبوش.
const WHATSAPP = "212702419492";
const GH = "https://github.com/meissour/";
const FB = "https://www.facebook.com/profile.php?id=";
const YT = "https://www.youtube.com/@";

const GROUPS = [
  { title: "للمكتبات والوراقات", items: [
    { id: "gest", name: "GestBusiness Pro", text: "تسيير المكتبة: البيع، الستوك، الكريدي، الشيكات والربح.", on: "ويندوز 7 و10 و11، أندرويد",
      page: GH + "gestbusiness-pro",
      download: GH + "gestbusiness-pro/raw/main/GestBusinessPro-Win10-Win11-Setup.exe",
      video: "https://youtu.be/MtugkWdbCYw", youtube: YT + "GestBusinessPro-Maktaba", facebook: FB + "61598330630009" },
    { id: "waraq", name: "وراق برو", text: "كيقرا العداد ديال المكينات، وكيحسب المداخيل والمصاريف والربح الصافي.", on: "ويندوز 10 و11",
      page: "https://meissour.github.io/waraq-pro-download/",
      download: GH + "waraq-pro-download/raw/main/WaraqPro-Setup.exe",
      video: "https://youtu.be/zYHUzTbO-mU", youtube: YT + "WaraqPro.Impression", facebook: FB + "61598064780707" },
    { id: "school", name: "School Entry Tracker", text: "طلبيات الدخول المدرسي، من ورقة المدرسة حتى للتسليم.", on: "ويندوز، أندرويد",
      page: "https://school-entry-tracker.vercel.app/",
      download: GH + "school-entry-updates/releases/download/v1.3.6/School.Entry.Tracker.Setup.1.3.6.exe",
      video: "https://youtu.be/6JGKyhfxBN0", youtube: YT + "School.entry.tracker", facebook: FB + "61590729781189" },
  ]},
  { title: "للمصورين ومحلات الطباعة", items: [
    { id: "studio", name: "ستوديو فوطو", text: "صور البطاقة والباسبور والفيزا، بالقياس الحقيقي وبخلفية نقية.", on: "ويندوز",
      page: GH + "studio-photo",
      download: GH + "studio-photo/releases/latest/download/StudioPhoto-Setup.exe",
      video: "https://youtu.be/ORfLTidS0v8", youtube: YT + "Studio.Photo.Identite", facebook: FB + "61598281311335" },
    { id: "filtre", name: "Filtre Impression", text: "كيرد تصويرة ديال الهاتف ورقة نقية وواجدة للطباعة.", on: "ويندوز",
      page: GH + "filtre-impression",
      download: GH + "filtre-impression/releases/latest/download/Filtre-Impression-Setup.exe",
      video: "https://youtu.be/791ws_of7M4", youtube: YT + "Filtre.Impression", facebook: FB + "61598089019750" },
    { id: "phototrace", name: "PhotoTrace", text: "عطيه صورة الكليان، وهو يلقى الملف الأصلي فالحاسوب ديالك.", on: "ويندوز 10 و11",
      page: "https://meissour.github.io/phototrace/",
      download: GH + "phototrace/releases/latest/download/PhotoTrace-Setup.exe",
      youtube: YT + "PhotoTraceApp" },
  ]},
  { title: "برامج وتطبيقات أخرى", items: [
    { id: "assalka", name: "السلكة", text: "مصحف وتسميع بروايتي ورش وحفص، بلا أنترنيت. وقف لله، فابور.", on: "أندرويد 8 أو أحدث",
      page: "https://meissour.github.io/assalka/",
      download: GH + "assalka/releases/latest/download/assalka.apk",
      video: "https://youtu.be/8XqW7SpIOgY", youtube: YT + "assalka-r1r", facebook: FB + "61598070297573" },
    { id: "kdp", name: "KDP Puzzle Studio Pro", text: "كيصنع كتب الألغاز والتلوين والدفاتر لأمازون KDP، مع الغلاف.", on: "ويندوز 10 و11",
      page: GH + "kdp-puzzle-studio-download",
      download: GH + "kdp-puzzle-studio-download/releases/latest/download/KDP-Puzzle-Studio-Pro-Setup.exe",
      video: "https://youtu.be/JiaI5TlqT4Q", youtube: YT + "KDP.Puzzle.Studio", facebook: FB + "61598280891324" },
    { id: "hijama", name: "إدارة عملاء الحجامة", text: "الزبناء والجلسات والمواعيد لمراكز الحجامة، مع تذكير واتساب.", on: "ويندوز 10 و11، أندرويد",
      page: GH + "hijama-clients-manager-download",
      download: GH + "hijama-clients-manager-download/releases/latest/download/Hijama-Clients-Manager-Setup.exe",
      youtube: YT + "HijamaClientsManager", facebook: FB + "61597810393437" },
  ]},
];
