/* ريشة — الترجمة (عربي افتراضي، إنجليزي بالتبديل) */
window.I18N = {
  ar: {
    brand: 'ريشة', brandSub: 'لوحة أسعار حيّة',
    navBourse: 'البورصة', navMarket: 'السوق', navClinics: 'العيادات', navProducts: 'المنتجات', navRequests: 'الطلبات',
    admin: 'لوحة التحكم',
    heroEyebrow: 'الأسعار أول بأول',
    heroTitle: 'سعر كل طفرة،<br>في لحظتها.',
    heroLead: 'ريشة لوحة أسعار حيّة لأكثر من 500 طفرة في البادجي والكوكاتيل واللاف بيرد والمكاو والأفريقي — مع سوق مفتوح، عيادات بيطرية، منتجات، وطلبات شراء في مكان واحد.',
    ctaBourse: 'افتح البورصة', ctaRequest: 'اطلب طفرة',
    indexLabel: 'مؤشر ريشة', cur: 'ج.م',
    statMutations: 'طفرة مسعّرة', statSpecies: 'أنواع طيور', statListings: 'إعلان في السوق', statClinics: 'عيادة بيطرية',
    kickerBourse: 'السوق الآن', titleBourse: 'لوحة البورصة',
    subBourse: 'أسعار تُحدَّث من إدارة ريشة. اضغط على أي طفرة لعرض التفاصيل.',
    searchPh: 'ابحث عن طفرة…', allCats: 'كل أنواع الوراثة',
    catDominant: 'سائدة', catRecessive: 'متنحية', catSexLinked: 'مرتبطة بالجنس', catCombination: 'مركّبة',
    sortDefault: 'الترتيب الافتراضي', sortChange: 'أعلى تغير', sortPrice: 'أعلى سعر', sortName: 'أبجدي',
    loadMore: 'عرض المزيد',
    kickerMarket: 'بيع وشراء', titleMarket: 'السوق', subMarket: 'إعلانات من مربّين ومحلات. تواصل مباشرة مع البائع.',
    kickerClinics: 'رعاية', titleClinics: 'العيادات', subClinics: 'عيادات ومعامل متخصصة في الطيور.',
    kickerProducts: 'متجر', titleProducts: 'المنتجات', subProducts: 'أقفاص، أكل، مستلزمات تفريخ وأدوية.',
    kickerRequests: 'لمّ الطلبات', titleRequests: 'الطلبات', subRequests: 'مشترون يطلبون طفرات محددة. لو عندك العرض، تواصل معهم.',
    footLine: 'ريشة — بيانات الأسعار يديرها الفريق وتُحدَّث دوريًا.',
    footSections: 'الأقسام', footInfo: 'معلومات', footDisclaimer: 'إخلاء مسؤولية',
    disclaimer: 'الأسعار تُدخل يدويًا من إدارة ريشة وتُحدَّث دوريًا، وليست تغذية آلية من سوق.',
    thMutation: 'الطفرة', thSpecies: 'النوع', thInh: 'الوراثة', thPrice: 'السعر', thChange: 'التغير', thTrend: 'الاتجاه',
    topGainers: 'أعلى ارتفاع', topLosers: 'أعلى انخفاض',
    countOf: (n, tot) => `${n} من ${tot} طفرة`,
    allSpecies: 'كل الأنواع',
    updated: 'آخر تحديث', rarity: 'الندرة', category: 'الوراثة', species: 'النوع',
    closeDetail: 'إغلاق',
    priceNote: 'السعر تقديري ويُحدَّث من لوحة التحكم.',
    city: 'المدينة', seller: 'البائع', qty: 'الكمية', age: 'العمر', phone: 'هاتف', verified: 'موثّق', unverified: 'غير موثّق',
    call: 'اتصال', contact: 'تواصل', hours: 'المواعيد', services: 'الخدمات', emergency: 'طوارئ', stock: 'متوفر',
    budget: 'الميزانية', buyer: 'المشتري', note: 'ملاحظات', categoryP: 'التصنيف',
    ago: (m) => m < 1 ? 'الآن' : m < 60 ? `قبل ${m} د` : m < 1440 ? `قبل ${Math.round(m / 60)} س` : `قبل ${Math.round(m / 1440)} ي`,
    sp: { budgie: 'بادجي', cockatiel: 'كوكاتيل', lovebird: 'لاف بيرد', macaw: 'مكاو', grey: 'أفريقي' },
    inh: { dominant: 'سائدة', recessive: 'متنحية', 'sex-linked': 'مرتبطة بالجنس', combination: 'مركّبة' },
    liveNote: (n, u) => `${n} طفرة · تحديث ${u}`,
    emptyBoard: 'لا توجد طفرات مطابقة. جرّب بحثًا آخر.'
  },
  en: {
    brand: 'Risha', brandSub: 'Live price board',
    navBourse: 'Bourse', navMarket: 'Market', navClinics: 'Clinics', navProducts: 'Products', navRequests: 'Requests',
    admin: 'Admin',
    heroEyebrow: 'Prices, first-hand',
    heroTitle: 'The price of every mutation,<br>live.',
    heroLead: 'Risha is a live price board for 500+ mutations across budgerigars, cockatiels, lovebirds, macaws and African greys — with an open market, avian clinics, products and buyer requests in one place.',
    ctaBourse: 'Open the bourse', ctaRequest: 'Post a request',
    indexLabel: 'Risha Index', cur: 'EGP',
    statMutations: 'priced mutations', statSpecies: 'bird species', statListings: 'market listings', statClinics: 'avian clinics',
    kickerBourse: 'Live market', titleBourse: 'The board',
    subBourse: 'Prices are updated by the Risha team. Tap any mutation for details.',
    searchPh: 'Search a mutation…', allCats: 'All inheritance types',
    catDominant: 'Dominant', catRecessive: 'Recessive', catSexLinked: 'Sex-linked', catCombination: 'Combination',
    sortDefault: 'Default order', sortChange: 'Biggest change', sortPrice: 'Highest price', sortName: 'A → Z',
    loadMore: 'Show more',
    kickerMarket: 'Buy & sell', titleMarket: 'Market', subMarket: 'Listings from breeders and shops. Contact the seller directly.',
    kickerClinics: 'Care', titleClinics: 'Clinics', subClinics: 'Avian vets and labs specialised in pet and breeder birds.',
    kickerProducts: 'Shop', titleProducts: 'Products', subProducts: 'Cages, feed, breeding supplies and medication.',
    kickerRequests: 'Order book', titleRequests: 'Requests', subRequests: 'Buyers looking for specific mutations. If you have the bird, reach out.',
    footLine: 'Risha — prices curated and updated by the team.',
    footSections: 'Sections', footInfo: 'Info', footDisclaimer: 'Disclaimer',
    disclaimer: 'Prices are entered manually by Risha admins and updated regularly; they are not an automated market feed.',
    thMutation: 'Mutation', thSpecies: 'Species', thInh: 'Inheritance', thPrice: 'Price', thChange: 'Change', thTrend: 'Trend',
    topGainers: 'Top gainers', topLosers: 'Top losers',
    countOf: (n, tot) => `${n} of ${tot} mutations`,
    allSpecies: 'All species',
    updated: 'Last updated', rarity: 'Rarity', category: 'Inheritance', species: 'Species',
    closeDetail: 'Close',
    priceNote: 'Indicative price, updated from the admin panel.',
    city: 'City', seller: 'Seller', qty: 'Qty', age: 'Age', phone: 'Phone', verified: 'Verified', unverified: 'Unverified',
    call: 'Call', contact: 'Contact', hours: 'Hours', services: 'Services', emergency: 'Emergency', stock: 'In stock',
    budget: 'Budget', buyer: 'Buyer', note: 'Notes', categoryP: 'Category',
    ago: (m) => m < 1 ? 'now' : m < 60 ? `${m}m ago` : m < 1440 ? `${Math.round(m / 60)}h ago` : `${Math.round(m / 1440)}d ago`,
    sp: { budgie: 'Budgerigar', cockatiel: 'Cockatiel', lovebird: 'Lovebird', macaw: 'Macaw', grey: 'African Grey' },
    inh: { dominant: 'Dominant', recessive: 'Recessive', 'sex-linked': 'Sex-linked', combination: 'Combination' },
    liveNote: (n, u) => `${n} mutations · updated ${u}`,
    emptyBoard: 'No matching mutations. Try another search.'
  }
};

window.LANG = localStorage.getItem('risha-lang') || 'ar';
window.t = (k, ...a) => {
  const v = window.I18N[window.LANG][k];
  return typeof v === 'function' ? v(...a) : (v === undefined ? k : v);
};
window.applyLang = function (lang) {
  window.LANG = lang;
  localStorage.setItem('risha-lang', lang);
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  document.querySelectorAll('[data-i18n]').forEach(el => { el.innerHTML = t(el.dataset.i18n); });
  document.querySelectorAll('[data-i18n-ph]').forEach(el => { el.placeholder = t(el.dataset.i18nPh); });
  const lbl = document.getElementById('langLabel');
  if (lbl) lbl.textContent = lang === 'ar' ? 'EN' : 'ع';
  document.title = lang === 'ar' ? 'ريشة — أسعار طفرات الطيور' : 'Risha — Bird Mutation Prices';
  window.dispatchEvent(new CustomEvent('langchange'));
};
