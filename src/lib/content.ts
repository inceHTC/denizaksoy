// Sitedeki tüm içerik burada. Kendi bilgilerinle değiştir.

export const site = {
  name: "Deniz Aksoy",
  role: "Sanat yönetmeni ve 3D sanatçı",
  city: "İstanbul",
  email: "merhaba@denizaksoy.com",
  availability: "2027 baharı için yeni projelere açığım.",
  socials: [
    { label: "Instagram", href: "https://instagram.com" },
    { label: "Behance", href: "https://behance.net" },
    { label: "LinkedIn", href: "https://linkedin.com" },
  ],
};

export const disciplines = ["CGI", "Natürmort", "Kampanya", "Sanat yönetimi"] as const;
export type Discipline = (typeof disciplines)[number];

export type Project = {
  slug: string;
  title: string;
  client: string;
  year: number;
  disciplines: Discipline[];
  role: string;
  tools: string;
  summary: string;
  body: string[];
  cover: string;
  gallery: string[];
  featured?: boolean;
};

// "/..." ile başlayan yollar public klasöründeki kendi görsellerin; diğerleri Unsplash kimliği.
export const img = (id: string, w = 1800) =>
  id.startsWith("/") ? id : `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

const pool = [
  "photo-1618005198919-d3d4b5a92ead",
  "photo-1620641788421-7a1c342ea42e",
  "photo-1600585154340-be6161a56a0c",
  "photo-1617791160505-6f00504e3519",
  "photo-1604871000636-074fa5117945",
  "photo-1614851099511-773084f6911d",
  "photo-1557672172-298e090bd0f1",
  "photo-1579546929518-9e396f3cc809",
];
const g = (a: number, b: number) => [pool[a % pool.length], pool[b % pool.length]];

export const projects: Project[] = [
  {
    slug: "altin-damla",
    title: "Altın Damla",
    client: "Ege Zeytinevi",
    year: 2026,
    disciplines: ["Natürmort", "Kampanya"],
    role: "Sanat yönetmeni",
    tools: "Set, Phase One",
    summary: "Soğuk sıkım zeytinyağı için eski bir Ege mutfağının ışığında kurulan natürmort.",
    body: [
      "Ege Zeytinevi yeni hasat yağını cam şişelerde sunmaya karar verdi. Ambalajı değil, yağın rengini ön plana çıkarmak istedik.",
      "Arka planı yaşlandırılmış sıva dokusuyla elde boyadık, şişeyi tek bir yan ışıkla aydınlattık. Zeytin dalları markanın kendi bahçesinden geldi.",
    ],
    cover: "/isler/altin-damla.jpg",
    gallery: g(4, 6),
    featured: true,
  },
  {
    slug: "goge-uzanan",
    title: "Göğe Uzanan",
    client: "Kubbe Sanat Vakfı",
    year: 2026,
    disciplines: ["Sanat yönetimi", "Kampanya"],
    role: "Sanat yönetmeni",
    tools: "Leica SL2, Lightroom",
    summary: "Bir heykel sergisinin afişleri için kubbenin altından çekilen siyah beyaz seri.",
    body: [
      "Vakfın yaz sergisi, bronz heykelleri tarihi bir serada sergiliyor. Afişlerde eserlerle mekânı aynı karede buluşturmak istedik.",
      "Bütün seriyi heykellerin ayak ucundan, kubbeye doğru çektik. Demir örgü her karede bir hale gibi figürün çevresini sarıyor.",
    ],
    cover: "/isler/goge-uzanan.jpg",
    gallery: g(2, 5),
    featured: true,
  },
  {
    slug: "hale-damlasi",
    title: "Hale Damlası",
    client: "Lumen Su",
    year: 2026,
    disciplines: ["CGI", "Kampanya"],
    role: "Sanat yönetmeni, 3D",
    tools: "Cinema 4D, Redshift",
    summary: "Işığın sudan geçerken bıraktığı izi yakalayan bir lansman kampanyası.",
    body: [
      "Lumen Su yeni cam şişesini piyasaya sürerken ürünün en güçlü özelliğini, yani ışığı nasıl kırdığını göstermek istedi. Şişe henüz üretim bandına girmemişti; bu yüzden bütün kampanyayı dijitalde kurduk.",
      "Her karede şişenin arkasına küçük bir güneş tutulması yerleştirdik. Kırılan ışık, su yüzeyinde bir hale bırakıyor. Kampanya açık hava, dijital ve ambalaj üzerinde aynı görsel dille yayınlandı.",
    ],
    cover: "photo-1523362628745-0c100150b504",
    gallery: g(0, 1),
    featured: true,
  },
  {
    slug: "tas-sessizligi",
    title: "Taş Sessizliği",
    client: "Kalıp Atölye",
    year: 2026,
    disciplines: ["Natürmort", "Sanat yönetimi"],
    role: "Sanat yönetmeni",
    tools: "Set, Phase One",
    summary: "El yapımı seramikler için traverten ve keten üzerinde kurulan bir seri.",
    body: [
      "Kalıp Atölye'nin yeni koleksiyonu tek tek elde şekilleniyor. Çekimde bu emeği gösterebilmek için parçaları yalnızca doğal malzemelerle bir araya getirdik.",
      "Tek bir pencere ışığıyla çalıştık ve gölgeleri kompozisyonun parçası olarak kullandık. Seri, atölyenin katalogunda ve sergi duvarlarında kullanıldı.",
    ],
    cover: "photo-1490312278390-ab64016e0aa9",
    gallery: g(2, 3),
  },
  {
    slug: "krom-bahce",
    title: "Krom Bahçe",
    client: "Vela Parfüm",
    year: 2025,
    disciplines: ["CGI"],
    role: "3D sanatçı",
    tools: "Houdini, Octane",
    summary: "Bir parfümün notalarını krom çiçeklere dönüştüren hayali bir bahçe.",
    body: [
      "Vela'nın yeni kokusu üç nota üzerine kurulu. Her notayı bir malzemeye çevirdik: krom, buzlu cam ve ipek.",
      "Çiçekler Houdini'de prosedürel olarak büyütüldü. Böylece her yayın formatı için kompozisyonu yeniden düzenlemek dakikalar sürdü.",
    ],
    cover: "photo-1620641788421-7a1c342ea42e",
    gallery: g(4, 5),
  },
  {
    slug: "tek-isik",
    title: "Tek Işık",
    client: "Oda Mobilya",
    year: 2025,
    disciplines: ["Natürmort", "Sanat yönetimi"],
    role: "Sanat yönetmeni",
    tools: "Set, Capture One",
    summary: "Katlanır sandalye koleksiyonu için tek bir spot ışığıyla kurulan sahne.",
    body: [
      "Oda Mobilya'nın katlanır sandalyeleri film setlerinden ilham alıyor. Biz de her ürünü boş bir sahnenin ortasına, tek bir spot ışığının altına yerleştirdik.",
      "Karanlık fon, ahşabın damarlarını ve kanvasın dokusunu öne çıkarıyor. Seri, markanın katalog kapağında ve mağaza vitrinlerinde kullanıldı.",
    ],
    cover: "/isler/tek-isik.jpg",
    gallery: g(6, 7),
    featured: true,
  },
  {
    slug: "yumusak-geometri",
    title: "Yumuşak Geometri",
    client: "Form Studio",
    year: 2025,
    disciplines: ["CGI", "Sanat yönetimi"],
    role: "Sanat yönetmeni, 3D",
    tools: "Blender, Cycles",
    summary: "Sert formları yumuşak malzemelerle buluşturan bir görsel kimlik.",
    body: [
      "Form Studio'nun yeni kimliği için logonun geometrisinden türeyen üç boyutlu bir nesne ailesi oluşturduk.",
      "Nesneler kadife, kauçuk ve köpük gibi dokunmak isteyeceğiniz malzemelerle kaplandı. Bu aile artık stüdyonun bütün iletişiminde kullanılıyor.",
    ],
    cover: "photo-1618005182384-a83a8bd57fbe",
    gallery: g(1, 2),
  },
  {
    slug: "gece-mavisi",
    title: "Gece Mavisi",
    client: "Nox Saat",
    year: 2024,
    disciplines: ["Kampanya", "CGI"],
    role: "Sanat yönetmeni",
    tools: "Cinema 4D, Redshift",
    summary: "Gece yarısı mavisinde geçen sinematik bir saat lansmanı.",
    body: [
      "Nox'un yeni koleksiyonunun kadranı tek bir mavi tonundan oluşuyor. Bütün kampanyayı o tonun etrafında kurduk.",
      "Saat, karanlık bir mekânda yalnızca kendi kadranının yansımasıyla aydınlanıyor.",
    ],
    cover: "photo-1614851099511-773084f6911d",
    gallery: g(3, 4),
  },
  {
    slug: "sut-ve-bal",
    title: "Süt ve Bal",
    client: "Arı Kozmetik",
    year: 2024,
    disciplines: ["Natürmort"],
    role: "Fotoğraf yönetimi",
    tools: "Set, Profoto",
    summary: "Doğal içerikli bir cilt bakımı serisi için akışkan dokular.",
    body: [
      "Ürünlerin içindeki gerçek malzemeleri, süt ve balı, setin kendisine taşıdık.",
      "Yüksek hızlı çekimle akışkanların dökülme anını dondurduk ve ambalajları bu anın içine yerleştirdik.",
    ],
    cover: "photo-1608571423902-eed4a5ad8108",
    gallery: g(5, 6),
  },
  {
    slug: "kirik-isik",
    title: "Kırık Işık",
    client: "Prizma Optik",
    year: 2024,
    disciplines: ["CGI", "Sanat yönetimi"],
    role: "Sanat yönetmeni, 3D",
    tools: "Houdini, Redshift",
    summary: "Cam, yansıma ve renk ayrışmaları üzerine bir kampanya dili.",
    body: [
      "Prizma Optik için ışığın bir mercekten geçerken renklerine ayrılmasını görselleştirdik.",
      "Her ürün kendi spektrumunu duvara düşürüyor. Spektrumlar daha sonra mağaza vitrinlerinde fiziksel olarak yeniden üretildi.",
    ],
    cover: "photo-1550684376-efcbd6e3f031",
    gallery: g(7, 0),
  },
  {
    slug: "sabah-rituali",
    title: "Sabah Ritüeli",
    client: "Kahve Evi",
    year: 2023,
    disciplines: ["Natürmort", "Kampanya"],
    role: "Sanat yönetmeni",
    tools: "Set, Phase One",
    summary: "Yeni ambalajlar için gün doğumunun sakinliğini taşıyan bir seri.",
    body: [
      "Kahve Evi'nin ambalajları yenilendi. Biz de ürünü bir sabahın ilk on dakikasının içine koyduk.",
      "Bütün seri gerçek gün doğumunda, yirmi dakikalık bir ışık penceresinde çekildi.",
    ],
    cover: "photo-1495474472287-4d71bcdd2085",
    gallery: g(2, 5),
  },
  {
    slug: "mermer-ses",
    title: "Mermer Ses",
    client: "Akustik Lab",
    year: 2023,
    disciplines: ["CGI"],
    role: "3D sanatçı",
    tools: "Cinema 4D, Octane",
    summary: "Mermer ve alüminyumdan hayali mekânlarda bir hoparlör lansmanı.",
    body: [
      "Akustik Lab'in hoparlörleri için sesin yankılanacağı mekânları tasarladık. Hiçbiri gerçekte yok.",
      "Her mekânın oranlarını ürünün frekans eğrisinden türettik.",
    ],
    cover: "photo-1617791160505-6f00504e3519",
    gallery: g(4, 7),
  },
  {
    slug: "pembe-toz",
    title: "Pembe Toz",
    client: "Rosa Atelier",
    year: 2023,
    disciplines: ["Natürmort", "Sanat yönetimi"],
    role: "Sanat yönetmeni",
    tools: "Set, Capture One",
    summary: "Pudra ve pigmentlerin dağılma anını donduran çekimler.",
    body: [
      "Rosa Atelier'nin makyaj koleksiyonundaki her ton için bir patlama anı kurduk.",
      "Pigmentler hava basıncıyla dağıtıldı ve saniyenin binde biri hızında yakalandı.",
    ],
    cover: "photo-1596462502278-27bfdc403348",
    gallery: g(6, 1),
  },
  {
    slug: "ufuk-cizgisi",
    title: "Ufuk Çizgisi",
    client: "Deniz Tekstil",
    year: 2022,
    disciplines: ["CGI", "Sanat yönetimi"],
    role: "Sanat yönetmeni, 3D",
    tools: "Blender, Photoshop",
    summary: "Kumaşın rüzgârla buluştuğu dijital lokasyonlar.",
    body: [
      "Deniz Tekstil'in yaz koleksiyonu için lokasyona gitmek yerine lokasyonu kurduk.",
      "Kumaş simülasyonları gerçek numunelerin ağırlık ve esneklik değerleriyle hazırlandı.",
    ],
    cover: "photo-1500530855697-b586d89ba3ee",
    gallery: g(0, 3),
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
