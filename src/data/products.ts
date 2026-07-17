export interface Product {
  id: string;
  nameMn: string;
  descriptionMn: string;
  price: number; // MNT (₮)
  image: string; // SVG placeholder
  sizes: string[]; // e.g. ["M4/W6", "M5/W7", ...]
  category: string;
  featured: boolean;
}

export const products: Product[] = [
  {
    id: "classic-clog",
    nameMn: "Классик Клог",
    descriptionMn:
      "Crocs-ын хамгийн алдартай загвар. Хөнгөн, эвтэйхэн, усанд тэсвэртэй. Анхны Croslite™ материалаар хийгдсэн энэхүү загвар нь таны өдөр тутмын хамгийн найдвартай хамтрагч болно. Ажлаас амралт хүртэл бүхий л нөхцөлд тохиромжтой.",
    price: 189000,
    image: "",
    sizes: ["M4/W6", "M5/W7", "M6/W8", "M7/W9", "M8/W10", "M9/W11", "M10/W12"],
    category: "Клог",
    featured: true,
  },
  {
    id: "baya-clog",
    nameMn: "Бая Клог",
    descriptionMn:
      "Классик загварын шинэчилсэн хувилбар. Илүү уян хатан, хөнгөн хийцтэй. Бая Клог нь Croslite™ хөөсөн материалаар хийгдсэн бөгөөд хөлд илүү зөөлөн мэдрэмж өгдөг. Өдөржингөө өмсөхөд тохиромжтой.",
    price: 159000,
    image: "",
    sizes: ["M4/W6", "M5/W7", "M6/W8", "M7/W9", "M8/W10", "M9/W11"],
    category: "Клог",
    featured: true,
  },
  {
    id: "crocband-clog",
    nameMn: "Крокбанд Клог",
    descriptionMn:
      "Спортлог хийцтэй, дунд хэсэгтээ зураастай загвар. Крокбанд нь сонгодог Crocs загварыг спортлог өнгө аясаар баяжуулсан. Дунд хэсгийн зураас нь зөвхөн загварын шийдэл төдийгүй нэмэлт бэхэлгээг ч өгдөг.",
    price: 179000,
    image: "",
    sizes: ["M4/W6", "M5/W7", "M6/W8", "M7/W9", "M8/W10", "M9/W11", "M10/W12"],
    category: "Клог",
    featured: false,
  },
  {
    id: "literide-clog",
    nameMn: "ЛайтРайд Клог",
    descriptionMn:
      "Хамгийн зөөлөн, хөнгөн Crocs загвар. LiteRide™ хөөсөн ултай, хөлд төгс зохицсон эвтэйхэн загвар. Маш удаан хугацаанд ядрахгүйгээр өмсөх боломжтой. Хөлийн хэлбэрт дасан зохицох чадвартай.",
    price: 219000,
    image: "",
    sizes: ["M4/W6", "M5/W7", "M6/W8", "M7/W9", "M8/W10", "M9/W11"],
    category: "Клог",
    featured: true,
  },
  {
    id: "swiftwater-sandal",
    nameMn: "СвифтУотер Сандал",
    descriptionMn:
      "Усны спорт, зуны халуун өдрүүдэд зориулсан сандал. Хурдан хатах материал, бат бөх бүтэцтэй. Гол, нуур, далайн эрэг дээр чөлөөтэй өмсөх боломжтой. Тав тухтай, аюулгүй бэхэлгээтэй.",
    price: 169000,
    image: "",
    sizes: ["M4/W6", "M5/W7", "M6/W8", "M7/W9", "M8/W10", "M9/W11", "M10/W12"],
    category: "Сандал",
    featured: false,
  },
  {
    id: "classic-slide",
    nameMn: "Классик Слайд",
    descriptionMn:
      "Энгийн бөгөөд загварлаг слайд. Гэртээ болон гадуур явахад тохиромжтой. Хурдан өмсөж, тайлахад хялбар. Зуны халуун өдрүүдэд төгс шийдэл.",
    price: 139000,
    image: "",
    sizes: ["M4/W6", "M5/W7", "M6/W8", "M7/W9", "M8/W10", "M9/W11"],
    category: "Слайд",
    featured: false,
  },
  {
    id: "all-terrain-clog",
    nameMn: "Ол-Террейн Клог",
    descriptionMn:
      "Бүх төрлийн газар нутагт зориулсан бат бөх загвар. Зузаан ултай, тохируулдаг оосортой. Уул, ой, хөдөөгийн замд ч итгэлтэйгээр явах боломжтой. Адал явдалт аялалд төгс тохирно.",
    price: 239000,
    image: "",
    sizes: ["M4/W6", "M5/W7", "M6/W8", "M7/W9", "M8/W10", "M9/W11", "M10/W12"],
    category: "Клог",
    featured: true,
  },
  {
    id: "echo-clog",
    nameMn: "Эхо Клог",
    descriptionMn:
      "Орчин үеийн,大胆 дизайнтай шинэ үеийн загвар. Echo Клог нь Crocs-ын хамгийн шинэ технологиор бүтээгдсэн бөгөөд бусдаас ялгарахыг хүсдэг хэрэглэгчдэд зориулагдсан. Хөнгөн атлаа бат бөх, загварлаг.",
    price: 259000,
    image: "",
    sizes: ["M4/W6", "M5/W7", "M6/W8", "M7/W9", "M8/W10", "M9/W11"],
    category: "Клог",
    featured: false,
  },
];

export function getProductById(id: string): Product | undefined {
  return products.find((p) => p.id === id);
}

export function getFeaturedProducts(): Product[] {
  return products.filter((p) => p.featured);
}
