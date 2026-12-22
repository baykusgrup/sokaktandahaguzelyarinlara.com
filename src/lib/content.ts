export type NewsItem = {
  slug: string;
  title: string;
  excerpt: string;
  body: string[];
  cover: string;
  images: string[];
};

export const site = {
  name: "Sokaktan Daha Güzel Yarınlara",
  tagline: "Etimesgut Belediyesi • Sosyal Kalkınma Projesi",
  description:
    "Ankara Kalkınma Ajansı desteğiyle Etimesgut Belediyesi tarafından yürütülen, sokakta çalışan çocukları, gençleri ve kadınları eğitimle buluşturmayı amaçlayan sosyal kalkınma projesi.",
};

export const partners = [
  { name: "Ankara Kalkınma Ajansı", src: "/images/ankaraka.jpg" },
  { name: "Etimesgut Belediyesi", src: "/images/Etimesgut_logo.jpg" },
  { name: "Gazi Üniversitesi", src: "/images/gazi.jpg" },
  { name: "T.C. Kalkınma Bakanlığı", src: "/images/bakanliklogo.jpg" },
];

export const heroImages = [
  "/images/IMG_0367.JPG",
  "/images/IMG_0323.JPG",
  "/images/IMG_0327.JPG",
  "/images/IMG_0348.JPG",
  "/images/IMG_0366.JPG",
  "/images/IMG_0000.jpg",
];

export const galleryImages = [
  "/images/haber1/IMG_1788.JPG",
  "/images/haber1/IMG_1789.JPG",
  "/images/haber1/IMG_1830.JPG",
  "/images/haber1/IMG_1837.JPG",
  "/images/haber1/IMG_1839.JPG",
  "/images/haber1/IMG_1842.JPG",
  "/images/haber1/IMG_1846.JPG",
  "/images/haber1/IMG_1848.JPG",
  "/images/haber1/IMG_1850.JPG",
  "/images/haber1/IMG_1852.JPG",
  "/images/haber1/IMG_1858.JPG",
  "/images/haber1/IMG_1859.JPG",
  "/images/haber1/IMG_1860.JPG",
  "/images/haber1/IMG_1864.JPG",
  "/images/haber1/IMG_1867.JPG",
  "/images/haber1/IMG_1869.JPG",
  "/images/haber1/IMG_1871.JPG",
  "/images/haber1/IMG_1873.JPG",
  "/images/haber1/IMG_1877.JPG",
  "/images/haber1/IMG_1878.JPG",
  "/images/haber1/IMG_1901.JPG",
  "/images/haber1/IMG_2043.JPG",
  "/images/haber1/IMG_2045.JPG",
  "/images/IMG_0367.JPG",
  "/images/IMG_0323.JPG",
  "/images/IMG_0327.JPG",
  "/images/IMG_0348.JPG",
  "/images/IMG_0366.JPG",
  "/images/IMG_0000.jpg",
];

export const projectDefinition = `Ankara ilimizin sosyal kalkınmasına katkı sağlamak üzere dezavantajlı bireylere eşit ve kaliteli yaşam imkanı sunularak sosyal uyumun güçlendirilmesi amacıyla sokakta çalışan çocukların okula yönlendirilmesi, şiddet gören yoksul kadınlara ve sokakta çalışan gençlere yönelik mesleki eğitimler ile sağlıklı olarak sosyalleşmeleri sağlanarak fırsat eşitliğinin oluşturulması amaçlanmaktadır. Kadınlarımıza yönelik verilecek olan mesleki eğitimler ile ekonomik bir güce sahip olmaları sağlanacak ve istihdam edilebilirliğinin artırılacaktır. Böylece aile içinde söz sahibi olabilecek ve şiddet görme oranı düşecektir. Yenilikçi bir model olarak eğitim ve kültür tırı oluşturulacak. Bu eğitim tırıyla 12 hafta boyunca her hafta 1 mahallede kalmak üzere 12 mahallede ailelere, çocuklara ve gençlere yönelik olarak eğitim seminerleri düzenlenecek. Bu seminerler devam ederken psikolog gözetiminde en uygun hedef kitle katılımcıların arasından seçilecektir. Bu tır sadece eğitim görevi üstlenmeyip çocuklar hobi ortamı niteliği oyun, tiyatro, film teşkil edecektir.`;

export const goals = [
  {
    count: "50",
    who: "Çocuk",
    text: "Etimesgut bölgesinde sokakta çalışan veya maddi olanakları yetersiz olan 50 çocuğu; madde bağımlılığı, cinsel istismar ve suç işleme gibi sosyal risklerden korumak, rehabilite edici çalışmalarla sağlıklı sosyalleşmelerini sağlamak ve iletişimi güçlü, özgüveni yüksek, hedefleri olan bireyler olmalarına katkıda bulunmak.",
  },
  {
    count: "30",
    who: "Genç Erkek",
    text: "Etimesgut gecekondu bölgesinde yaşayan 16-29 yaş aralığındaki, sokakta çalışan veya maddi olanakları yetersiz 30 gencin mesleki eğitimlerle istihdam edilebilirliklerinin artırılması.",
  },
  {
    count: "30",
    who: "Kadın",
    text: "Etimesgut bölgesindeki yoksul ve şiddet mağduru 30 kadının sosyal entegrasyonu için mesleki eğitimler yoluyla istihdam edilebilirliğinin sağlanması.",
  },
];

export const activities = [
  "Proje hazırlık toplantısı ve proje koordinasyon ekibinin oluşturulması",
  "Proje tanıtım faaliyetleri ve web sitesinin oluşturulması",
  "Hedef grubun psikolog gözetiminde seçilmesi",
  "Danışmanlık ve kariyer merkezinin kurulması ve proje ofisinin dizayn edilmesi",
  "Eğitim tırı ve eğitim verilecek mekanların eğitime hazır hale getirilmesi",
  "Eğitimcilerin belirlenmesi ve koordinasyonu",
  "Aileye yönelik seminerlerin verilmesi",
  "Gençlere ve çocuklara yönelik seminerler",
  "Kadınlara yönelik seminerlerin verilmesi",
  "Çocuklara sanat ve temel becerilerini artırıcı eğitimlerin verilmesi",
  "Genç erkekler için mesleki eğitimlerin belirlenmesi ve verilmesi",
  "Kadınlar için mesleki eğitimlerin belirlenmesi ve verilmesi",
  "İşbaşı eğitimlerin verilmesi",
  "Değerlendirme ve yaygınlaştırma aşaması",
  "Ara değerlendirme toplantılarının düzenlenmesi ve raporların hazırlanması",
  "Basın toplantısının düzenlenmesi",
  "Proje süresince tanıtım materyalleri (broşür, tişört, şapka, çanta, not defteri) dağıtılması",
  "Katılım belgelerinin verilmesi",
  "Final değerlendirme kapanış toplantısının yapılması ve raporunun hazırlanması",
];

export const news: NewsItem[] = [
  {
    slug: "haber1",
    title: "Eğitim, Kültür ve Bilim Tırı Halkın Hizmetine Açıldı",
    excerpt:
      "Proje sahibi Etimesgut Belediyesi olan \"Sokaktan Daha Güzel Yarınlara\" projesi kapsamında belediyemiz bünyesindeki tır, eğitim kültür ve bilim tırı olarak dizayn edilerek halkımızın kullanımına açıldı.",
    body: [
      "Proje sahibi Etimesgut Belediyesi olan \"Sokaktan Daha Güzel Yarınlara\" isimli proje, sosyal kalkınmaya yönelik mali destek programı kapsamında Ankara Kalkınma Ajansı'nın desteğiyle gerçekleştirildi. Belediyemiz bünyesinde bulunan tır, eğitim kültür ve bilim tırı olarak dizayn edilerek halkımızın kullanımına açıldı ve projemizin tanıtımı yapıldı.",
    ],
    cover: "/images/haber1/IMG_1830.JPG",
    images: [
      "/images/haber1/IMG_1830.JPG",
      "/images/haber1/IMG_1839.JPG",
      "/images/haber1/IMG_1852.JPG",
      "/images/haber1/IMG_1857.JPG",
      "/images/haber1/IMG_1858.JPG",
      "/images/haber1/IMG_1859.JPG",
      "/images/haber1/IMG_1860.JPG",
      "/images/haber1/IMG_1864.JPG",
      "/images/haber1/IMG_1867.JPG",
    ],
  },
  {
    slug: "haber2",
    title: "Katılımcılara Yemek ve Gıda Çeki Desteği",
    excerpt:
      "Ankara Kalkınma Ajansı'nın hibe desteğiyle yürütülen proje kapsamında hedef gruptaki ihtiyaç sahibi katılımcılara yemek organize edildi ve gıda çekleri dağıtıldı.",
    body: [
      "Etimesgut Belediyesi tarafından gerçekleştirilen ve Ankara Kalkınma Ajansı tarafından hibe sağlanan Sosyal Kalkınmaya Yönelik Mali Destek Programı kapsamında \"Sokaktan Daha Güzel Yarınlara\" Projesi çerçevesinde projemize katılan hedef gruba, Belediyemizin projeye katkısı olarak yemek organize edilip ihtiyaç sahibi katılımcılarımıza gıda çekleri dağıtıldı.",
    ],
    cover: "/images/haber1/IMG_1901.JPG",
    images: [
      "/images/haber1/IMG_1869.JPG",
      "/images/haber1/IMG_1871.JPG",
      "/images/haber1/IMG_1873.JPG",
      "/images/haber1/IMG_1877.JPG",
      "/images/haber1/IMG_1878.JPG",
      "/images/haber1/IMG_1901.JPG",
    ],
  },
  {
    slug: "haber3",
    title: "Farkındalık ve Eğitim Seminerleri Düzenlendi",
    excerpt:
      "Hedef kitlemizin bilinç ve farkındalık düzeyini artırmak üzere aile içi iletişim, sokağın tehlikeleri, sınav başarısı, kadına şiddetin önlenmesi ve kariyer gelişimi konularında uzman eğitmenlerce seminerler verildi.",
    body: [
      "Etimesgut Belediyesinin proje sahipliğinde, Ankara Kalkınma Ajansı tarafından desteklenen Sosyal Kalkınmaya Yönelik Mali Destek Programı kapsamında \"Sokaktan Daha Güzel Yarınlara\" projesi çerçevesinde hedef kitlemizin bilinç ve farkındalık düzeyini artırmak üzere; aile içi iletişim, sokağın ve zararlı alışkanlıkların tehlikeleri, çocukların sınav dönemlerinde başarısını artırmaya yönelik, kadına şiddetin önlenmesine yönelik ve mesleki kariyer gelişimini sağlamaya yönelik konularda alanında uzman kişilerce eğitim seminerleri verildi.",
    ],
    cover: "/images/haber1/IMG_1788.JPG",
    images: [
      "/images/haber1/IMG_1788.JPG",
      "/images/haber1/IMG_1789.JPG",
      "/images/haber1/IMG_1837.JPG",
      "/images/haber1/IMG_1842.JPG",
      "/images/haber1/IMG_1846.JPG",
      "/images/haber1/IMG_1848.JPG",
      "/images/haber1/IMG_1850.JPG",
      "/images/haber1/IMG_2043.JPG",
      "/images/haber1/IMG_2045.JPG",
    ],
  },
];

export type PressItem = {
  title: string;
  source: string;
  url: string;
  excerpt: string;
};

export const press: PressItem[] = [
  {
    title: "Sokaktan daha güzel yarınlara",
    source: "gazetehabervaktim.com",
    url: "http://www.gazetehabervaktim.com/sokaktan-daha-guzel-yarinlara-18519h.htm",
    excerpt:
      "Etimesgut Belediyesi, 'Sokaktan Daha Güzel Yarınlara' adıyla sosyal bir projeyi hayata geçirdi.",
  },
  {
    title: "Sokaktan daha güzel!",
    source: "ticarihayat.com.tr",
    url: "http://www.ticarihayat.com.tr/haber/Sokaktan-daha-guzel/4586",
    excerpt:
      "Etimesgut Belediyesi, 'Sokaktan Daha Güzel Yarınlara' adıyla sosyal bir projeyi daha hayata geçirdi. Ankara Kalkınma Ajansı'nın desteğiyle, sosyo-ekonomik açıdan geri kalmış aileler ve çocukları için seminerler düzenlendi.",
  },
  {
    title: "Sokaktan daha güzel yarınlara",
    source: "baskenttepusula.com",
    url: "http://www.baskenttepusula.com/haber/sokaktan-daha-guzel-yarinlara-5873.html",
    excerpt: "Etimesgut Belediyesi örnek bir sosyal projeyi hayata geçirdi.",
  },
  {
    title: "Sokaktan daha güzel yarınlara",
    source: "sanalbasin.com",
    url: "http://www.sanalbasin.com/sokaktan-daha-guzel-yarinlara-18291867/",
    excerpt:
      "Başkentte Pusula Gazetesi'nde yayımlanan \"Sokaktan Daha Güzel Yarınlara\" haberi.",
  },
];

export const fundingNote = `Bu İnternet Sitesi T.C. Ankara Kalkınma Ajansı'nın desteklediği Sokaktan Daha Güzel Yarınlara projesi kapsamında hazırlanmıştır. İçerik ile ilgili tek sorumluluk destek yararlanıcısı yüklenicisine aittir ve T.C. Ankara Kalkınma Ajansı'nın görüşlerini yansıtmaz.`;
