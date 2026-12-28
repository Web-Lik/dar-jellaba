/* ============================================================================
   DAR JELLABA (دار الجلابة) — DONNÉES DE LA BOUTIQUE (AR / FR)
   ----------------------------------------------------------------------------
   Textes bilingues { fr, ar }.
   - Numéro des commandes produit : numéro de démonstration +212 600 000 000.
   - Numéro de la pastille agence Web Lik : +212 630 132 905 (pastille seulement).
   - Matières : décrites en mots généraux (tissu léger de bonne qualité,
     broderie fine). Aucune fibre précise ni origine de tissu n'est affirmée.
   - Livraison 40 DH partout au Maroc, tailles prêtes en 48 ساعة, échange 7 jours.
   ========================================================================== */

import { getLang } from './lang.js';

export const BRAND = {
  name: { fr: 'Dar Jellaba', ar: 'دار الجلابة' },
  tagline: {
    fr: 'Djellabas, caftans et babouches cousus main à Fès',
    ar: 'جلابات وقفاطين وبلغ مخيطة باليد في فاس',
  },
  city: { fr: 'Fès', ar: 'فاس' },
  address: {
    fr: 'Fès, Maroc',
    ar: 'فاس، المغرب',
  },
  email: 'bonjour@darjellaba.ma',
  // Numéro de démonstration pour les commandes produit (boutons « اطلب »)
  whatsappRaw: '212600000000',
  whatsappDisplay: '+212 600 000 000',
  isDemoNumber: true,
  // Numéro WhatsApp de Web Lik : utilisé UNIQUEMENT par la pastille agence
  agencyWhatsappRaw: '212630132905',
  agencyWhatsappDisplay: '+212 630 132 905',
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
  navOrder: { fr: 'Commander', ar: 'اطلب' },
  menu: { fr: 'Menu', ar: 'القائمة' },
  close: { fr: 'Fermer', ar: 'إغلاق' },
  decrease: { fr: 'Diminuer', ar: 'إنقاص' },
  increase: { fr: 'Augmenter', ar: 'زيادة' },
  switchLang: { fr: 'FR', ar: 'ع' },
  switchLangLong: { fr: 'Français', ar: 'العربية' },
  seeCollection: { fr: 'Voir la collection', ar: 'تصفّح المجموعة' },
  orderWhatsApp: { fr: 'Commander sur WhatsApp', ar: 'اطلب على واتساب' },
  prevPiece: { fr: 'Pièce précédente', ar: 'القطعة السابقة' },
  nextPiece: { fr: 'Pièce suivante', ar: 'القطعة التالية' },
  choosePiece: { fr: 'Choisir une pièce', ar: 'اختر قطعة' },
  heroGroup: { fr: 'Pièces phares', ar: 'قطع مميزة' },
  slideOf: { fr: 'sur', ar: 'من' },
  filterBy: { fr: 'Filtrer par catégorie', ar: 'رشّح حسب الفئة' },
  quickView: { fr: 'Voir la pièce', ar: 'عرض القطعة' },
  colorsFor: { fr: 'Couleurs pour', ar: 'ألوان' },
  colorLabel: { fr: 'Couleur', ar: 'اللون' },
  sizeLabel: { fr: 'Taille', ar: 'المقاس' },
  goodFor: { fr: 'Bon pour :', ar: 'صالحة لـ:' },
  order: { fr: 'Commander', ar: 'اطلب' },
  orderAria: { fr: 'sur WhatsApp', ar: 'على واتساب' },
  demoTop: { fr: 'Site de démonstration · prix et numéro fictifs', ar: 'موقع تجريبي · الأسعار والرقم غير حقيقية' },
  cardDelivery: {
    fr: 'Livraison 40 DH partout au Maroc · tailles prêtes en 48 h',
    ar: 'التوصيل 40 درهماً في كل المغرب · المقاسات الجاهزة في 48 ساعة',
  },
  sizeGuide: { fr: 'Guide des tailles (cm)', ar: 'دليل المقاسات (سم)' },
  sizeGuideNote: { fr: 'Mesures indicatives, en centimètres.', ar: 'قياسات إرشادية، بالسنتيمتر.' },
  guideDress: { fr: 'Djellabas et caftans', ar: 'الجلابات والقفاطين' },
  guideShoe: { fr: 'Babouches', ar: 'البلغة' },
  qtyLabel: { fr: 'Quantité', ar: 'الكمية' },
  policyDelivery: { fr: 'Livraison', ar: 'التوصيل' },
  policyExchange: { fr: 'Échange', ar: 'التبديل' },
  demoPill: { fr: 'Numéro de démonstration', ar: 'رقم تجريبي' },
  demoPillNote: { fr: 'Numéro de démonstration, pas une vraie ligne', ar: 'رقم تجريبي، ليس خطاً حقيقياً' },
  langSwitchLabel: { fr: 'Basculer en arabe', ar: 'التبديل إلى الفرنسية' },
  agencyLabel: { fr: 'Tu veux un site comme ça ?', ar: 'هل تريد موقعاً مثل هذا؟' },
};

export const AGENCY_MESSAGE = "Bonjour Web Lik, j'ai vu le site démo Dar Jellaba et je veux un site comme ça.";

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
  { fr: 'Tissu léger, broderie fine', ar: 'قماش خفيف وتطريز ناعم' },
  { fr: 'Atelier dans la médina de Fès', ar: 'الورشة في مدينة فاس' },
  { fr: 'Livraison 48 h pour les tailles prêtes', ar: 'التوصيل في 48 ساعة للمقاسات الجاهزة' },
  { fr: 'Paiement à la livraison', ar: 'الدفع عند التوصيل' },
  { fr: 'Tailles S à XL et sur-mesure', ar: 'المقاسات من S إلى XL' },
];

/* ============================================================================
   HERO — 3 PIÈCES PHARES (diaporama plein écran)
   ========================================================================== */
export const HERO_SLIDES = [
  {
    productId: 'caftan-safran',
    kicker: { fr: 'Caftan · Broderie fine', ar: 'قفطان · تطريز ناعم' },
    titleA: { fr: 'Safran,', ar: 'زعفراني،' },
    titleB: { fr: 'brodé <em>main</em>.', ar: 'مطرّز <em>باليد</em>.' },
    text: {
      fr: 'Tissu léger de bonne qualité, broderie fine dorée, ceinture tressée assortie.',
      ar: 'قماش خفيف جيّد، تطريز ناعم بخيط ذهبي، ومضمة مضفورة من نفس القماش.',
    },
  },
  {
    productId: 'djellaba-femme',
    kicker: { fr: 'Femme · Tissu léger', ar: 'نساء · قماش خفيف' },
    titleA: { fr: 'Bleu,', ar: 'أزرق ماجوريل،' },
    titleB: { fr: 'cousu <em>à Fès</em>.', ar: 'مخيط <em>في فاس</em>.' },
    text: {
      fr: 'Tissu léger de bonne qualité, sfifa dorée, aakad noués un par un. Tailles S à XL.',
      ar: 'قماش خفيف جيّد، سفيفة ذهبية، وعقاد مربوطة واحداً واحداً. المقاسات من S إلى XL.',
    },
  },
  {
    productId: 'djellaba-homme',
    kicker: { fr: 'Homme · Broderie fine', ar: 'رجال · تطريز ناعم' },
    titleA: { fr: 'Cèdre,', ar: 'أرز ملكي،' },
    titleB: { fr: 'tissu <em>léger</em>.', ar: 'قماش <em>خفيف</em>.' },
    text: {
      fr: 'Tissu léger de bonne qualité, coupe droite, couture main discrète.',
      ar: 'قماش خفيف جيّد، قصة مستقيمة، وخياطة يد مخفية.',
    },
  },
];

/* ============================================================================
   SECTION « MATIÈRE » (scène épinglée sur desktop)
   ========================================================================== */
export const MATIERE = {
  image: 'images/caftan-safran.jpg',
  alt: {
    fr: 'Caftan safran porté devant une arche : broderie fine dorée sur un tissu léger et ceinture tressée',
    ar: 'قفطان زعفراني أمام قوس: تطريز ناعم بالذهبي على قماش خفيف ومضمة مضفورة',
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
      title: { fr: 'Broderie fine', ar: 'تطريز ناعم' },
      text: {
        fr: 'Motifs brodés main sur le tissu. Aucun motif passé à la machine.',
        ar: 'نقوش مطرّزة باليد على القماش. لا تطريز آلي.',
      },
      x: 47,
      y: 53,
      side: 'left',
      at: 0.14,
    },
    {
      id: 'tissu',
      label: { fr: 'Tissu léger', ar: 'قماش خفيف' },
      title: { fr: 'Tissu doublé', ar: 'قماش مبطّن' },
      text: {
        fr: 'Tissu léger de bonne qualité, doublé. Tombé souple, porté du matin au soir.',
        ar: 'قماش خفيف جيّد ومبطّن. ينسدل بالراحة، من الصباح حتى الليل.',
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
    fr: 'Djellaba Majorelle en tissu léger. Sfifa dorée, quatre aakad noués un à un, broderie fine du col au poignet. Déplacez le pointeur sur la photo pour découvrir la planche d’atelier.',
    ar: 'جلابة ماجوريل بقماش خفيف. سفيفة ذهبية، أربعة عقاد مربوطة واحداً واحداً، وتطريز ناعم من الرقبة حتى الكُمّ. حرّك المؤشر على الصورة لتكتشف لوحة الورشة.',
  },
  hintFine: { fr: 'Déplacez le pointeur sur la photo', ar: 'حرّك المؤشر على الصورة' },
  hintTouch: { fr: 'Touchez la photo pour voir le dessin', ar: 'المس الصورة لعرض الرسم' },
  toggleOn: { fr: 'Voir le dessin à l’encre', ar: 'عرض الرسم بالحبر' },
  toggleOff: { fr: 'Revoir la photo', ar: 'العودة إلى الصورة' },
  captionA: { fr: 'Planche 01 · Djellaba Majorelle, tissu léger', ar: 'لوحة 01 · جلابة ماجوريل، قماش خفيف' },
  captionB: { fr: '42 h de travail en moyenne', ar: '42 ساعة عمل في المعدل' },
  alt: {
    fr: 'Djellaba Majorelle bleue portée sous une arche : sfifa dorée, aakad et broderie au col',
    ar: 'جلابة ماجوريل زرقاء تحت قوس: سفيفة ذهبية، عقاد وتطريز في الرقبة',
  },
  meta: [
    { k: { fr: 'Étoffe', ar: 'القماش' }, v: { fr: 'Tissu léger bleu Majorelle, broderie fine', ar: 'قماش خفيف أزرق ماجوريل، تطريز ناعم' } },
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
  replay: { fr: 'Rejouer le dessin', ar: 'إعادة الرسم' },
  note: { fr: 'Fès, médina · vue de l’atelier', ar: 'فاس، المدينة العتيقة · من الورشة' },
};

export const STEPS = [
  {
    number: '01',
    title: { fr: 'Le tissu', ar: 'القماش' },
    text: {
      fr: 'Un tissu léger de bonne qualité, avec une broderie fine. Choisi pour se porter du matin au soir.',
      ar: 'قماش خفيف جيّد مع تطريز ناعم. مختار ليُرتدى من الصباح حتى الليل.',
    },
    image: 'images/fabrics.jpg',
    alt: {
      fr: 'Coupons de tissu terre cuite, ivoire et bleu Majorelle avec galons sfifa et boutons aakad sur pierre',
      ar: 'قطع قماش بلون الطين، عاجي وأزرق ماجوريل مع شرائط سفيفة وعقاد على الحجر',
    },
    facts: [
      { value: '100', numeric: 100, suffix: '%', label: { fr: 'tissu léger, broderie fine', ar: 'قماش خفيف وتطريز ناعم' } },
    ],
  },
  {
    number: '02',
    title: { fr: 'La sfifa', ar: 'السفيفة' },
    text: {
      fr: 'Chaque galon est tressé et chaque bouton noué à l’aiguille. Une pièce brodée demande 42 heures de travail en moyenne.',
      ar: 'كل شريط يُضفَر وكل عقدة تُربَط بالإبرة. القطعة المطرّزة تتطلب 42 ساعة عمل في المعدل.',
    },
    image: 'images/atelier.jpg',
    alt: {
      fr: 'Maâlem cousant un galon sfifa doré sur un tissu bleu dans l’atelier de Fès',
      ar: 'معلّم يخيط شريط سفيفة ذهبي على قماش أزرق في ورشة فاس',
    },
    facts: [
      { value: '42', numeric: 42, suffix: { fr: ' h', ar: ' ساعة' }, label: { fr: 'de travail par pièce brodée', ar: 'عمل لكل قطعة مطرّزة' } },
      { value: '18', numeric: 18, suffix: '', label: { fr: 'artisans et maâlems partenaires', ar: 'صانع ومعلّم شريك معنا' } },
    ],
  },
  {
    number: '03',
    title: { fr: 'La coupe', ar: 'القصّة' },
    text: {
      fr: 'Coupes droites, manches longues, tombé net. Chaque pièce est contrôlée avant l’envoi et livrée en 48 h pour les tailles prêtes, partout au Maroc.',
      ar: 'قصّات مستقيمة، وأكمام طويلة، وانسدال أنيق. تُفحَص كل قطعة قبل الإرسال، وتصل في 48 ساعة للمقاسات الجاهزة إلى كل المغرب.',
    },
    image: 'images/djellaba-sable.jpg',
    alt: {
      fr: 'Homme portant la djellaba sable en tissu léger devant une porte en bois',
      ar: 'رجل يرتدي جلابة رملية بقماش خفيف أمام باب خشبي',
    },
    facts: [
      { value: '48', numeric: 48, suffix: { fr: ' h', ar: ' ساعة' }, label: { fr: 'de livraison pour les tailles prêtes', ar: 'التوصيل للمقاسات الجاهزة' } },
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
    heading: { fr: 'Quatre pièces,<br /><em>broderie fine</em>', ar: 'أربع قطع،<br /><em>تطريز ناعم</em>' },
    lead: {
      fr: 'Prix en dirhams. Tailles S à XL, sur-mesure sur demande. Chaque pièce est contrôlée avant l’envoi.',
      ar: 'الأسعار بالدرهم. المقاسات من S إلى XL، وعلى القياس عند الطلب. تُفحَص كل قطعة قبل الإرسال.',
    },
  },
  matiere: {
    eyebrow: { fr: 'La matière', ar: 'المادة' },
  },
  order: {
    eyebrow: { fr: 'Commande', ar: 'الطلب' },
    heading: { fr: 'Une pièce vous plaît&nbsp;?<br /><em>Un message suffit.</em>', ar: 'هل أعجبتك قطعة؟<br /><em>رسالة واحدة تكفي.</em>' },
    text: {
      fr: 'Pas de paiement en ligne. On répond du lundi au samedi, de 10 h à 19 h 30.',
      ar: 'لا دفع عبر الإنترنت. نجيب عن رسائلكم من الاثنين إلى السبت، من الساعة 10 صباحاً حتى السابعة والنصف مساءً.',
    },
  },
  finale: {
    heading: { fr: 'Votre pièce<br /><em>vous attend</em>', ar: 'قطعتك<br /><em>بانتظارك</em>' },
    text: {
      fr: 'Fès, Maroc. Livraison en 48 h pour les tailles prêtes partout au Maroc, paiement à la livraison.',
      ar: 'فاس، المغرب. التوصيل في 48 ساعة للمقاسات الجاهزة إلى كل المغرب، والدفع عند التوصيل.',
    },
    note: {
      fr: 'Site de démonstration. Prix, photos et numéro WhatsApp fictifs.',
      ar: 'موقع تجريبي. الأسعار والصور ورقم واتساب غير حقيقية.',
    },
    alt: {
      fr: 'Djellaba Nacre de Fès en tissu ivoire portée devant une arche',
      ar: 'جلابة لؤلؤة فاس بقماش عاجي أمام قوس',
    },
  },
  footer: {
    boutique: { fr: 'La boutique', ar: 'المتجر' },
    contact: { fr: 'Contact (démo)', ar: 'التواصل (تجريبي)' },
    hours: { fr: 'Lun au sam · 10 h à 19 h 30', ar: 'من الاثنين إلى السبت · من 10 صباحاً حتى السابعة والنصف مساءً' },
    desc: {
      fr: 'Djellabas femme et homme, caftans et babouches. Coupés et cousus en petites séries dans la médina de Fès.',
      ar: 'جلابات للرجال والنساء، وقفاطين وبلغ. تُقصّ وتُخاط بكميات صغيرة في مدينة فاس.',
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
      fr: 'La pièce part de Fès. Vous payez à la livraison : 40 DH partout au Maroc.',
      ar: 'تُرسَل القطعة من فاس. تدفع عند التوصيل: 40 درهماً في كل المغرب.',
    },
  },
];

/* ============================================================================
   TAGLINE — phrase révélée mot par mot au scroll + 3 usages
   ========================================================================== */
export const TAGLINE = {
  eyebrow: { fr: 'Le tissu', ar: 'القماش' },
  html: {
    fr: 'Le tissu de <em>nos pièces</em>.',
    ar: 'قماش <em>قطعنا</em>.',
  },
  uses: [
    {
      title: { fr: 'Le tissu', ar: 'القماش' },
      text: {
        fr: 'Un tissu léger, de bonne qualité, au tombé souple. Agréable à porter du matin au soir.',
        ar: 'قماش خفيف جيّد ينسدل بنعومة. مريح يُرتدى من الصباح حتى الليل.',
      },
    },
    {
      title: { fr: 'La broderie', ar: 'التطريز' },
      text: {
        fr: 'Une broderie fine, faite main : sfifa dorée au col et aux poignets, aakad noués un par un.',
        ar: 'تطريز ناعم مصنوع باليد: سفيفة ذهبية عند الرقبة والكُمّين، وعقاد مربوطة واحداً واحداً.',
      },
    },
    {
      title: { fr: 'La finition', ar: 'التشطيب' },
      text: {
        fr: 'Coupe droite, manches longues, coutures contrôlées avant l’envoi.',
        ar: 'قصة مستقيمة، أكمام طويلة، وخياطة تُفحَص قبل الإرسال.',
      },
    },
  ],
};

/* Tissu général des djellabas et caftans (aucune fibre précise affirmée) */
const SOFT_FABRIC = { fr: 'Tissu léger de bonne qualité, broderie fine', ar: 'قماش خفيف جيّد وتطريز ناعم' };

/* ============================================================================
   CATALOGUE DES PRODUITS
   Prix en dirhams. Une seule couleur par produit : celle de la vraie photo.
   ========================================================================== */
export const PRODUCTS = [
  {
    id: 'djellaba-femme',
    category: 'femme',
    name: { fr: 'Djellaba femme brodée', ar: 'جلابة نسائية مطرّزة' },
    shortDesc: { fr: 'Tissu léger, broderie fine, sfifa dorée et aakad noués main.', ar: 'قماش خفيف، تطريز ناعم، سفيفة ذهبية وعقاد مربوطة باليد.' },
    goodFor: { fr: 'mariages, fêtes de famille, bureau, journées chaudes', ar: 'الأعراس، أعياد العائلة، العمل، والأيام الحارّة' },
    longDesc: {
      fr: 'Djellaba femme en tissu léger de bonne qualité, doublé, avec une broderie fine. Sfifa et broderie cousues main à Fès. Coupe droite, manches longues. Tailles S à XL, sur-mesure sur demande.',
      ar: 'جلابة نسائية من قماش خفيف جيّد ومبطّن، مع تطريز ناعم. السفيفة والتطريز مخيطان باليد في فاس. قصة مستقيمة وأكمام طويلة. المقاسات من S إلى XL، وعلى القياس عند الطلب.',
    },
    price: 690,
    image: 'images/djellaba-majorelle.jpg',
    fabric: SOFT_FABRIC,
    variants: [
      {
        name: { fr: 'Bleu Majorelle', ar: 'أزرق ماجوريل' },
        hex: '#1E4E8C',
        image: 'images/djellaba-majorelle.jpg',
        price: 690,
        fabric: SOFT_FABRIC,
        shortDesc: { fr: 'Tissu léger bleu Majorelle, broderie fine, sfifa dorée et aakad noués main.', ar: 'قماش خفيف أزرق ماجوريل، تطريز ناعم، سفيفة ذهبية وعقاد مربوطة باليد.' },
      },
      {
        name: { fr: 'Terre cuite', ar: 'طين مشوي' },
        hex: '#C45A38',
        image: 'images/djellaba-argile.jpg',
        price: 540,
        fabric: SOFT_FABRIC,
        shortDesc: { fr: 'Tissu léger terre cuite, broderie fine ton sur ton.', ar: 'قماش خفيف بلون الطين، وتطريز ناعم من نفس اللون.' },
      },
      {
        name: { fr: 'Ivoire nacre', ar: 'عاجي لؤلؤي' },
        hex: '#EFE7DA',
        image: 'images/djellaba-nacre.jpg',
        price: 790,
        fabric: SOFT_FABRIC,
        shortDesc: { fr: 'Tissu léger ivoire, broderie fine et galon champagne cousu main.', ar: 'قماش خفيف عاجي، تطريز ناعم وشريط شامبانيا مخيط باليد.' },
      },
      {
        name: { fr: 'Vert olive', ar: 'أخضر زيتوني' },
        hex: '#6F7A5B',
        image: 'images/djellaba-olive.jpg',
        price: 620,
        fabric: SOFT_FABRIC,
        shortDesc: { fr: 'Tissu léger vert sauge, broderie fine et passementerie argent et or pâle.', ar: 'قماش خفيف أخضر ساج، تطريز ناعم، وضفيرة فضة وذهب فاتح.' },
      },
    ],
  },
  {
    id: 'djellaba-homme',
    category: 'homme',
    name: { fr: 'Djellaba homme', ar: 'جلابة رجالية' },
    shortDesc: { fr: 'Tissu léger, coupe droite, couture main.', ar: 'قماش خفيف، قصة مستقيمة، وخياطة يد.' },
    goodFor: { fr: 'quotidien, prière, hiver, grandes occasions', ar: 'كل يوم، الصلاة، الشتاء، والمناسبات الكبيرة' },
    longDesc: {
      fr: 'Djellaba homme en tissu léger de bonne qualité. Coupe droite, capuche, couture main discrète. Tailles S à XL, sur-mesure sur demande.',
      ar: 'جلابة رجالية من قماش خفيف جيّد. قصة مستقيمة، وقلنسوة، وخياطة يد مخفية. المقاسات من S إلى XL، وعلى القياس عند الطلب.',
    },
    price: 850,
    image: 'images/djellaba-cedre.jpg',
    fabric: SOFT_FABRIC,
    variants: [
      {
        name: { fr: 'Bois de cèdre', ar: 'خشب الأرز' },
        hex: '#6E4730',
        image: 'images/djellaba-cedre.jpg',
        price: 850,
        fabric: SOFT_FABRIC,
        shortDesc: { fr: 'Tissu léger bois de cèdre, coupe droite, couture main.', ar: 'قماش خفيف بلون خشب الأرز، قصة مستقيمة، وخياطة يد.' },
      },
      {
        name: { fr: 'Indigo nuit', ar: 'نيلي ليلي' },
        hex: '#1B355B',
        image: 'images/djellaba-tanger.jpg',
        price: 490,
        fabric: SOFT_FABRIC,
        shortDesc: { fr: 'Tissu léger indigo, sfifa ton sur ton.', ar: 'قماش خفيف نيلي، وسفيفة من نفس اللون.' },
      },
      {
        name: { fr: 'Sable chaud', ar: 'رملي دافئ' },
        hex: '#D8C4A3',
        image: 'images/djellaba-sable.jpg',
        price: 420,
        fabric: SOFT_FABRIC,
        shortDesc: { fr: 'Tissu léger couleur sable, passementerie main ton sur ton.', ar: 'قماش خفيف بلون الرمل، وضفيرة يد من نفس اللون.' },
      },
    ],
  },
  {
    id: 'caftan-safran',
    category: 'capsule',
    name: { fr: 'Caftan safran', ar: 'قفطان زعفراني' },
    shortDesc: { fr: 'Tissu léger safran, broderie fine dorée.', ar: 'قماش خفيف زعفراني، وتطريز ناعم بالذهبي.' },
    goodFor: { fr: 'henné, mariages, réceptions', ar: 'الحنة، الأعراس، والاستقبالات' },
    longDesc: {
      fr: 'Caftan en tissu léger couleur safran. Broderie fine dorée sur le plastron, les manches et le bas. Ceinture tressée assortie. Tailles S à XL, sur-mesure sur demande.',
      ar: 'قفطان من قماش خفيف بلون الزعفران. تطريز ناعم ذهبي على الصدر والأكمام وأسفل القطعة. مضمة مضفورة من نفس القماش. المقاسات من S إلى XL، وعلى القياس عند الطلب.',
    },
    price: 1190,
    image: 'images/caftan-safran.jpg',
    fabric: SOFT_FABRIC,
    variants: [{ name: { fr: 'Or safran', ar: 'ذهبي زعفراني' }, hex: '#C8963E', price: 1190, image: 'images/caftan-safran.jpg', fabric: SOFT_FABRIC }],
  },
  {
    id: 'babouche-fassi',
    category: 'capsule',
    name: { fr: 'Babouches en cuir', ar: 'بلغة جلد' },
    shortDesc: { fr: 'Cuir naturel cousu main, broderie dorée, semelle renforcée.', ar: 'جلد طبيعي مخيط باليد، تطريز ذهبي، ونعل مقوى.' },
    goodFor: { fr: 'maison, mariages, avec un caftan ou une djellaba', ar: 'في البيت، الأعراس، مع قفطان أو جلابة' },
    longDesc: {
      fr: 'Babouches en cuir naturel cousues main à Fès, broderie fine dorée sur le dessus, semelle renforcée. Tailles S à XL.',
      ar: 'بلغة من جلد طبيعي مخيطة باليد في فاس، تطريز ناعم ذهبي على الأعلى، ونعل مقوى. المقاسات من S إلى XL.',
    },
    price: 350,
    image: 'images/babouche-fassi-card.jpg',
    fullImage: 'images/babouche-fassi.jpg',
    fabric: { fr: 'Cuir naturel', ar: 'جلد طبيعي' },
    variants: [{ name: { fr: 'Cognac cèdre', ar: 'كونياك بلون الأرز' }, hex: '#9A5A32', price: 350, image: 'images/babouche-fassi-card.jpg' }],
  },
];

/* ============================================================================
   INFORMATIONS DE COMMANDE — frais, échange, délai
   ========================================================================== */
export const POLICY = {
  deliveryFee: {
    fr: 'Frais de livraison : 40 DH partout au Maroc.',
    ar: 'مصاريف التوصيل: 40 درهماً في كل المغرب.',
  },
  exchange: {
    fr: 'Échange sous 7 jours après la livraison, si la pièce n’a pas été portée et garde son emballage.',
    ar: 'التبديل خلال 7 أيام بعد التوصيل، إذا لم تُلبس القطعة وبقيت في تغليفها.',
  },
  readySizes: {
    fr: 'Tailles prêtes : livraison en 48 h.',
    ar: 'المقاسات الجاهزة: التوصيل في 48 ساعة.',
  },
};

/* ============================================================================
   GUIDE DES TAILLES — mesures en centimètres
   ========================================================================== */
export const SIZE_CHART = {
  garment: {
    head: [
      { fr: 'Taille', ar: 'المقاس' },
      { fr: 'Poitrine (cm)', ar: 'الصدر (سم)' },
      { fr: 'Longueur (cm)', ar: 'الطول (سم)' },
    ],
    rows: [
      ['S', '88–92', '132'],
      ['M', '96–100', '136'],
      ['L', '104–108', '140'],
      ['XL', '112–118', '146'],
    ],
  },
  shoe: {
    head: [
      { fr: 'Taille', ar: 'المقاس' },
      { fr: 'Pointure', ar: 'النمرة' },
      { fr: 'Pied (cm)', ar: 'القدم (سم)' },
    ],
    rows: [
      ['S', '37–38', '24'],
      ['M', '39–40', '25.5'],
      ['L', '41–42', '27'],
      ['XL', '43–44', '28.5'],
    ],
  },
};

export function formatPrice(amount) {
  const n = Number(amount).toLocaleString('fr-FR');
  return (getLang() === 'ar' ? `${n} د.م.` : `${n} DH`);
}

/* Lien WhatsApp des commandes produit : numéro de démonstration uniquement. */
export function buildWhatsAppUrl(message) {
  return `https://wa.me/${BRAND.whatsappRaw}?text=${encodeURIComponent(message)}`;
}

/* Message WhatsApp pour une pièce (carte ou fiche produit). */
export function productOrderMessage(product, variant, { size, qty } = {}) {
  const lang = getLang();
  const name = product.name[lang] ?? product.name.fr;
  const vname = variant.name[lang] ?? variant.name.fr;
  const price = formatPrice(variant.price ?? product.price);
  if (lang === 'ar') {
    const lines = [`السلام عليكم ${BRAND.name.ar}، أريد طلب: ${name} — ${vname} (${price})`];
    if (size) lines.push(`المقاس: ${size}`);
    if (qty && qty > 1) lines.push(`الكمية: ${qty}`);
    lines.push('الدفع عند التوصيل.');
    return lines.join('\n');
  }
  const lines = [`Bonjour ${BRAND.name.fr}, je veux commander : ${name} — ${vname} (${price})`];
  if (size) lines.push(`Taille : ${size}`);
  if (qty && qty > 1) lines.push(`Quantité : ${qty}`);
  lines.push('Paiement à la livraison.');
  return lines.join('\n');
}
