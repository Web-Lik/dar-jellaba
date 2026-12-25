/* ============================================================================
   DAR JELLABA (دار الجلابة) — DONNÉES DE LA BOUTIQUE (AR / FR)
   ----------------------------------------------------------------------------
   Textes bilingues { fr, ar }. Les prix, produits et le numéro WhatsApp démo
   ne changent pas. Chaque produit garde la seule couleur qui a une vraie
   photo (pas de fausses teintes).
   ========================================================================== */

import { getLang } from './lang.js';

export const BRAND = {
  name: { fr: 'Dar Jellaba', ar: 'دار الجلابة' },
  tagline: {
    fr: 'Djellabas, caftans et babouches cousus main à Fès',
    ar: 'جلابات وقفاطين وبلاغات مخيطة باليد في فاس',
  },
  city: { fr: 'Fès', ar: 'فاس' },
  address: {
    fr: '14, Derb El Glaoui, Médina de Fès',
    ar: 'درب الكلاوي 14، مدينة فاس العتيقة',
  },
  email: 'bonjour@darjellaba.ma',
  // Numéro de démonstration (à remplacer par le vrai numéro client)
  whatsappRaw: '212600000000',
  whatsappDisplay: '+212 6XX XXXXXX',
  isDemoNumber: true,
  currency: { fr: 'DH', ar: 'د.م.' },
  socials: {
    instagram: 'https://instagram.com/darjellaba.ma',
    tiktok: 'https://tiktok.com/@darjellaba',
    facebook: 'https://facebook.com/darjellaba.ma',
  },
};

/* Libellés d'interface communs (AR / FR) */
export const UI = {
  navCollection: { fr: 'La collection', ar: 'المجموعة' },
  navAtelier: { fr: 'L’atelier', ar: 'الورشة' },
  navReviews: { fr: 'Avis', ar: 'التقييمات' },
  navOrder: { fr: 'Commander', ar: 'اطلب' },
  switchLang: { fr: 'FR', ar: 'ع' },
  switchLangLong: { fr: 'Français', ar: 'العربية' },
  selection: { fr: 'Sélection', ar: 'السلة' },
  openSelection: { fr: 'Ouvrir ma sélection', ar: 'افتح السلة' },
  menu: { fr: 'Menu', ar: 'القائمة' },
  close: { fr: 'Fermer', ar: 'سد' },
  seeCollection: { fr: 'Voir la collection', ar: 'تصفّح المجموعة' },
  orderWhatsApp: { fr: 'Commander sur WhatsApp', ar: 'اطلب على واتساب' },
  seePieces: { fr: 'Voir les pièces', ar: 'تصفّح القطع' },
  prevPiece: { fr: 'Pièce précédente', ar: 'القطعة السابقة' },
  nextPiece: { fr: 'Pièce suivante', ar: 'القطعة التالية' },
  choosePiece: { fr: 'Choisir une pièce', ar: 'اختار قطعة' },
  heroGroup: { fr: 'Pièces phares', ar: 'قطع مميزة' },
  slideOf: { fr: 'sur', ar: 'من' },
  scrollCollection: { fr: 'Descendre vers la collection', ar: 'نزل للمجموعة' },
  railHint: { fr: 'Défilez pour parcourir', ar: 'اكتشف المزيد' },
  filterBy: { fr: 'Filtrer par catégorie', ar: 'رشّح حسب الفئة' },
  quickView: { fr: 'Voir la pièce', ar: 'عرض القطعة' },
  openModal: { fr: 'Voir', ar: 'عرض' },
  colorsFor: { fr: 'Couleurs pour', ar: 'ألوان' },
  colorLabel: { fr: 'Couleur', ar: 'اللون' },
  chooseColor: { fr: 'Choisissez la couleur', ar: 'اختر اللون' },
  sizeLabel: { fr: 'Taille', ar: 'المقاس' },
  goodFor: { fr: 'Bon pour :', ar: 'صالحة لـ:' },
  addLabel: { fr: 'Ajouter à ma sélection', ar: 'أضف إلى السلة' },
  addAria: { fr: 'Ajouter', ar: 'أضف' },
  addToSelectionAria: { fr: 'à ma sélection', ar: 'للسلة' },
  order: { fr: 'Commander', ar: 'اطلب' },
  orderAria: { fr: 'sur WhatsApp', ar: 'على واتساب' },
  ratingOf: { fr: 'étoiles sur 5', ar: 'من 5 في التقييم' },
  bagAria: { fr: 'Ouvrir ma sélection', ar: 'افتح سلّتي' },
  drawerTitle: { fr: 'Ma sélection', ar: 'سلّتي' },
  drawerEmpty: { fr: 'Votre sélection est vide.', ar: 'سلّتك فارغة.' },
  goCollection: { fr: 'Voir la collection', ar: 'تصفّح المجموعة' },
  total: { fr: 'Total estimé', ar: 'المجموع التقريبي' },
  nameField: { fr: 'Votre nom (optionnel)', ar: 'الاسم (اختياري)' },
  cityField: { fr: 'Ville (ex. Casablanca)', ar: 'المدينة (مثال: الدار البيضاء)' },
  sendOrder: { fr: 'Envoyer la commande WhatsApp', ar: 'إرسال الطلب على واتساب' },
  remove: { fr: 'Retirer', ar: 'إزالة' },
  decrease: { fr: 'Diminuer', ar: 'إنقاص' },
  increase: { fr: 'Augmenter', ar: 'زيادة' },
  demoPill: { fr: 'Numéro démo', ar: 'رقم تجريبي' },
  addedToast: { fr: 'ajoutée à la sélection', ar: 'أُضيفت إلى السلّة' },
  emptyToast: { fr: 'Ajoutez d’abord une pièce à votre sélection', ar: 'أضف قطعة إلى السلّة أولاً' },
  langSwitchLabel: { fr: 'Basculer en arabe', ar: 'التبديل إلى الفرنسية' },
};

export const CATEGORIES = [
  { id: 'all', label: { fr: 'Tout', ar: 'الكل' } },
  { id: 'femme', label: { fr: 'Femme', ar: 'نساء' } },
  { id: 'homme', label: { fr: 'Homme', ar: 'رجال' } },
  { id: 'capsule', label: { fr: 'Caftan & babouches', ar: 'قفطان وبلغة' } },
];

export const SIZES = {
  fr: ['S', 'M', 'L', 'XL', 'Sur-mesure'],
  ar: ['S', 'M', 'L', 'XL', 'على القياس'],
};

export const MARQUEE_ITEMS = [
  { fr: 'Sfifa et aakad à la main', ar: 'سفيفة وعقاد باليد' },
  { fr: 'Crêpe de soie, lin lavé, laine marocaine', ar: 'حرير وكتان وصوف مغربي' },
  { fr: 'Atelier dans la médina de Fès', ar: 'الورشة في مدينة فاس' },
  { fr: 'Livraison 48 h partout au Maroc', ar: 'التوصيل في 48 ساعة لكل المغرب' },
  { fr: 'Paiement à la livraison', ar: 'الدفع عند التوصيل' },
  { fr: 'Tailles S à XL et sur-mesure', ar: 'المقاسات من S إلى XL' },
];

/* ============================================================================
   HERO — 3 PIÈCES PHARES (diaporama plein écran)
   ========================================================================== */
export const HERO_SLIDES = [
  {
    productId: 'caftan-safran',
    kicker: { fr: 'Caftan · Velours de soie', ar: 'قفطان · مخمل الحرير' },
    titleA: { fr: 'Velours de soie,', ar: 'مخمل الزعفران،' },
    titleB: { fr: 'brodé <em>main</em>.', ar: 'مطرّز <em>باليد</em>.' },
    text: {
      fr: 'Velours de soie, broderie maâlem dorée, ceinture tressée assortie.',
      ar: 'مخمل حرير، تطريز المعلّم بخيط ذهبي، ومضمة مضفورة من نفس القماش.',
    },
  },
  {
    productId: 'djellaba-femme',
    kicker: { fr: 'Femme · Crêpe de soie', ar: 'نساء · كريب الحرير' },
    titleA: { fr: 'Bleu,', ar: 'أزرق ماجوريل،' },
    titleB: { fr: 'cousu <em>à Fès</em>.', ar: 'مخيط <em>في فاس</em>.' },
    text: {
      fr: 'Crêpe de soie, sfifa dorée, aakad noués un par un. Tailles S à XL.',
      ar: 'كريب حرير، سفيفة ذهبية، وعقاد مربوطة واحداً واحداً. المقاسات من S إلى XL.',
    },
  },
  {
    productId: 'djellaba-homme',
    kicker: { fr: 'Homme · Laine marocaine', ar: 'رجال · صوف مغربي' },
    titleA: { fr: 'Cèdre,', ar: 'أرز ملكي،' },
    titleB: { fr: 'laine <em>marocaine</em>.', ar: 'صوف <em>مغربي</em>.' },
    text: {
      fr: 'Laine marocaine peignée, coupe droite, couture main discrète.',
      ar: 'صوف مغربي ممشط، قصة مستقيمة، وخياطة يد مخفية.',
    },
  },
];

/* ============================================================================
   SECTION « MATIÈRE » (scène épinglée sur desktop)
   ========================================================================== */
export const MATIERE = {
  image: 'images/caftan-safran.jpg',
  alt: {
    fr: 'Caftan Velours Safran porté devant une arche : broderie maâlem dorée sur velours et ceinture tressée',
    ar: 'قفطان مخمل الزعفران أمام قوس: تطريز المعلّم بالذهبي على المخمل ومضمة مضفورة',
  },
  words: [
    { a: { fr: 'Le tissu', ar: 'القماش' }, b: { fr: 'd’abord.', ar: 'أولاً.' } },
    { a: { fr: 'La sfifa', ar: 'السفيفة' }, b: { fr: 'à la main.', ar: 'باليد.' } },
    { a: { fr: 'Le détail', ar: 'التفصيل' }, b: { fr: 'qui tient.', ar: 'الذي يبقى.' } },
  ],
  wordAt: [0, 0.34, 0.68],
  callouts: [
    {
      id: 'sfifa',
      label: { fr: 'Sfifa dorée', ar: 'سفيفة ذهبية' },
      title: { fr: 'Sfifa et aakad', ar: 'السفيفة والعقاد' },
      text: {
        fr: 'Galon doré et boutons noués à l’aiguille, un par un, dans la médina de Fès.',
        ar: 'شريط ذهبي وعقاد مربوطة بالإبرة، واحداً واحداً، في مدينة فاس.',
      },
      x: 60,
      y: 35,
      side: 'right',
      at: 0.06,
    },
    {
      id: 'broderie',
      label: { fr: 'Broderie main', ar: 'تطريز يد' },
      title: { fr: 'Broderie maâlem', ar: 'تطريز المعلّم' },
      text: {
        fr: 'Motifs brodés main sur velours. Aucun motif passé à la machine.',
        ar: 'نقوش مطرّزة باليد على المخمل. لا تطريز آلي.',
      },
      x: 47,
      y: 53,
      side: 'left',
      at: 0.14,
    },
    {
      id: 'tissu',
      label: { fr: 'Velours de soie', ar: 'مخمل الحرير' },
      title: { fr: 'Velours doublé', ar: 'مخمل مبطّن' },
      text: {
        fr: 'Velours de soie léger, doublé. Tombé souple, porté du matin au soir.',
        ar: 'مخمل حرير خفيف ومبطّن. ينسدل بالراحة، من الصباح حتى الليل.',
      },
      x: 39,
      y: 71,
      side: 'left',
      at: 0.22,
    },
    {
      id: 'coupe',
      label: { fr: 'Coupe droite', ar: 'قصة مستقيمة' },
      title: { fr: 'Ceinture tressée', ar: 'مضمة مضفورة' },
      text: {
        fr: 'Taille marquée par une ceinture tressée assortie, manches longues.',
        ar: 'الخصر مشدود بمضمة مضفورة من نفس القماش، وأكمام طويلة.',
      },
      x: 61,
      y: 86,
      side: 'right',
      at: 0.3,
    },
  ],
};

/* ============================================================================
   PLANCHE — dessin à l'encre sous la photo produit (section « planche »)
   ========================================================================== */
export const PLATE = {
  eyebrow: { fr: 'Planche 01 · La pièce', ar: 'لوحة 01 · القطعة' },
  titleA: { fr: 'Le dessin', ar: 'الرسم' },
  titleB: { fr: 'sous la photo', ar: 'تحت الصورة' },
  text: {
    fr: 'Djellaba Majorelle en crêpe de soie. Sfifa dorée, quatre aakad noués un à un, broderie du col au poignet. Déplacez le pointeur sur la photo pour découvrir la planche d’atelier.',
    ar: 'جلابة ماجوريل بكريب الحرير. سفيفة ذهبية، أربعة عقاد مربوطة واحداً واحداً، وتطريز من الرقبة حتى الكُمّ. حرّك المؤشر على الصورة لتكتشف لوحة الورشة.',
  },
  hintFine: { fr: 'Déplacez le pointeur sur la photo', ar: 'حرّك المؤشر على الصورة' },
  hintTouch: { fr: 'Touchez la photo pour voir le dessin', ar: 'المس الصورة لعرض الرسم' },
  toggleOn: { fr: 'Voir le dessin à l’encre', ar: 'عرض الرسم بالحبر' },
  toggleOff: { fr: 'Revoir la photo', ar: 'إرجاع الصورة' },
  captionA: { fr: 'Planche 01 · Djellaba Majorelle, crêpe de soie', ar: 'لوحة 01 · جلابة ماجوريل، كريب الحرير' },
  captionB: { fr: '42 h de travail en moyenne', ar: '42 ساعة خدمة في المعدل' },
  alt: {
    fr: 'Djellaba Majorelle bleue portée sous une arche : sfifa dorée, aakad et broderie au col',
    ar: 'جلابة ماجوريل زرقاء تحت قوس: سفيفة ذهبية، عقاد وتطريز في الرقبة',
  },
  meta: [
    { k: { fr: 'Étoffe', ar: 'القماش' }, v: { fr: 'Crêpe de soie bleu Majorelle', ar: 'كريب حرير أزرق ماجوريل' } },
    { k: { fr: 'Finitions', ar: 'التشطيب' }, v: { fr: 'Sfifa dorée, 4 aakad noués main', ar: 'سفيفة ذهبية، 4 عقاد مربوطة باليد' } },
    { k: { fr: 'Broderie', ar: 'التطريز' }, v: { fr: 'Col, plastron, poignets', ar: 'الرقبة، الصدر، الكُمّين' } },
    { k: { fr: 'Tailles', ar: 'المقاسات' }, v: { fr: 'S, M, L, XL, sur-mesure', ar: 'S، M، L، XL، وعلى القياس' } },
  ],
};

/* ============================================================================
   ATELIER — OUVERTURE AU PAYSAGE À L'ENCRE + 3 ÉTAPES
   ========================================================================== */
export const INK_INTRO = {
  eyebrow: { fr: 'L’atelier · Fès', ar: 'الورشة · فاس' },
  titleA: { fr: 'De la matière', ar: 'من القماش' },
  joiner: { fr: 'à la ', ar: 'حتى ' },
  titleB: { fr: 'pièce finie', ar: 'القطعة النهائية' },
  replay: { fr: 'Rejouer le dessin', ar: 'عاود الرسم' },
  note: { fr: 'Fès, médina · vue de l’atelier', ar: 'فاس، المدينة العتيقة · من الورشة' },
};

export const STEPS = [
  {
    number: '01',
    title: { fr: 'Le tissu', ar: 'القماش' },
    text: {
      fr: 'Crêpe de soie pour les femmes, lin lavé pour l’été, laine marocaine peignée pour l’hiver. Trois matières, choisies pour respirer et durer.',
      ar: 'كريب الحرير للنساء، كتان مغسول للصيف، وصوف مغربي ممشط للشتاء. ثلاث مواد، مختارة للتدوم والبقاء.',
    },
    image: 'images/fabrics.jpg',
    alt: {
      fr: 'Coupons de lin terre cuite, crêpe ivoire et bleu Majorelle avec galons sfifa et boutons aakad sur pierre',
      ar: 'قطع كتان بلون الطين، كريب عاجي وأزرق ماجوريل مع شرايط سفيفة وعقاد على الحجر',
    },
    facts: [
      { value: '3', numeric: 3, suffix: '', label: { fr: 'matières : soie, lin, laine', ar: 'مواد: حرير، كتان، صوف' } },
      { value: '100', numeric: 100, suffix: '%', label: { fr: 'tissus nobles, doublés ou peignés', ar: 'أقمشة أصلية، مبطّنة أو ممشطة' } },
    ],
  },
  {
    number: '02',
    title: { fr: 'La sfifa', ar: 'السفيفة' },
    text: {
      fr: 'Chaque galon est tressé et chaque bouton noué à l’aiguille. Une pièce brodée demande 42 heures de travail en moyenne.',
      ar: 'كل شريط يُضفَر وكل عقادة تُربَط بالإبرة. القطعة المطرّزة تتطلب 42 ساعة عمل في المعدل.',
    },
    image: 'images/atelier.jpg',
    alt: {
      fr: 'Maâlem cousant un galon sfifa doré sur un tissu bleu dans l’atelier de Fès',
      ar: 'معلّم يخيط شريط سفيفة ذهبي على قماش أزرق في ورشة فاس',
    },
    facts: [
      { value: '42', numeric: 42, suffix: { fr: ' h', ar: ' ساعة' }, label: { fr: 'de travail par pièce brodée', ar: 'خدمة لكل قطعة مطرّزة' } },
      { value: '18', numeric: 18, suffix: '', label: { fr: 'artisans et maâlems partenaires', ar: 'صانع ومعلّم شريك معنا' } },
    ],
  },
  {
    number: '03',
    title: { fr: 'La coupe', ar: 'القصّة' },
    text: {
      fr: 'Coupes droites, manches longues, tombé net. Chaque pièce est contrôlée avant l’envoi et livrée en 48 h partout au Maroc.',
      ar: 'قِصاص مستقيمة، أكمام طويلة، وسقوط أنيق. تُفحَص كل قطعة قبل الإرسال، وتصل في 48 ساعة إلى كل المغرب.',
    },
    image: 'images/djellaba-sable.jpg',
    alt: {
      fr: 'Homme portant la djellaba Sable de Marrakech en lin pur devant une porte en bois',
      ar: 'رجل يرتدي جلابة رملية من الكتان الصافي أمام باب خشبي',
    },
    facts: [
      { value: '48', numeric: 48, suffix: { fr: ' h', ar: ' ساعة' }, label: { fr: 'de livraison partout au Maroc', ar: 'التوصيل لكل المغرب' } },
      { value: '4', numeric: 4, suffix: '', label: { fr: 'pièces au catalogue, tailles S à XL', ar: 'قطع في الكتالوج، المقاسات من S إلى XL' } },
    ],
  },
];

/* ============================================================================
   SECTIONS — titres et textes fixes
   ========================================================================== */
export const SECTIONS = {
  collection: {
    eyebrow: { fr: 'La collection', ar: 'المجموعة' },
    heading: { fr: 'Quatre pièces,<br /><em>trois matières</em>', ar: 'أربع قطع،<br /><em>ثلاث مواد</em>' },
    lead: {
      fr: 'Prix en dirhams. Tailles S à XL, sur-mesure sur demande. Chaque pièce est contrôlée avant l’envoi.',
      ar: 'الأسعار بالدرهم. المقاسات من S إلى XL، وعلى القياس عند الطلب. تُفحَص كل قطعة قبل الإرسال.',
    },
  },
  matiere: {
    eyebrow: { fr: 'La matière', ar: 'المادة' },
  },
  reviews: {
    heading: { fr: 'Trois commandes,<br /><em>trois retours</em>', ar: 'ثلاث طلبات،<br /><em>ثلاث شهادات</em>' },
  },
  order: {
    eyebrow: { fr: 'Commande', ar: 'الطلب' },
    heading: { fr: 'Une pièce vous plaît&nbsp;?<br /><em>Un message suffit.</em>', ar: 'هل أعجبتك قطعة؟<br /><em>رسالة واحدة تكفي.</em>' },
    text: {
      fr: 'Pas de paiement en ligne. On répond du lundi au samedi, de 10 h à 19 h 30.',
      ar: 'لا دفع عبر الإنترنت. نجيب عن رسائلكم من الاثنين إلى السبت، من الساعة 10 صباحاً حتى 7:30 مساءً.',
    },
  },
  finale: {
    heading: { fr: 'Votre pièce<br /><em>vous attend</em>', ar: 'قطعتك<br /><em>بانتظارك</em>' },
    text: {
      fr: '14, Derb El Glaoui, médina de Fès. Livraison en 48 h partout au Maroc, paiement à la livraison.',
      ar: 'درب الكلاوي 14، مدينة فاس العتيقة. التوصيل في 48 ساعة إلى كل المغرب، والدفع عند التوصيل.',
    },
    note: {
      fr: 'Site de démonstration. Prix, photos et numéro WhatsApp fictifs.',
      ar: 'موقع تجريبي. الأثمنة والصور ورقم واتساب غير حقيقية.',
    },
    alt: {
      fr: 'Djellaba Nacre de Fès en crêpe ivoire portée devant une arche',
      ar: 'جلابة لؤلؤة فاس بكريب عاجي أمام قوس',
    },
  },
  footer: {
    boutique: { fr: 'La boutique', ar: 'المتجر' },
    contact: { fr: 'Contact (démo)', ar: 'التواصل (تجريبي)' },
    hours: { fr: 'Lun au sam · 10 h à 19 h 30', ar: 'من الاثنين إلى السبت · 10 صباحاً حتى 7:30 مساءً' },
    desc: {
      fr: 'Djellabas femme et homme, caftans et babouches. Coupés et cousus en petites séries dans la médina de Fès.',
      ar: 'جلابات للرجال والنساء، وقفاطين وبلاغات. تُقصّ وتُخاط بكميات صغيرة في مدينة فاس.',
    },
    rights: { fr: 'Marque fictive de démonstration', ar: 'علامة تجارية تجريبية' },
    made: { fr: 'Modèle vitrine conçu par', ar: 'موقع نموذجي من تصميم' },
    agency: { fr: 'Agence web', ar: 'وكالة ويب' },
    demo: { fr: 'Site de démonstration', ar: 'موقع تجريبي' },
  },
};

/* ============================================================================
   COMMANDE — 3 lignes numérotées
   ========================================================================== */
export const ORDER_STEPS = [
  {
    text: {
      fr: 'Envoyez le nom, la couleur et la taille sur WhatsApp.',
      ar: 'أرسل الاسم واللون والمقاس على واتساب.',
    },
  },
  {
    text: {
      fr: 'On confirme la disponibilité et l’adresse, par message ou par appel.',
      ar: 'نؤكّد لك التوفر والعنوان برسالة أو بمكالمة.',
    },
  },
  {
    text: {
      fr: 'La pièce part de Fès. Vous payez à la livraison.',
      ar: 'تُرسَل القطعة من فاس. تدفع عند التوصيل.',
    },
  },
];

/* ============================================================================
   TAGLINE — phrase révélée mot par mot au scroll + 3 usages
   ========================================================================== */
export const TAGLINE = {
  eyebrow: { fr: 'Notre façon', ar: 'طريقتنا' },
  html: {
    fr: 'Trois matières, <em>dix-huit artisans</em>, une pièce à la fois.',
    ar: 'ثلاث مواد، <em>وثمانية عشر صانعاً</em>، وقطعة واحدة في كل مرة.',
  },
  uses: [
    {
      title: { fr: 'Au bureau', ar: 'في العمل' },
      text: {
        fr: 'Nuit de Tanger en coton-lin, Argile d’Atlas en lin lavé. Coupe droite, tenue nette.',
        ar: 'ليل طنجة في قطن وكتان، وطين الأطلس في كتان مغسول. قصة مستقيمة ووقفة مرتبة.',
      },
    },
    {
      title: { fr: 'Le vendredi', ar: 'يوم الجمعة' },
      text: {
        fr: 'Olives de Meknès en mousseline doublée, Sable de Marrakech en lin pur.',
        ar: 'زيتون مكناس في موسلين مبطّن، ورمال مراكش في كتان صافي.',
      },
    },
    {
      title: { fr: 'Les fêtes', ar: 'الأعياد' },
      text: {
        fr: 'Nacre de Fès, Cèdre Royal, Caftan Velours Safran. Sur-mesure possible.',
        ar: 'لؤلؤة فاس، أرز ملكي، وقفطان مخمل الزعفران. وعلى المقاس عند الطلب.',
      },
    },
  ],
};

/* ============================================================================
   CATALOGUE DES PRODUITS
   Prix en dirhams, inchangés. Une seule couleur par produit : celle de la
   vraie photo. Pas de fausses teintes.
   ========================================================================== */
export const PRODUCTS = [
  {
    id: 'djellaba-femme',
    category: 'femme',
    name: { fr: 'Djellaba femme brodée', ar: 'جلابة نسائية مطرّزة' },
    shortDesc: { fr: 'Crêpe de soie, sfifa dorée, aakad noués un par un.', ar: 'كريب حرير، سفيفة ذهبية، وعقاد مربوطة واحداً واحداً.' },
    goodFor: { fr: 'mariages, fêtes de famille, bureau, journées chaudes', ar: 'الأعراس، أعياد العائلة، العمل، والأيام الحارّة' },
    longDesc: {
      fr: 'Djellabas femme en crêpe de soie, lin lavé, crêpe double face ou mousseline doublée. Sfifa et broderie cousues main à Fès. Coupe droite, manches longues. Tailles S à XL, sur-mesure sur demande.',
      ar: 'جلابات نسائية من كريب الحرير، الكتان المغسول، الكريب المزدوج أو الموسلين المبطّن. السفيفة والتطريز مخيطان باليد في فاس. قصة مستقيمة وأكمام طويلة. المقاسات من S إلى XL، وعلى القياس عند الطلب.',
    },
    price: 690,
    image: 'images/djellaba-majorelle.jpg',
    fabric: { fr: 'Crêpe de soie', ar: 'كريب الحرير' },
    variants: [
      {
        name: { fr: 'Bleu Majorelle', ar: 'أزرق ماجوريل' },
        hex: '#1E4E8C',
        image: 'images/djellaba-majorelle.jpg',
        price: 690,
        fabric: { fr: 'Crêpe de soie', ar: 'كريب الحرير' },
        shortDesc: { fr: 'Crêpe de soie, sfifa dorée, aakad noués un par un.', ar: 'كريب حرير، سفيفة ذهبية، وعقاد مربوطة واحداً واحداً.' },
      },
      {
        name: { fr: 'Terre cuite', ar: 'طين مشوي' },
        hex: '#C45A38',
        image: 'images/djellaba-argile.jpg',
        price: 540,
        fabric: { fr: 'Lin lavé', ar: 'كتان مغسول' },
        shortDesc: { fr: 'Lin lavé terre cuite, broderie r’bati ton sur ton.', ar: 'كتان مغسول بلون الطين، وتطريز ربطي من نفس اللون.' },
      },
      {
        name: { fr: 'Ivoire nacre', ar: 'عاجي لؤلؤي' },
        hex: '#EFE7DA',
        image: 'images/djellaba-nacre.jpg',
        price: 790,
        fabric: { fr: 'Crêpe double face', ar: 'كريب مزدوج الوجه' },
        shortDesc: { fr: 'Crêpe double face ivoire, galon champagne cousu main.', ar: 'كريب مزدوج الوجه عاجي، وشريط شامبانيا مخيط باليد.' },
      },
      {
        name: { fr: 'Vert olive', ar: 'أخضر زيتوني' },
        hex: '#6F7A5B',
        image: 'images/djellaba-olive.jpg',
        price: 620,
        fabric: { fr: 'Mousseline doublée', ar: 'موسلين مبطّن' },
        shortDesc: { fr: 'Mousseline doublée sauge, passementerie argent et or pâle.', ar: 'موسلين مبطّن أخضر ساج، وضفيرة فضة وذهب فاتح.' },
      },
    ],
  },
  {
    id: 'djellaba-homme',
    category: 'homme',
    name: { fr: 'Djellaba homme', ar: 'جلابة رجالية' },
    shortDesc: { fr: 'Laine marocaine peignée, coupe droite, couture main.', ar: 'صوف مغربي ممشط، قصة مستقيمة، وخياطة يد.' },
    goodFor: { fr: 'quotidien, prière, hiver, grandes occasions', ar: 'كل يوم، الصلاة، الشتاء، والمناسبات الكبيرة' },
    longDesc: {
      fr: 'Djellabas homme en laine marocaine peignée, coton-lin indigo ou lin pur. Coupe droite, capuche, couture main discrète. Tailles S à XL, sur-mesure sur demande.',
      ar: 'جلابات رجالية من الصوف المغربي الممشط، أو القطن والكتان النيلي، أو الكتان الصافي. قصة مستقيمة، كابوش، وخياطة يد مخفية. المقاسات من S إلى XL، وعلى القياس عند الطلب.',
    },
    price: 850,
    image: 'images/djellaba-cedre.jpg',
    fabric: { fr: 'Laine marocaine fine', ar: 'صوف مغربي رقيق' },
    variants: [
      {
        name: { fr: 'Bois de cèdre', ar: 'خشب الأرز' },
        hex: '#6E4730',
        image: 'images/djellaba-cedre.jpg',
        price: 850,
        fabric: { fr: 'Laine marocaine fine', ar: 'صوف مغربي رقيق' },
        shortDesc: { fr: 'Laine marocaine peignée, coupe droite, couture main.', ar: 'صوف مغربي ممشط، قصة مستقيمة، وخياطة يد.' },
      },
      {
        name: { fr: 'Indigo nuit', ar: 'نيلي ليلي' },
        hex: '#1B355B',
        image: 'images/djellaba-tanger.jpg',
        price: 490,
        fabric: { fr: 'Coton-lin peigné', ar: 'قطن وكتان ممشط' },
        shortDesc: { fr: 'Coton-lin indigo, sfifa ton sur ton.', ar: 'قطن وكتان نيلي، وسفيفة من نفس اللون.' },
      },
      {
        name: { fr: 'Sable chaud', ar: 'رملي دافئ' },
        hex: '#D8C4A3',
        image: 'images/djellaba-sable.jpg',
        price: 420,
        fabric: { fr: 'Lin pur léger', ar: 'كتان صافي خفيف' },
        shortDesc: { fr: 'Lin pur d’été, passementerie main ton sur ton.', ar: 'كتان صافي للصيف، وضفيرة يد من نفس اللون.' },
      },
    ],
  },
  {
    id: 'caftan-safran',
    category: 'capsule',
    name: { fr: 'Caftan safran', ar: 'قفطان زعفراني' },
    shortDesc: { fr: 'Velours de soie safran, broderie maâlem dorée.', ar: 'مخمل حرير زعفراني، وتطريز المعلّم بالذهبي.' },
    goodFor: { fr: 'henné, mariages, réceptions', ar: 'الحنة، الأعراس، والاستقبالات' },
    longDesc: { fr: 'Velours de soie couleur safran. Broderie maâlem dorée sur le plastron, les manches et le bas. Ceinture tressée assortie. Tailles S à XL, sur-mesure sur demande.', ar: 'مخمل حرير بلون الزعفران. تطريز المعلّم ذهبي على الصدر والأكمام والذيل. مضمة مضفورة من نفس القماش. المقاسات من S إلى XL، وعلى القياس عند الطلب.' },
    price: 1190,
    image: 'images/caftan-safran.jpg',
    fabric: { fr: 'Velours de soie', ar: 'مخمل الحرير' },
    variants: [{ name: { fr: 'Or safran', ar: 'ذهبي زعفراني' }, hex: '#C8963E', price: 1190, image: 'images/caftan-safran.jpg' }],
  },
  {
    id: 'babouche-fassi',
    category: 'capsule',
    name: { fr: 'Babouches en cuir', ar: 'بلغة جلد' },
    shortDesc: { fr: 'Cuir pleine fleur cousu main, semelle renforcée.', ar: 'جلد بكامل سماكته مخيط باليد، ونعل مقوى.' },
    goodFor: { fr: 'maison, mariages, avec un caftan ou une djellaba', ar: 'في البيت، الأعراس، مع قفطان أو جلابة' },
    longDesc: { fr: 'Cuir pleine fleur cousu main à Fès, broderie dorée sur le dessus, semelle renforcée. Tailles S à XL.', ar: 'جلد بكامل سماكته مخيط باليد في فاس، تطريز ذهبي على الأعلى، ونعل مقوى. المقاسات من S إلى XL.' },
    price: 350,
    image: 'images/babouche-fassi-card.jpg',
    fullImage: 'images/babouche-fassi.jpg',
    fabric: { fr: 'Cuir pleine fleur', ar: 'جلد بكامل سماكته' },
    variants: [{ name: { fr: 'Cognac cèdre', ar: 'كونياك بلون الأرز' }, hex: '#9A5A32', price: 350, image: 'images/babouche-fassi-card.jpg' }],
  },
];

export const REVIEWS = [
  {
    name: { fr: 'Salma Benjelloun', ar: 'سلمى بنجلون' },
    city: { fr: 'Casablanca', ar: 'الدار البيضاء' },
    product: { fr: 'Djellaba femme · Bleu Majorelle', ar: 'جلابة نسائية · أزرق ماجوريل' },
    rating: 5,
    quote: {
      fr: 'Reçue en 36 heures à Casablanca. La sfifa de près, c’est du travail propre.',
      ar: 'وصلتني في 36 ساعة إلى الدار البيضاء. السفيفة عن قرب عمل نظيف.',
    },
  },
  {
    name: { fr: 'Youssef El Amrani', ar: 'يوسف العماري' },
    city: { fr: 'Rabat', ar: 'الرباط' },
    product: { fr: 'Djellaba homme · Bois de cèdre', ar: 'جلابة رجالية · خشب الأرز' },
    rating: 5,
    quote: {
      fr: 'Laine légère, coupe droite. Commandé en XL, ma taille habituelle, elle tombe juste.',
      ar: 'صوف خفيف، قصة مستقيمة. طلبت XL، مقاسي المعتاد، وقفت كما أريد.',
    },
  },
  {
    name: { fr: 'Imane Tazi', ar: 'إيمان تازي' },
    city: { fr: 'Marrakech', ar: 'مراكش' },
    product: { fr: 'Djellaba homme · Sable chaud', ar: 'جلابة رجالية · رملي دافئ' },
    rating: 5,
    quote: {
      fr: 'La terre cuite est fidèle à la photo. Commande par WhatsApp, paiement à la livraison.',
      ar: 'لون الطين مطابق للصورة. طلبت عبر واتساب ودفعت عند التوصيل.',
    },
  },
];

export function formatPrice(amount) {
  const n = Number(amount).toLocaleString('fr-FR');
  return (getLang() === 'ar' ? `${n} د.م.` : `${n} DH`);
}

export function buildWhatsAppUrl(message) {
  return `https://wa.me/${BRAND.whatsappRaw}?text=${encodeURIComponent(message)}`;
}

