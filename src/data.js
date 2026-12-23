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
  seeCollection: { fr: 'Voir la collection', ar: 'شوف المجموعة' },
  orderWhatsApp: { fr: 'Commander sur WhatsApp', ar: 'اطلب على واتساب' },
  seePieces: { fr: 'Voir les pièces', ar: 'شوف القطع' },
  prevPiece: { fr: 'Pièce précédente', ar: 'القطعة اللي قبل' },
  nextPiece: { fr: 'Pièce suivante', ar: 'القطعة اللي من بعد' },
  choosePiece: { fr: 'Choisir une pièce', ar: 'اختار قطعة' },
  heroGroup: { fr: 'Pièces phares', ar: 'قطع مميزة' },
  slideOf: { fr: 'sur', ar: 'من' },
  scrollCollection: { fr: 'Descendre vers la collection', ar: 'نزل للمجموعة' },
  railHint: { fr: 'Défilez pour parcourir', ar: 'اكتشف المزيد' },
  filterBy: { fr: 'Filtrer par catégorie', ar: 'رشّح حسب الفئة' },
  quickView: { fr: 'Voir la pièce', ar: 'شوف القطعة' },
  openModal: { fr: 'Voir', ar: 'شوف' },
  colorsFor: { fr: 'Couleurs pour', ar: 'ألوان' },
  colorLabel: { fr: 'Couleur', ar: 'اللون' },
  chooseColor: { fr: 'Choisissez la couleur', ar: 'اختار اللون' },
  sizeLabel: { fr: 'Taille', ar: 'المقاس' },
  goodFor: { fr: 'Bon pour :', ar: 'صالحة لـ:' },
  addLabel: { fr: 'Ajouter à ma sélection', ar: 'زيد للسلة' },
  addAria: { fr: 'Ajouter', ar: 'زيد' },
  addToSelectionAria: { fr: 'à ma sélection', ar: 'للسلة' },
  order: { fr: 'Commander', ar: 'اطلب' },
  orderAria: { fr: 'sur WhatsApp', ar: 'على واتساب' },
  ratingOf: { fr: 'étoiles sur 5', ar: 'من 5 في التقييم' },
  bagAria: { fr: 'Ouvrir ma sélection', ar: 'افتح سليكتي' },
  drawerTitle: { fr: 'Ma sélection', ar: 'سليكتي' },
  drawerEmpty: { fr: 'Votre sélection est vide.', ar: 'السلة خاوية.' },
  goCollection: { fr: 'Voir la collection', ar: 'شوف المجموعة' },
  total: { fr: 'Total estimé', ar: 'المجموع التقريبي' },
  nameField: { fr: 'Votre nom (optionnel)', ar: 'السمية (اختياري)' },
  cityField: { fr: 'Ville (ex. Casablanca)', ar: 'المدينة (مثلا كازا)' },
  sendOrder: { fr: 'Envoyer la commande WhatsApp', ar: 'صيفط الطلب على واتساب' },
  remove: { fr: 'Retirer', ar: 'حيّد' },
  decrease: { fr: 'Diminuer', ar: 'نقّص' },
  increase: { fr: 'Augmenter', ar: 'زيد' },
  demoPill: { fr: 'Numéro démo', ar: 'رقم تجريبي' },
  addedToast: { fr: 'ajoutée à la sélection', ar: 'تزادت للسلة' },
  emptyToast: { fr: 'Ajoutez d’abord une pièce à votre sélection', ar: 'زيد شي قطعة للسلة أولاً' },
  langSwitchLabel: { fr: 'التبديل إلى العربية', ar: 'Basculer en français' },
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
  { fr: 'Crêpe de soie, lin lavé, laine marocaine', ar: 'حرير وكتانوصوف مغربي' },
  { fr: 'Atelier dans la médina de Fès', ar: 'الورشة في مدينة فاس' },
  { fr: 'Livraison 48 h partout au Maroc', ar: 'التوصيل في 48 ساعة لكل المغرب' },
  { fr: 'Paiement à la livraison', ar: 'الخلاص منين توصلك' },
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
    productId: 'djellaba-majorelle',
    kicker: { fr: 'Femme · Crêpe de soie', ar: 'نساء · كريب الحرير' },
    titleA: { fr: 'Bleu,', ar: 'أزرق ماجوريل،' },
    titleB: { fr: 'cousu <em>à Fès</em>.', ar: 'مخيط <em>في فاس</em>.' },
    text: {
      fr: 'Crêpe de soie, sfifa dorée, aakad noués un par un. Tailles S à XL.',
      ar: 'كريب حرير، سفيفة ذهبية، وعقاد مربوطة وحدة وحدة. المقاسات من S إلى XL.',
    },
  },
  {
    productId: 'djellaba-cedre',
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
    ar: 'قفطان مخمل الزعفران قدام قوس: تطريز المعلّم بالذهبي على المخمل ومضمة مضفورة',
  },
  words: [
    { a: { fr: 'Le tissu', ar: 'القماش' }, b: { fr: 'd’abord.', ar: 'أولاً.' } },
    { a: { fr: 'La sfifa', ar: 'السفيفة' }, b: { fr: 'à la main.', ar: 'باليد.' } },
    { a: { fr: 'Le détail', ar: 'التفصيل' }, b: { fr: 'qui tient.', ar: 'اللي يبقى.' } },
  ],
  wordAt: [0, 0.34, 0.68],
  callouts: [
    {
      id: 'sfifa',
      label: { fr: 'Sfifa dorée', ar: 'سفيفة ذهبية' },
      title: { fr: 'Sfifa et aakad', ar: 'السفيفة والعقاد' },
      text: {
        fr: 'Galon doré et boutons noués à l’aiguille, un par un, dans la médina de Fès.',
        ar: 'شريط ذهبي وعقاد مربوطة بالإبرة، وحدة وحدة، في مدينة فاس.',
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
        ar: 'نقوش مطرزة باليد على المخمل. حتى نقش ما دخل الماكينة.',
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
    ar: 'جلابة ماجوريل بكريب الحرير. سفيفة ذهبية، أربعة عقاد مربوطة وحدة وحدة، وتطريز من الرقبة حتى الكُمّ. دوز يدك على الصورة باش تكتشف لوحة الورشة.',
  },
  hintFine: { fr: 'Déplacez le pointeur sur la photo', ar: 'دوز المؤشر على الصورة' },
  hintTouch: { fr: 'Touchez la photo pour voir le dessin', ar: 'مس الصورة باش تشوف الرسم' },
  toggleOn: { fr: 'Voir le dessin à l’encre', ar: 'شوف الرسم بالحبر' },
  toggleOff: { fr: 'Revoir la photo', ar: 'رجّع الصورة' },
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
      ar: 'كريب الحرير للنساء، كتان مغسول للصيف، وصوف مغربي ممشط للشتا. ثلاث مواد، مختارة للتدوم والبقاء.',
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
      ar: 'كل شريط كيتضفّر وكل عقادة كتربط بالإبرة. القطعة المطرّزة كتطلب 42 ساعة خدمة في المعدل.',
    },
    image: 'images/atelier.jpg',
    alt: {
      fr: 'Maâlem cousant un galon sfifa doré sur un tissu bleu dans l’atelier de Fès',
      ar: 'معلّم كيخيط شريط سفيفة ذهبي على قماش أزرق في ورشة فاس',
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
      ar: 'قِصاص مستقيمة، أكمام طويلة، ووقفة نقية. كل قطعة كتتفحص قبل الإرسال، وكتوصل في 48 ساعة لكل المغرب.',
    },
    image: 'images/djellaba-sable.jpg',
    alt: {
      fr: 'Homme portant la djellaba Sable de Marrakech en lin pur devant une porte en bois',
      ar: 'راجل لابس جلابة رمال مراكش بالكتان الصافي قدام باب من الخشب',
    },
    facts: [
      { value: '48', numeric: 48, suffix: ' h', label: { fr: 'de livraison partout au Maroc', ar: 'ساعة التوصيل لكل المغرب' } },
      { value: '9', numeric: 9, suffix: '', label: { fr: 'modèles au catalogue, tailles S à XL', ar: 'موديل في الكاطالوگ، المقاسات من S إلى XL' } },
    ],
  },
];

/* ============================================================================
   SECTIONS — titres et textes fixes
   ========================================================================== */
export const SECTIONS = {
  collection: {
    eyebrow: { fr: 'La collection', ar: 'المجموعة' },
    heading: { fr: 'Neuf pièces,<br /><em>trois matières</em>', ar: 'تسع قطع،<br /><em>ثلاث مواد</em>' },
    lead: {
      fr: 'Prix en dirhams. Tailles S à XL, sur-mesure sur demande. Chaque pièce est contrôlée avant l’envoi.',
      ar: 'الأثمنة بالدرهم. المقاسات من S إلى XL، وعلى القياس على الطلب. كل قطعة كتتفحص قبل الإرسال.',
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
    heading: { fr: 'Une pièce vous plaît&nbsp;?<br /><em>Un message suffit.</em>', ar: 'عجبتك قطعة؟<br /><em>بس ميساج كافي.</em>' },
    text: {
      fr: 'Pas de paiement en ligne. On répond du lundi au samedi, de 10 h à 19 h 30.',
      ar: 'بلا خلاص أونلاين. كنجاوبو من الاثنين للسبت، من 10 صباحاً حتى 7 ونص ديال الليل.',
    },
  },
  finale: {
    heading: { fr: 'Votre pièce<br /><em>vous attend</em>', ar: 'القطعة ديالك<br /><em>كتعيّط ليك</em>' },
    text: {
      fr: '14, Derb El Glaoui, médina de Fès. Livraison en 48 h partout au Maroc, paiement à la livraison.',
      ar: 'درب الكلاوي 14، مدينة فاس العتيقة. التوصيل في 48 ساعة لكل المغرب، والخلاص منين توصلك.',
    },
    note: {
      fr: 'Site de démonstration. Prix, photos et numéro WhatsApp fictifs.',
      ar: 'موقع تجريبي. الأثمنة والصور ورقم واتساب غير حقيقية.',
    },
    alt: {
      fr: 'Djellaba Nacre de Fès en crêpe ivoire portée devant une arche',
      ar: 'جلابة لؤلؤة فاس بكريب عاجي قدام قوس',
    },
  },
  footer: {
    boutique: { fr: 'La boutique', ar: 'الدكان' },
    contact: { fr: 'Contact (démo)', ar: 'التواصل (تجريبي)' },
    hours: { fr: 'Lun au sam · 10 h à 19 h 30', ar: 'من الاثنين للسبت · 10 صباحاً حتى 7 ونص' },
    desc: {
      fr: 'Djellabas femme et homme, caftans et babouches. Coupés et cousus en petites séries dans la médina de Fès.',
      ar: 'جلابات للرجال والنساء، قفاطين وبلاغات. مقصوصة ومخيطة بدُفع صغيرة في مدينة فاس.',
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
      ar: 'صيفط السمية، اللون، والمقاس على واتساب.',
    },
  },
  {
    text: {
      fr: 'On confirme la disponibilité et l’adresse, par message ou par appel.',
      ar: 'كنأكدو ليك التوفر والعنوان، بميساج أو بالتصليطة.',
    },
  },
  {
    text: {
      fr: 'La pièce part de Fès. Vous payez à la livraison.',
      ar: 'القطعة كتخرج من فاس. كتخلص منين توصلك.',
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
    ar: 'ثلاث مواد، <em>ثمانية عشر صانع</em>، وقطعة وحدة كل مرة.',
  },
  uses: [
    {
      title: { fr: 'Au bureau', ar: 'في الخدمة' },
      text: {
        fr: 'Nuit de Tanger en coton-lin, Argile d’Atlas en lin lavé. Coupe droite, tenue nette.',
        ar: 'ليل طنجة في قطن وكتان، وطين الأطلس في كتان مغسول. قصة مستقيمة ووقفة مرتبة.',
      },
    },
    {
      title: { fr: 'Le vendredi', ar: 'نهار الجمعة' },
      text: {
        fr: 'Olives de Meknès en mousseline doublée, Sable de Marrakech en lin pur.',
        ar: 'زيتون مكناس في موسلين مبطّن، ورمال مراكش في كتان صافي.',
      },
    },
    {
      title: { fr: 'Les fêtes', ar: 'الأعياد' },
      text: {
        fr: 'Nacre de Fès, Cèdre Royal, Caftan Velours Safran. Sur-mesure possible.',
        ar: 'لؤلؤة فاس، أرز ملكي، وقفطان مخمل الزعفران. وعلى القياس إذا بغيتي.',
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
    id: 'djellaba-majorelle',
    category: 'femme',
    name: { fr: 'Djellaba bleu nuit', ar: 'جلابة ليل ازرق' },
    shortDesc: {
      fr: 'Crêpe de soie, sfifa dorée, aakad noués un par un.',
      ar: 'كريب حرير، سفيفة ذهبية، وعقاد مربوطة وحدة وحدة.',
    },
    goodFor: { fr: 'mariages, fêtes de famille, soirées', ar: 'الأعراس، أعياد العايلة، والسهرات' },
    longDesc: {
      fr: 'Crêpe de soie bleu Majorelle. Sfifa dorée et aakad noués à la main dans l’atelier de Fès. Coupe droite, manches longues. Tailles S à XL, sur-mesure sur demande.',
      ar: 'كريب حرير أزرق ماجوريل. سفيفة ذهبية وعقاد مربوطة باليد في ورشة فاس. قصة مستقيمة وأكمام طويلة. المقاسات من S إلى XL، وعلى القياس على الطلب.',
    },
    price: 690,
    badge: { fr: 'Coup de cœur', ar: 'خيار القلب' },
    image: 'images/djellaba-majorelle.jpg',
    fabric: { fr: 'Crêpe de soie', ar: 'كريب الحرير' },
    variants: [{ name: { fr: 'Bleu Majorelle', ar: 'أزرق ماجوريل' }, hex: '#1E4E8C' }],
  },
  {
    id: 'djellaba-argile',
    category: 'femme',
    name: { fr: 'Djellaba beige', ar: 'جلابة بيج' },
    shortDesc: {
      fr: 'Lin lavé terre cuite, broderie r’bati ton sur ton.',
      ar: 'كتان مغسول بلون الطين، وتطريز ربطي من نفس اللون.',
    },
    goodFor: { fr: 'journées chaudes, bureau, déjeuners en famille', ar: 'الأيام السخونة، الخدمة، والغدا مع العايلة' },
    longDesc: {
      fr: 'Lin lavé terre cuite. Broderie r’bati ton sur ton le long du col et des poignets. Capuche structurée, manches longues. Tailles S à XL.',
      ar: 'كتان مغسول بلون الطين. تطريز ربطي من نفس اللون على الرقبة والكُمّين. كابوش مرتّب وأكمام طويلة. المقاسات من S إلى XL.',
    },
    price: 540,
    badge: { fr: 'Nouveau', ar: 'جديد' },
    image: 'images/djellaba-argile.jpg',
    fabric: { fr: 'Lin lavé', ar: 'كتان مغسول' },
    variants: [{ name: { fr: 'Terre cuite', ar: 'طين مشوي' }, hex: '#C45A38' }],
  },
  {
    id: 'djellaba-nacre',
    category: 'femme',
    name: { fr: 'Djellaba blanche', ar: 'جلابة بيضاء' },
    shortDesc: {
      fr: 'Crêpe double face ivoire, galon champagne cousu main.',
      ar: 'كريب مزدوج الوجه عاجي، وشريط شامبانيا مخيط باليد.',
    },
    goodFor: { fr: 'fiançailles, Aïd, cérémonies intimes', ar: 'الخطوبة، العيد، والحفالات الصغيرة' },
    longDesc: {
      fr: 'Crêpe double face ivoire. Galon champagne cousu point par point, manches légèrement évasées. Tailles S à XL.',
      ar: 'كريب مزدوج الوجه عاجي. شريط شامبانيا مخيط نقطة بنقطة، وأكمام شوية واسعة. المقاسات من S إلى XL.',
    },
    price: 790,
    badge: null,
    image: 'images/djellaba-nacre.jpg',
    fabric: { fr: 'Crêpe double face', ar: 'كريب مزدوج الوجه' },
    variants: [{ name: { fr: 'Ivoire nacre', ar: 'عاجي لؤلؤي' }, hex: '#EFE7DA' }],
  },
  {
    id: 'djellaba-olive',
    category: 'femme',
    name: { fr: 'Djellaba verte', ar: 'جلابة خضراء' },
    shortDesc: {
      fr: 'Mousseline doublée sauge, passementerie argent et or pâle.',
      ar: 'موسلين مبطّن أخضر ساج، وضفيرة فضة ودهب فاتح.',
    },
    goodFor: { fr: 'sorties de jour, visites, printemps', ar: 'الخرجات النهارية، الزيارات، والربيع' },
    longDesc: {
      fr: 'Mousseline doublée vert sauge. Doublure satinée, passementerie argent et or pâle au col et aux poignets. Tailles S à XL.',
      ar: 'موسلين مبطّن أخضر ساج. بطانة ساتان، وضفيرة فضة ودهب فاتح على الرقبة والكُمّين. المقاسات من S إلى XL.',
    },
    price: 620,
    badge: null,
    image: 'images/djellaba-olive.jpg',
    fabric: { fr: 'Mousseline doublée', ar: 'موسلين مبطّن' },
    variants: [{ name: { fr: 'Vert olive', ar: 'أخضر زيتوني' }, hex: '#6F7A5B' }],
  },  {
    id: 'djellaba-cedre',
    category: 'homme',
    name: { fr: 'Djellaba noire', ar: 'جلابة سوداء' },
    shortDesc: { fr: 'Laine marocaine peignée, coupe droite, couture main.', ar: 'صوف مغربي ممشط، قصة مستقيمة، وخياطة يد.' },
    goodFor: { fr: 'soirées fraîches, hiver, grandes occasions', ar: 'الليالي الباردة، الشتا، والمناسبات الكبيرة' },
    longDesc: { fr: 'Laine marocaine peignée, brun cèdre. Coupe droite, capuche, couture main discrète au col et aux poignets. Tailles S à XL.', ar: 'صوف مغربي ممشط بلون الأرز. قصة مستقيمة، كابوش، وخياطة يد مخفية على الرقبة والكُمّين. المقاسات من S إلى XL.' },
    price: 850,
    badge: { fr: 'Édition limitée', ar: 'إصدار محدود' },
    image: 'images/djellaba-cedre.jpg',
    fabric: { fr: 'Laine marocaine fine', ar: 'صوف مغربي رقيق' },
    variants: [{ name: { fr: 'Bois de cèdre', ar: 'خشب الأرز' }, hex: '#6E4730' }],
  },
  {
    id: 'djellaba-tanger',
    category: 'homme',
    name: { fr: 'Djellaba bleu clair', ar: 'جلابة زرقاء فاتحة' },
    shortDesc: { fr: 'Coton-lin indigo, sfifa ton sur ton.', ar: 'قطن وكتان نيلي، وسفيفة من نفس اللون.' },
    goodFor: { fr: 'quotidien, prière, réunions de famille', ar: 'كل يوم، الصلاة، وجلسات العايلة' },
    longDesc: { fr: 'Coton-lin peigné indigo. Col tenu, tombé net, sfifa discrète ton sur ton. Tailles S à XL.', ar: 'قطن وكتان ممشط نيلي. رقبة مرتبة، وقفة نقية، وسفيفة من نفس اللون. المقاسات من S إلى XL.' },
    price: 490,
    badge: null,
    image: 'images/djellaba-tanger.jpg',
    fabric: { fr: 'Coton-lin peigné', ar: 'قطن وكتان ممشط' },
    variants: [{ name: { fr: 'Indigo nuit', ar: 'نيلي ليلي' }, hex: '#1B355B' }],
  },
  {
    id: 'djellaba-sable',
    category: 'homme',
    name: { fr: 'Djellaba sable', ar: 'جلابة رملية' },
    shortDesc: { fr: 'Lin pur d’été, passementerie main ton sur ton.', ar: 'كتان صافي للصيف، وضفيرة يد من نفس اللون.' },
    goodFor: { fr: 'été, vacances, journées ensoleillées', ar: 'الصيف، العطلة، والأيام المشمسة' },
    longDesc: { fr: 'Lin pur léger, sable chaud. Passementerie main ton sur ton, manches longues, capuche. Tailles S à XL.', ar: 'كتان صافي خفيف بلون الرمل. ضفيرة يد من نفس اللون، أكمام طويلة، وكابوش. المقاسات من S إلى XL.' },
    price: 420,
    badge: { fr: 'Nouveau', ar: 'جديد' },
    image: 'images/djellaba-sable.jpg',
    fabric: { fr: 'Lin pur léger', ar: 'كتان صافي خفيف' },
    variants: [{ name: { fr: 'Sable chaud', ar: 'رملي دافئ' }, hex: '#D8C4A3' }],
  },
  {
    id: 'caftan-safran',
    category: 'capsule',
    name: { fr: 'Caftan bordeaux', ar: 'قفطان بوردو' },
    shortDesc: { fr: 'Velours de soie safran, broderie maâlem dorée.', ar: 'مخمل حرير زعفراني، وتطريز المعلّم بالذهبي.' },
    goodFor: { fr: 'henné, mariages, réceptions', ar: 'الحنة، الأعراس، والاستقبالات' },
    longDesc: { fr: 'Velours de soie couleur safran. Broderie maâlem dorée sur le plastron, les manches et le bas. Ceinture tressée assortie. Tailles S à XL, sur-mesure sur demande.', ar: 'مخمل حرير بلون الزعفران. تطريز المعلّم ذهبي على الصدر والأكمام والذيل. مضمة مضفورة من نفس القماش. المقاسات من S إلى XL، وعلى القياس على الطلب.' },
    price: 1190,
    badge: { fr: 'Pièce signature', ar: 'قطعة التوقيع' },
    image: 'images/caftan-safran.jpg',
    fabric: { fr: 'Velours de soie', ar: 'مخمل الحرير' },
    variants: [{ name: { fr: 'Or safran', ar: 'ذهبي زعفراني' }, hex: '#C8963E' }],
  },
  {
    id: 'babouche-fassi',
    category: 'capsule',
    name: { fr: 'Babouches en cuir', ar: 'بلغة جلد' },
    shortDesc: { fr: 'Cuir pleine fleur cousu main, semelle renforcée.', ar: 'جلد بكامل سماكته مخيط باليد، ونعل مقوى.' },
    goodFor: { fr: 'maison, mariages, avec un caftan ou une djellaba', ar: 'في البيت، الأعراس، مع قفطان أو جلابة' },
    longDesc: { fr: 'Cuir pleine fleur cousu main à Fès, broderie dorée sur le dessus, semelle renforcée. Tailles S à XL.', ar: 'جلد بكامل سماكته مخيط باليد في فاس، تطريز ذهبي على الأعلى، ونعل مقوى. المقاسات من S إلى XL.' },
    price: 350,
    badge: null,
    image: 'images/babouche-fassi-card.jpg',
    fullImage: 'images/babouche-fassi.jpg',
    fabric: { fr: 'Cuir pleine fleur', ar: 'جلد بكامل سماكته' },
    variants: [{ name: { fr: 'Cognac cèdre', ar: 'كونياك بلون الأرز' }, hex: '#9A5A32' }],
  },
];

export const REVIEWS = [
  {
    name: { fr: 'Salma Benjelloun', ar: 'سلمى بنجلون' },
    city: { fr: 'Casablanca', ar: 'كازابلانكا' },
    product: { fr: 'Djellaba bleue', ar: 'جلابة زرقاء' },
    rating: 5,
    quote: {
      fr: 'Reçue en 36 heures à Casablanca. La sfifa de près, c’est du travail propre.',
      ar: 'وصّلتني في 36 ساعة كازابلانكا. السفيفة عن قرب، هي خدمة نظيفة.',
    },
  },
  {
    name: { fr: 'Youssef El Amrani', ar: 'يوسف العماري' },
    city: { fr: 'Rabat', ar: 'الرباط' },
    product: { fr: 'Djellaba noire', ar: 'جلابة سوداء' },
    rating: 5,
    quote: {
      fr: 'Laine légère, coupe droite. Commandé en XL, ma taille habituelle, elle tombe juste.',
      ar: 'صوف خفيف، قصة مستقيمة. طلبت XL، مقاسي المعتاد، وقفت كما أريد.',
    },
  },
  {
    name: { fr: 'Imane Tazi', ar: 'إيمان تازي' },
    city: { fr: 'Marrakech', ar: 'مراكش' },
    product: { fr: 'Djellaba sable', ar: 'جلابة رملية' },
    rating: 5,
    quote: {
      fr: 'La terre cuite est fidèle à la photo. Commande par WhatsApp, paiement à la livraison.',
      ar: 'لون الطين مطابق للصورة. الطلب على واتساب، والخلاص منين توصلك.',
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

