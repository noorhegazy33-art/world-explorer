// اللغات المتاحة: الكود، الاسم المعروض، لغة النطق، وحقل اسم الدولة في بيانات الخريطة
const LANGS = [
  { code: 'ar', label: 'العربية',  speech: 'ar-SA', nameField: 'NAME_AR' },
  { code: 'en', label: 'English',  speech: 'en-US', nameField: 'NAME_EN' },
  { code: 'fr', label: 'Français', speech: 'fr-FR', nameField: 'NAME_FR' },
  { code: 'es', label: 'Español',  speech: 'es-ES', nameField: 'NAME_ES' }
];

// نصوص الواجهة
const I18N = {
  ar: {
    title: 'مستكشف العالم',
    choose: 'اختر لغتك',
    namePlaceholder: 'اكتب اسمك',
    start: 'ابدأ الرحلة',
    enterName: 'من فضلك اكتب اسمك',
    greet: 'أهلاً بك يا {name}، اختر أي دولة من الكرة الأرضية.',
    hint: 'لف الكرة واضغط على أي دولة',
    landmarks: 'المعالم التاريخية',
    none: 'لا توجد معالم مضافة لهذه الدولة بعد.',
    listen: '🔊 استمع',
    stop: '⏹ إيقاف الصوت',
    settings: 'الإعدادات',
    language: 'اللغة',
    yourName: 'اسمك',
    close: 'إغلاق'
  },
  en: {
    title: 'World Explorer',
    choose: 'Choose your language',
    namePlaceholder: 'Enter your name',
    start: 'Start the journey',
    enterName: 'Please enter your name',
    greet: 'Welcome {name}! Choose any country on the globe.',
    hint: 'Rotate the globe and click on any country',
    landmarks: 'Historical landmarks',
    none: 'No landmarks have been added for this country yet.',
    listen: '🔊 Listen',
    stop: '⏹ Stop audio',
    settings: 'Settings',
    language: 'Language',
    yourName: 'Your name',
    close: 'Close'
  },
  fr: {
    title: 'Explorateur du Monde',
    choose: 'Choisissez votre langue',
    namePlaceholder: 'Écrivez votre nom',
    start: 'Commencer le voyage',
    enterName: 'Veuillez écrire votre nom',
    greet: 'Bienvenue {name} ! Choisissez un pays sur le globe.',
    hint: 'Faites tourner le globe et cliquez sur un pays',
    landmarks: 'Sites historiques',
    none: "Aucun site n'a encore été ajouté pour ce pays.",
    listen: '🔊 Écouter',
    stop: "⏹ Arrêter l'audio",
    settings: 'Paramètres',
    language: 'Langue',
    yourName: 'Votre nom',
    close: 'Fermer'
  },
  es: {
    title: 'Explorador del Mundo',
    choose: 'Elige tu idioma',
    namePlaceholder: 'Escribe tu nombre',
    start: 'Comenzar el viaje',
    enterName: 'Por favor, escribe tu nombre',
    greet: '¡Bienvenido {name}! Elige cualquier país del globo.',
    hint: 'Gira el globo y haz clic en un país',
    landmarks: 'Lugares históricos',
    none: 'Aún no hay lugares añadidos para este país.',
    listen: '🔊 Escuchar',
    stop: '⏹ Detener el audio',
    settings: 'Ajustes',
    language: 'Idioma',
    yourName: 'Tu nombre',
    close: 'Cerrar'
  }
};