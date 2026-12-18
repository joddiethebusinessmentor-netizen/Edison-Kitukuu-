export type AppLang =
  | 'sw'
  | 'en'
  | 'fr'
  | 'rw'
  | 'rn'
  | 'so'
  | 'am'
  | 'ar'
  | 'pt'
  | 'de'
  | 'es';

export interface CountryOption {
  code: string;
  flag: string;
  name: string;
  lang: AppLang;
}

// 7 East African Community countries
export const COUNTRIES: CountryOption[] = [
  { code: 'TZ', flag: '🇹🇿', name: 'Tanzania', lang: 'sw' },
  { code: 'KE', flag: '🇰🇪', name: 'Kenya', lang: 'sw' },
  { code: 'UG', flag: '🇺🇬', name: 'Uganda', lang: 'en' },
  { code: 'RW', flag: '🇷🇼', name: 'Rwanda', lang: 'rw' },
  { code: 'BI', flag: '🇧🇮', name: 'Burundi', lang: 'rn' },
  { code: 'SS', flag: '🇸🇸', name: 'South Sudan', lang: 'en' },
  { code: 'CD', flag: '🇨🇩', name: 'DR Congo (RDC)', lang: 'fr' },
];

export function getLangForCountry(countryName: string): AppLang {
  const found = COUNTRIES.find((c) => c.name === countryName);
  return found ? found.lang : 'sw';
}

export interface Translations {
  dir: 'ltr' | 'rtl';
  welcomeTagline: string;
  selectCountryLabel: string;
  selectCountryPlaceholder: string;
  enterNameLabel: string;
  enterNamePlaceholder: string;
  enterButton: string;
  errMissingCountry: string;
  errMissingName: string;
  createAccountBtn: string;
  openAccountBtn: string;
  downloadAppBtn: string;
  downloadingAppBtn: string;
  joinWhatsAppGroupBtn: string;
  contactAgentWhatsAppBtn: string;
  contactNormalCallBtn: string;
  customerService247: string;
  customerServiceTitle: string;
  customerServiceSub: string;
  helloPrefix: string;
  balanceLabel: string;
  withdrawalTitle: string;
  withdrawalMeaning: string;
  withdrawalSub: string;
  currentBalanceTitle: string;
  currentBalanceMeaning: string;
  netProfitTitle: string;
  netProfitMeaning: string;
  hideBalanceLabel: string;
  showBalanceLabel: string;
  hideNetProfitLabel: string;
  showNetProfitLabel: string;
  startPostingBtn: string;
  commentsMenuBtn: string;
  changeCountryBtn: string;
  seeDetailsBtn: string;
  marketPriceLabel: string;
  productSpecsTitle: string;
  mainHeadline: string;
  yourPayoutLabel: string;
  postBtn: string;
  postedBtn: string;
  postingWord: string;
  congratsWord: string;
  postedOnFormat: (productName: string, networkName: string) => string;
  paidAmountFormat: (amountFormatted: string) => string;
  withdrawalDeniedMessage: (userName: string) => string;
  createAccountMessage: (userName: string) => string;
  commentsTitle: string;
  commentPlaceholder: string;
  sendCommentBtn: string;
  justNow: string;
  likeLabel: string;
  // Withdrawal modal
  withdrawTitle: string;
  txHistoryBtn: string;
  phoneNumberLabel: string;
  withdrawAmountLabel: string;
  minWithdrawHint: string;
  minWithdrawError: string;
  invalidPhoneError: string;
  sendMoneyBtn: string;
  processingLabel: string;
  withdrawUnrecognizedMsg: string;
  openAccountCta: string;
  noTransactionsYet: string;
  txDateLabel: string;
  txTimeLabel: string;
  txCodeLabel: string;
  // PWA guide
  pwaInstallTitle: string;
  pwaIosStep1: string;
  pwaIosStep2: string;
  pwaAndroidStep1: string;
  pwaAndroidStep2: string;
  okBtn: string;
}

const SW_TRANSLATIONS: Translations = {
  dir: 'ltr',
  welcomeTagline:
    'Post bidhaa za FRUSAHUB kwenye mitandao ya kijamii na ulipwe pesa taslimu kila siku!',
  selectCountryLabel: 'Chagua Nchi Yako (Afrika Mashariki)',
  selectCountryPlaceholder: '-- Chagua Nchi Yako --',
  enterNameLabel: 'Andika Jina Lako',
  enterNamePlaceholder: 'Mfano: Juma Bakari',
  enterButton: 'Ingia Sasa',
  errMissingCountry: 'Tafadhali chagua nchi yako kwanza.',
  errMissingName: 'Tafadhali andika jina lako ili kuendelea.',
  createAccountBtn: 'Fungua Akaunti',
  openAccountBtn: 'FUNGUA AKAUNTI',
  downloadAppBtn: 'Download App',
  downloadingAppBtn: 'Inapakua...',
  joinWhatsAppGroupBtn: 'Jiunge na Channel yetu ya WhatsApp',
  contactAgentWhatsAppBtn: 'Wasiliana na wakala WhatsApp',
  contactNormalCallBtn: 'Wasiliana nasi kawaida',
  customerService247: 'Huduma kwa wateja 24/7',
  customerServiceTitle: 'Huduma kwa Wateja',
  customerServiceSub: 'Wasiliana nasi WhatsApp, piga simu kawaida au jiunge na Channel yetu',
  helloPrefix: 'Habari',
  balanceLabel: 'Salio Lako',
  withdrawalTitle: 'Toa Pesa',
  withdrawalMeaning: 'Toa Pesa',
  withdrawalSub: 'Hamisha salio',
  currentBalanceTitle: 'Salio Lako',
  currentBalanceMeaning: 'Salio la Sasa',
  netProfitTitle: 'Net Profit',
  netProfitMeaning: 'Faida Halisi',
  hideBalanceLabel: 'Ficha salio lako',
  showBalanceLabel: 'Onyesha salio lako',
  hideNetProfitLabel: 'Ficha net profit',
  showNetProfitLabel: 'Onyesha net profit',
  startPostingBtn: 'Anza Kupost',
  commentsMenuBtn: 'Maoni / Meseji',
  changeCountryBtn: 'Badili Nchi / Lugha',
  seeDetailsBtn: 'Angalia Maelezo',
  marketPriceLabel: 'Bei ya Bidhaa Sokoni',
  productSpecsTitle: 'Sifa za Bidhaa',
  mainHeadline: 'FRUSAHUB - Soko la kimataifa la bidhaa',
  yourPayoutLabel: 'Malipo yako',
  postBtn: 'POST',
  postedBtn: 'POSTED',
  postingWord: 'INAPOST',
  congratsWord: 'Hongera!',
  postedOnFormat: (product, net) => `${product} imepostiwa kwenye ${net} sasa`,
  paidAmountFormat: (amt) => `Umelipwa +TZS ${amt}`,
  withdrawalDeniedMessage: (name) =>
    `Habari ${name}, huwezi kutoa pesa kwa sababu bado huna akaunti. Fungua akaunti kwa ada ya TZS 15,500 malipo ya mara moja tu.`,
  createAccountMessage: (name) =>
    `Habari ${name}, fungua akaunti yako kwa ada ya TZS 15500 tu.`,
  commentsTitle: 'Maoni ya Watumiaji',
  commentPlaceholder: 'Andika maoni yako hapa...',
  sendCommentBtn: 'Tuma',
  justNow: 'Sasa hivi',
  likeLabel: 'Penda',
  withdrawTitle: 'Toa Pesa',
  txHistoryBtn: 'Kumbukumbu ya Miamala',
  phoneNumberLabel: 'Namba ya simu',
  withdrawAmountLabel: 'Kiasi cha kutoa',
  minWithdrawHint: 'Kianzie TZS 5,000',
  minWithdrawError: 'Kiasi cha chini ni TZS 5,000',
  invalidPhoneError: 'Weka namba ya simu sahihi.',
  sendMoneyBtn: 'Tuma Pesa',
  processingLabel: 'Inachakata...',
  withdrawUnrecognizedMsg:
    'Dear customer mfumo wetu wa malipo umeshindwa kuitambua namba yako fungua akaunti kwanza ili uweze kutoa pesa zako ada ya kufungua akaunti ni TZS 15500 tu',
  openAccountCta: 'Fungua Akaunti',
  noTransactionsYet: 'Hakuna miamala bado',
  txDateLabel: 'Tarehe',
  txTimeLabel: 'Muda',
  txCodeLabel: 'Code ya muamala',
  pwaInstallTitle: 'Download FRUSAHUB App',
  pwaIosStep1: 'Gusa kitufe cha Share chini ya Safari.',
  pwaIosStep2: 'Chagua Add to Home Screen kisha Add.',
  pwaAndroidStep1: 'Gusa alama ya menyu (⋮) juu kulia kwenye browser (Chrome).',
  pwaAndroidStep2: 'Chagua Install app au Add to Home screen.',
  okBtn: 'Sawa',
};

const EN_TRANSLATIONS: Translations = {
  dir: 'ltr',
  welcomeTagline:
    'Post FRUSAHUB products on social media and get paid cash every single day!',
  selectCountryLabel: 'Select Your Country (East Africa)',
  selectCountryPlaceholder: '-- Select Your Country --',
  enterNameLabel: 'Enter Your Name',
  enterNamePlaceholder: 'Example: Daniel Kato',
  enterButton: 'Enter Now',
  errMissingCountry: 'Please select your country first.',
  errMissingName: 'Please enter your name to continue.',
  createAccountBtn: 'Open Account',
  openAccountBtn: 'OPEN ACCOUNT',
  downloadAppBtn: 'Download App',
  downloadingAppBtn: 'Downloading...',
  joinWhatsAppGroupBtn: 'Join our WhatsApp Channel',
  contactAgentWhatsAppBtn: 'Contact Agent on WhatsApp',
  contactNormalCallBtn: 'Wasiliana nasi kawaida (Call)',
  customerService247: 'Customer Service 24/7',
  customerServiceTitle: 'Customer Service',
  customerServiceSub: 'Chat on WhatsApp, call us directly, or join our official Channel',
  helloPrefix: 'Hello',
  balanceLabel: 'Your Balance',
  withdrawalTitle: 'Withdraw',
  withdrawalMeaning: 'Withdraw',
  withdrawalSub: 'Transfer balance',
  currentBalanceTitle: 'Your Balance',
  currentBalanceMeaning: 'Available Balance',
  netProfitTitle: 'Net Profit',
  netProfitMeaning: 'Net Profit',
  hideBalanceLabel: 'Hide balance',
  showBalanceLabel: 'Show balance',
  hideNetProfitLabel: 'Hide net profit',
  showNetProfitLabel: 'Show net profit',
  startPostingBtn: 'Start Posting',
  commentsMenuBtn: 'Comments / Messages',
  changeCountryBtn: 'Change Country / Language',
  seeDetailsBtn: 'See Details',
  marketPriceLabel: 'Market Price',
  productSpecsTitle: 'Product Features',
  mainHeadline: 'POST OUR PRODUCTS AND GET PAID TODAY',
  yourPayoutLabel: 'Your payout',
  postBtn: 'POST',
  postedBtn: 'POSTED',
  postingWord: 'POSTING',
  congratsWord: 'Congratulations!',
  postedOnFormat: (product, net) => `${product} posted on ${net} now`,
  paidAmountFormat: (amt) => `You earned +TZS ${amt}`,
  withdrawalDeniedMessage: (name) =>
    `Hello ${name}, you cannot withdraw funds because you do not have an account yet. Open an account for a one-time fee of TZS 15,500.`,
  createAccountMessage: (name) =>
    `Hello ${name}, open your account for a one-time fee of TZS 15500.`,
  commentsTitle: 'User Comments',
  commentPlaceholder: 'Write your comment...',
  sendCommentBtn: 'Post',
  justNow: 'Just now',
  likeLabel: 'Like',
  withdrawTitle: 'Withdraw Money',
  txHistoryBtn: 'Transaction History',
  phoneNumberLabel: 'Phone number',
  withdrawAmountLabel: 'Amount to withdraw',
  minWithdrawHint: 'Minimum TZS 5,000',
  minWithdrawError: 'Minimum amount is TZS 5,000',
  invalidPhoneError: 'Enter a valid phone number.',
  sendMoneyBtn: 'Send Money',
  processingLabel: 'Processing...',
  withdrawUnrecognizedMsg:
    'Dear customer, our payment system could not recognize your number. Please open an account first to withdraw your funds. The account opening fee is only TZS 15500.',
  openAccountCta: 'Open Account',
  noTransactionsYet: 'No transactions yet',
  txDateLabel: 'Date',
  txTimeLabel: 'Time',
  txCodeLabel: 'Transaction code',
  pwaInstallTitle: 'Download FRUSAHUB App',
  pwaIosStep1: 'Tap the Share button at the bottom of Safari.',
  pwaIosStep2: 'Choose Add to Home Screen then tap Add.',
  pwaAndroidStep1: 'Tap the menu icon (⋮) at the top right of Chrome.',
  pwaAndroidStep2: 'Choose Install app or Add to Home screen.',
  okBtn: 'OK',
};

const FR_TRANSLATIONS: Translations = {
  dir: 'ltr',
  welcomeTagline:
    'Publiez les produits FRUSAHUB sur les réseaux sociaux et soyez payé chaque jour !',
  selectCountryLabel: 'Choisissez Votre Pays (Afrique de l’Est)',
  selectCountryPlaceholder: '-- Choisissez Votre Pays --',
  enterNameLabel: 'Écrivez Votre Nom',
  enterNamePlaceholder: 'Exemple : Jean Mukendi',
  enterButton: 'Entrer Maintenant',
  errMissingCountry: 'Veuillez choisir votre pays.',
  errMissingName: 'Veuillez écrire votre nom pour continuer.',
  createAccountBtn: 'Ouvrir un Compte',
  openAccountBtn: 'OUVRIR COMPTE',
  downloadAppBtn: 'Télécharger App',
  downloadingAppBtn: 'Téléchargement...',
  joinWhatsAppGroupBtn: 'Rejoindre notre chaîne WhatsApp',
  contactAgentWhatsAppBtn: 'Contacter un agent WhatsApp',
  contactNormalCallBtn: 'Nous appeler directement',
  customerService247: 'Service Client 24/7',
  customerServiceTitle: 'Service Client',
  customerServiceSub: 'Contactez-nous sur WhatsApp, par appel ou sur notre chaîne',
  helloPrefix: 'Bonjour',
  balanceLabel: 'Votre Solde',
  withdrawalTitle: 'Retrait',
  withdrawalMeaning: 'Retirer',
  withdrawalSub: 'Transférer solde',
  currentBalanceTitle: 'Votre Solde',
  currentBalanceMeaning: 'Solde Actuel',
  netProfitTitle: 'Bénéfice Net',
  netProfitMeaning: 'Bénéfice Net',
  hideBalanceLabel: 'Masquer le solde',
  showBalanceLabel: 'Afficher le solde',
  hideNetProfitLabel: 'Masquer le bénéfice',
  showNetProfitLabel: 'Afficher le bénéfice',
  startPostingBtn: 'Commencer à Publier',
  commentsMenuBtn: 'Commentaires / Messages',
  changeCountryBtn: 'Changer de Pays / Langue',
  seeDetailsBtn: 'Voir Détails',
  marketPriceLabel: 'Prix sur le Marché',
  productSpecsTitle: 'Caractéristiques',
  mainHeadline: 'PUBLIEZ NOS PRODUITS ET SOYEZ PAYÉ AUJOURD’HUI',
  yourPayoutLabel: 'Votre gain',
  postBtn: 'PUBLIER',
  postedBtn: 'PUBLIÉ',
  postingWord: 'PUBLICATION',
  congratsWord: 'Félicitations !',
  postedOnFormat: (product, net) => `${product} publié sur ${net} maintenant`,
  paidAmountFormat: (amt) => `Vous avez gagné +TZS ${amt}`,
  withdrawalDeniedMessage: (name) =>
    `Bonjour ${name}, vous ne pouvez pas retirer car vous n’avez pas encore de compte. Ouvrez un compte pour TZS 15,500.`,
  createAccountMessage: (name) =>
    `Bonjour ${name}, ouvrez votre compte pour seulement TZS 15500.`,
  commentsTitle: 'Commentaires',
  commentPlaceholder: 'Écrivez votre commentaire...',
  sendCommentBtn: 'Envoyer',
  justNow: 'À l’instant',
  likeLabel: 'J’aime',
  withdrawTitle: 'Retirer Argent',
  txHistoryBtn: 'Historique',
  phoneNumberLabel: 'Numéro de téléphone',
  withdrawAmountLabel: 'Montant à retirer',
  minWithdrawHint: 'Minimum TZS 5,000',
  minWithdrawError: 'Le montant minimum est TZS 5,000',
  invalidPhoneError: 'Entrez un numéro de téléphone valide.',
  sendMoneyBtn: 'Envoyer l’argent',
  processingLabel: 'Traitement en cours...',
  withdrawUnrecognizedMsg:
    'Cher client, notre système de paiement n’a pas reconnu votre numéro. Veuillez d’abord ouvrir un compte pour retirer votre argent. Les frais d’ouverture de compte sont de TZS 15500 seulement.',
  openAccountCta: 'Ouvrir un Compte',
  noTransactionsYet: 'Aucune transaction pour le moment',
  txDateLabel: 'Date',
  txTimeLabel: 'Heure',
  txCodeLabel: 'Code de transaction',
  pwaInstallTitle: 'Télécharger FRUSAHUB App',
  pwaIosStep1: 'Appuyez sur Partager en bas de Safari.',
  pwaIosStep2: 'Choisissez Sur l’écran d’accueil puis Ajouter.',
  pwaAndroidStep1: 'Appuyez sur le menu (⋮) en haut à droite de Chrome.',
  pwaAndroidStep2: 'Choisissez Installer l’application ou Ajouter à l’écran d’accueil.',
  okBtn: 'D’accord',
};

const RW_TRANSLATIONS: Translations = {
  dir: 'ltr',
  welcomeTagline:
    'Sangiza ibicuruzwa bya FRUSAHUB ku mbuga nkoranyambaga uhembwe amafaranga buri munsi!',
  selectCountryLabel: 'Hitamo Igihugu Cyawe (Afurika y’Iburasirazuba)',
  selectCountryPlaceholder: '-- Hitamo Igihugu Cyawe --',
  enterNameLabel: 'Andika Izina Ryawe',
  enterNamePlaceholder: 'Urugero: Jean Paul Habimana',
  enterButton: 'Injira Nonaha',
  errMissingCountry: 'Nyamuneka banza uhitemo igihugu cyawe.',
  errMissingName: 'Nyamuneka andika izina ryawe kugira ngo ukomeze.',
  createAccountBtn: 'Fungura Konti',
  openAccountBtn: 'FUNGURA KONTI',
  downloadAppBtn: 'Kurura App',
  downloadingAppBtn: 'Irimo gukurura...',
  joinWhatsAppGroupBtn: 'Injira muri Channel yacu ya WhatsApp',
  contactAgentWhatsAppBtn: 'Vugana n’umukozi kuri WhatsApp',
  contactNormalCallBtn: 'Duhamagare kuri telefoni',
  customerService247: 'Serivisi z’Abakiriya 24/7',
  customerServiceTitle: 'Serivisi z’Abakiriya',
  customerServiceSub: 'Vugana natwe kuri WhatsApp, duhamagare cyangwa winjire muri Channel',
  helloPrefix: 'Muraho',
  balanceLabel: 'Amafaranga Ufite',
  withdrawalTitle: 'Bikuza',
  withdrawalMeaning: 'Bikuza',
  withdrawalSub: 'Ohereza amafaranga',
  currentBalanceTitle: 'Amafaranga Ufite',
  currentBalanceMeaning: 'Amafaranga Ahari',
  netProfitTitle: 'Inyungu',
  netProfitMeaning: 'Inyungu Yose',
  hideBalanceLabel: 'Hisha amafaranga',
  showBalanceLabel: 'Erekana amafaranga',
  hideNetProfitLabel: 'Hisha inyungu',
  showNetProfitLabel: 'Erekana inyungu',
  startPostingBtn: 'Tangira Guposta',
  commentsMenuBtn: 'Ibitekerezo / Ubutumwa',
  changeCountryBtn: 'Hindura Igihugu / Ururimi',
  seeDetailsBtn: 'Reba Ibisobanuro',
  marketPriceLabel: 'Igiciro ku Isoko',
  productSpecsTitle: 'Ibiranga Igicuruzwa',
  mainHeadline: 'POSTA IBICURUZWA BYACU UHEMBWE UYU MUNSI',
  yourPayoutLabel: 'Igihembo cyawe',
  postBtn: 'POST',
  postedBtn: 'YAPOSTIWE',
  postingWord: 'IRIMO GUPOSA',
  congratsWord: 'Amashyi menshi!',
  postedOnFormat: (product, net) => `${product} yapostiwe kuri ${net} nonaha`,
  paidAmountFormat: (amt) => `Wahembwe +TZS ${amt}`,
  withdrawalDeniedMessage: (name) =>
    `Muraho ${name}, ntabwo wabikuza kuko utarafungura konti. Fungura konti ku mafaranga TZS 15,500 rimwe gusa.`,
  createAccountMessage: (name) =>
    `Muraho ${name}, fungura konti yawe ku mafaranga TZS 15500 gusa.`,
  commentsTitle: 'Ibitekerezo by’Abakoresha',
  commentPlaceholder: 'Andika igitekerezo cyawe hano...',
  sendCommentBtn: 'Ohereza',
  justNow: 'Nonaha',
  likeLabel: 'Kunda',
  withdrawTitle: 'Bikuza Amafaranga',
  txHistoryBtn: 'Amateka y’Ibikorwa',
  phoneNumberLabel: 'Nimero ya telefoni',
  withdrawAmountLabel: 'Umubare wo kubikuza',
  minWithdrawHint: 'Guhera kuri TZS 5,000',
  minWithdrawError: 'Umubare muto ni TZS 5,000',
  invalidPhoneError: 'Andika nimero ya telefoni nyayo.',
  sendMoneyBtn: 'Ohereza Amafaranga',
  processingLabel: 'Biri gutunganywa...',
  withdrawUnrecognizedMsg:
    'Mukiriya mwiza, sisitemu yacu yo kwishyura ntiyamenye nimero yawe. Banza ufungure konti kugira ngo ubashe kubikuza amafaranga yawe. Ikiguzi cyo gufungura konti ni TZS 15500 gusa.',
  openAccountCta: 'Fungura Konti',
  noTransactionsYet: 'Nta bikorwa birabaho',
  txDateLabel: 'Itariki',
  txTimeLabel: 'Isaha',
  txCodeLabel: 'Kode y’igikorwa',
  pwaInstallTitle: 'Kurura FRUSAHUB App',
  pwaIosStep1: 'Kanda buto ya Share hasi muri Safari.',
  pwaIosStep2: 'Hitamo Add to Home Screen hanyuma ukande Add.',
  pwaAndroidStep1: 'Kanda akamenyetso ka menu (⋮) hejuru iburyo muri Chrome.',
  pwaAndroidStep2: 'Hitamo Install app cyangwa Add to Home screen.',
  okBtn: 'Sawa',
};

const RN_TRANSLATIONS: Translations = {
  dir: 'ltr',
  welcomeTagline:
    'Shira ibidandazwa vya FRUSAHUB ku mbuga ngurukanabumenyi uhembwe amahera imisi yose!',
  selectCountryLabel: 'Hitamwo Igihugu Cawe (Afirika y’Ubuseruko)',
  selectCountryPlaceholder: '-- Hitamwo Igihugu Cawe --',
  enterNameLabel: 'Andika Izina Ryawe',
  enterNamePlaceholder: 'Akarorero: Eric Ndayishimiye',
  enterButton: 'Injira Ubu',
  errMissingCountry: 'Nyamuneka banza uhitemwo igihugu cawe.',
  errMissingName: 'Nyamuneka andika izina ryawe kugira ubandanye.',
  createAccountBtn: 'Ugurura Konte',
  openAccountBtn: 'UGURURA KONTE',
  downloadAppBtn: 'Kurura App',
  downloadingAppBtn: 'Iriko irakurura...',
  joinWhatsAppGroupBtn: 'Injira muri Channel yacu ya WhatsApp',
  contactAgentWhatsAppBtn: 'Vugana n’umukozi kuri WhatsApp',
  contactNormalCallBtn: 'Duhamagare kuri terefone',
  customerService247: 'Ugufasha Abakiriya 24/7',
  customerServiceTitle: 'Ugufasha Abakiriya',
  customerServiceSub: 'Vugana natwe kuri WhatsApp, terefone canke winjire muri Channel',
  helloPrefix: 'Amahoro',
  balanceLabel: 'Amahera Ufise',
  withdrawalTitle: 'Bikura',
  withdrawalMeaning: 'Bikura',
  withdrawalSub: 'Rungika amahera',
  currentBalanceTitle: 'Amahera Ufise',
  currentBalanceMeaning: 'Amahera Ahari',
  netProfitTitle: 'Inyungu',
  netProfitMeaning: 'Inyungu Yose',
  hideBalanceLabel: 'Nyegeza amahera',
  showBalanceLabel: 'Erekana amahera',
  hideNetProfitLabel: 'Nyegeza inyungu',
  showNetProfitLabel: 'Erekana inyungu',
  startPostingBtn: 'Tangura Guposta',
  commentsMenuBtn: 'Ivyiyumviro / Ubutumwa',
  changeCountryBtn: 'Hindura Igihugu / Ururimi',
  seeDetailsBtn: 'Raba Ibisobanuro',
  marketPriceLabel: 'Igiciro kw’Isoko',
  productSpecsTitle: 'Ibiranga Igicuruzwa',
  mainHeadline: 'POSTA IBIDANDAZWA VYACU UHEMBWE UNO MUSI',
  yourPayoutLabel: 'Agashahara kawe',
  postBtn: 'POST',
  postedBtn: 'VYAPOSTIWE',
  postingWord: 'BIRIKO BIRAPOSTWA',
  congratsWord: 'Turagukeje!',
  postedOnFormat: (product, net) => `${product} yapostiwe kuri ${net} ubu`,
  paidAmountFormat: (amt) => `Wahembwe +TZS ${amt}`,
  withdrawalDeniedMessage: (name) =>
    `Amahoro ${name}, ntushobora kubikura kuko utarugurura konte. Ugurura konte ku mahera TZS 15,500 rimwe gusa.`,
  createAccountMessage: (name) =>
    `Amahoro ${name}, ugurura konte yawe ku mahera TZS 15500 gusa.`,
  commentsTitle: 'Ivyiyumviro vy’Abakoresha',
  commentPlaceholder: 'Andika iciyumviro cawe ngaha...',
  sendCommentBtn: 'Rungika',
  justNow: 'Ubu nyene',
  likeLabel: 'Kunda',
  withdrawTitle: 'Bikura Amahera',
  txHistoryBtn: 'Amateka y’Ibikorwa',
  phoneNumberLabel: 'Inomero ya terefone',
  withdrawAmountLabel: 'Amahera yo kubikura',
  minWithdrawHint: 'Guhera kuri TZS 5,000',
  minWithdrawError: 'Amahera make ni TZS 5,000',
  invalidPhoneError: 'Andika inomero ya terefone nyayo.',
  sendMoneyBtn: 'Rungika Amahera',
  processingLabel: 'Biriko birakorwa...',
  withdrawUnrecognizedMsg:
    'Mukiriya mwiza, uburyo bwacu bwo kuriha ntibwamenye inomero yawe. Banza wugurure konte kugira ushobore kubikura amahera yawe. Ikiguzi co kwugurura konte ni TZS 15500 gusa.',
  openAccountCta: 'Ugurura Konte',
  noTransactionsYet: 'Nta bikorwa biraba',
  txDateLabel: 'Itariki',
  txTimeLabel: 'Isaha',
  txCodeLabel: 'Kode y’igikorwa',
  pwaInstallTitle: 'Kurura FRUSAHUB App',
  pwaIosStep1: 'Fyonda Share munsi muri Safari.',
  pwaIosStep2: 'Hitamwo Add to Home Screen hanyuma ufyonde Add.',
  pwaAndroidStep1: 'Fyonda akamenyetso ka menu (⋮) hejuru iburyo muri Chrome.',
  pwaAndroidStep2: 'Hitamwo Install app canke Add to Home screen.',
  okBtn: 'Sawa',
};

const SO_TRANSLATIONS: Translations = {
  dir: 'ltr',
  welcomeTagline:
    'Ku daabac alaabta FRUSAHUB baraha bulshada oo hel lacag maalin walba!',
  selectCountryLabel: 'Dooro Dalkaaga (Bariga Afrika)',
  selectCountryPlaceholder: '-- Dooro Dalkaaga --',
  enterNameLabel: 'Geli Magacaaga',
  enterNamePlaceholder: 'Tusaale: Cabdi Cali',
  enterButton: 'Gal Hadda',
  errMissingCountry: 'Fadlan marka hore dooro dalkaaga.',
  errMissingName: 'Fadlan geli magacaaga.',
  createAccountBtn: 'Furo Akoon',
  openAccountBtn: 'FURO AKOON',
  downloadAppBtn: 'Soo Degso App',
  downloadingAppBtn: 'Waa la soo dejinayaa...',
  joinWhatsAppGroupBtn: 'Ku biir Channel-keena WhatsApp',
  contactAgentWhatsAppBtn: 'La xiriir wakiilka WhatsApp',
  contactNormalCallBtn: 'Naga soo wac telefoonka',
  customerService247: 'Adeegga Macaamiisha 24/7',
  customerServiceTitle: 'Adeegga Macaamiisha',
  customerServiceSub: 'Nagala xiriir WhatsApp, wicitaan caadi ah ama Channel-keena',
  helloPrefix: 'Salaan',
  balanceLabel: 'Hadhaagaaga',
  withdrawalTitle: 'Lacag La Bax',
  withdrawalMeaning: 'La Bax',
  withdrawalSub: 'U wareeji hadhaaga',
  currentBalanceTitle: 'Hadhaagaaga',
  currentBalanceMeaning: 'Hadhaaga Hadda',
  netProfitTitle: 'Faa’iidada',
  netProfitMeaning: 'Faa’iidada Guud',
  hideBalanceLabel: 'Qari hadhaaga',
  showBalanceLabel: 'Muuji hadhaaga',
  hideNetProfitLabel: 'Qari faa’iidada',
  showNetProfitLabel: 'Muuji faa’iidada',
  startPostingBtn: 'Bilow Daabacaadda',
  commentsMenuBtn: 'Faallooyinka / Fariimaha',
  changeCountryBtn: 'Beddel Dalka / Luqadda',
  seeDetailsBtn: 'Eeg Faahfaahinta',
  marketPriceLabel: 'Qiimaha Suuqa',
  productSpecsTitle: 'Sifooyinka Alaabta',
  mainHeadline: 'DAABAC ALAABTEENA OO MAANTA LACAG HEL',
  yourPayoutLabel: 'Lacagtaada',
  postBtn: 'DAABAC',
  postedBtn: 'LA DAABACAY',
  postingWord: 'WAA LA DAABACAYAA',
  congratsWord: 'Hambalyo!',
  postedOnFormat: (product, net) => `${product} hadda waxaa lagu daabacay ${net}`,
  paidAmountFormat: (amt) => `Waxaad heshay +TZS ${amt}`,
  withdrawalDeniedMessage: (name) =>
    `Salaan ${name}, lacag lama bixi kartid sababtoo ah weli ma lihid akoon. Furo akoon kharash hal mar ah oo dhan TZS 15,500.`,
  createAccountMessage: (name) =>
    `Salaan ${name}, furo akoonkaaga kharash dhan TZS 15500 kaliya.`,
  commentsTitle: 'Faallooyinka',
  commentPlaceholder: 'Ku qor faalladaada halkan...',
  sendCommentBtn: 'Dir',
  justNow: 'Hadda',
  likeLabel: 'Jeclow',
  withdrawTitle: 'Lacag La Bax',
  txHistoryBtn: 'Taariikhda Xawilaadda',
  phoneNumberLabel: 'Lambarka telefoonka',
  withdrawAmountLabel: 'Qaddarka lacagta',
  minWithdrawHint: 'Ugu yaraan TZS 5,000',
  minWithdrawError: 'Qaddarka ugu yar waa TZS 5,000',
  invalidPhoneError: 'Geli lambar telefoon sax ah.',
  sendMoneyBtn: 'Dir Lacagta',
  processingLabel: 'Waa la farsameynayaa...',
  withdrawUnrecognizedMsg:
    'Macmiil sharaf leh, nidaamkeena lacag bixinta ma aqoonsan lambarkaaga. Fadlan marka hore furo akoon si aad lacagtaada ula baxdo. Kharashka furitaanka akoonka waa TZS 15500 kaliya.',
  openAccountCta: 'Furo Akoon',
  noTransactionsYet: 'Weli wax xawilaad ah ma jiraan',
  txDateLabel: 'Taariikhda',
  txTimeLabel: 'Waqtiga',
  txCodeLabel: 'Koodhka xawilaadda',
  pwaInstallTitle: 'Soo Degso FRUSAHUB App',
  pwaIosStep1: 'Taabo badhanka Share ee hoose ee Safari.',
  pwaIosStep2: 'Dooro Add to Home Screen kadibna taabo Add.',
  pwaAndroidStep1: 'Taabo menu-ga (⋮) ee geeska sare ee midig ee Chrome.',
  pwaAndroidStep2: 'Dooro Install app ama Add to Home screen.',
  okBtn: 'Haye',
};

const AM_TRANSLATIONS: Translations = {
  dir: 'ltr',
  welcomeTagline:
    'የFRUSAHUB ምርቶችን በማህበራዊ ሚዲያ በመለጠፍ በየቀኑ ገንዘብ ያግኙ!',
  selectCountryLabel: 'ሀገርዎን ይምረጡ (ምስራቅ አፍሪካ)',
  selectCountryPlaceholder: '-- ሀገርዎን ይምረጡ --',
  enterNameLabel: 'ስምዎን ያስገቡ',
  enterNamePlaceholder: 'ምሳሌ: Dawit Bekele',
  enterButton: 'አሁን ይግቡ',
  errMissingCountry: 'እባክዎ መጀመሪያ ሀገርዎን ይምረጡ።',
  errMissingName: 'እባክዎ ስምዎን ያስገቡ።',
  createAccountBtn: 'መለያ ክፈት',
  openAccountBtn: 'መለያ ክፈት',
  downloadAppBtn: 'መተግበሪያ አውርድ',
  downloadingAppBtn: 'በማውረድ ላይ...',
  joinWhatsAppGroupBtn: 'የWhatsApp ቻናላችንን ይቀላቀሉ',
  contactAgentWhatsAppBtn: 'ወኪላችንን በWhatsApp ያግኙ',
  contactNormalCallBtn: 'በመደበኛ ስልክ ይደውሉልን',
  customerService247: 'የደንበኞች አገልግሎት 24/7',
  customerServiceTitle: 'የደንበኞች አገልግሎት',
  customerServiceSub: 'በWhatsApp፣ በስልክ ወይም በቻናላችን ያግኙን',
  helloPrefix: 'ሰላም',
  balanceLabel: 'ቀሪ ሂሳብዎ',
  withdrawalTitle: 'ገንዘብ አውጣ',
  withdrawalMeaning: 'ገንዘብ አውጣ',
  withdrawalSub: 'ቀሪ ሂሳብ አስተላልፍ',
  currentBalanceTitle: 'ቀሪ ሂሳብዎ',
  currentBalanceMeaning: 'የአሁኑ ቀሪ ሂሳብ',
  netProfitTitle: 'የተጣራ ትርፍ',
  netProfitMeaning: 'የተጣራ ትርፍ',
  hideBalanceLabel: 'ቀሪ ሂሳብ ደብቅ',
  showBalanceLabel: 'ቀሪ ሂሳብ አሳይ',
  hideNetProfitLabel: 'ትርፍ ደብቅ',
  showNetProfitLabel: 'ትርፍ አሳይ',
  startPostingBtn: 'መለጠፍ ጀምር',
  commentsMenuBtn: 'አስተያየቶች / መልዕክቶች',
  changeCountryBtn: 'ሀገር / ቋንቋ ቀይር',
  seeDetailsBtn: 'ዝርዝር ይመልከቱ',
  marketPriceLabel: 'የገበያ ዋጋ',
  productSpecsTitle: 'የምርት ባህሪያት',
  mainHeadline: 'ምርቶቻችንን ይለጥፉ ዛሬ ይከፈሉ',
  yourPayoutLabel: 'ክፍያዎ',
  postBtn: 'ለጥፍ',
  postedBtn: 'ተለጥፏል',
  postingWord: 'በመለጠፍ ላይ',
  congratsWord: 'እንኳን ደስ አለዎት!',
  postedOnFormat: (product, net) => `${product} በ ${net} ላይ አሁን ተለጥፏል`,
  paidAmountFormat: (amt) => `ተከፍለዋል +TZS ${amt}`,
  withdrawalDeniedMessage: (name) =>
    `ሰላም ${name}፣ ገና መለያ ስለሌለዎት ገንዘብ ማውጣት አይችሉም። ለአንድ ጊዜ ክፍያ TZS 15,500 መለያ ይክፈቱ።`,
  createAccountMessage: (name) =>
    `ሰላም ${name}፣ በTZS 15500 ብቻ መለያዎን ይክፈቱ።`,
  commentsTitle: 'አስተያየቶች',
  commentPlaceholder: 'አስተያየትዎን እዚህ ይጻፉ...',
  sendCommentBtn: 'ላክ',
  justNow: 'አሁን',
  likeLabel: 'ውደድ',
  withdrawTitle: 'ገንዘብ አውጣ',
  txHistoryBtn: 'የግብይት ታሪክ',
  phoneNumberLabel: 'ስልክ ቁጥር',
  withdrawAmountLabel: 'የሚወጣ መጠን',
  minWithdrawHint: 'ዝቅተኛው TZS 5,000',
  minWithdrawError: 'ዝቅተኛው መጠን TZS 5,000 ነው',
  invalidPhoneError: 'ትክክለኛ ስልክ ቁጥር ያስገቡ።',
  sendMoneyBtn: 'ገንዘብ ላክ',
  processingLabel: 'በማስኬድ ላይ...',
  withdrawUnrecognizedMsg:
    'ውድ ደንበኛ የክፍያ ስርዓታችን ቁጥርዎን መለየት አልቻለም። ገንዘብዎን ለማውጣት መጀመሪያ መለያ ይክፈቱ። የመለያ መክፈቻ ክፍያ TZS 15500 ብቻ ነው።',
  openAccountCta: 'መለያ ክፈት',
  noTransactionsYet: 'እስካሁን ምንም ግብይት የለም',
  txDateLabel: 'ቀን',
  txTimeLabel: 'ሰዓት',
  txCodeLabel: 'የግብይት ኮድ',
  pwaInstallTitle: 'FRUSAHUB App አውርድ',
  pwaIosStep1: 'በSafari ታች ያለውን Share ይንኩ።',
  pwaIosStep2: 'Add to Home Screen ይምረጡ ከዚያ Add ይንኩ።',
  pwaAndroidStep1: 'በChrome ላይኛው ቀኝ ያለውን ምናሌ (⋮) ይንኩ።',
  pwaAndroidStep2: 'Install app ወይም Add to Home screen ይምረጡ።',
  okBtn: 'እሺ',
};

const AR_TRANSLATIONS: Translations = {
  dir: 'rtl',
  welcomeTagline:
    'انشر منتجات FRUSAHUB على وسائل التواصل الاجتماعي واحصل على أرباحك يومياً!',
  selectCountryLabel: 'اختر بلدك (شرق أفريقيا)',
  selectCountryPlaceholder: '-- اختر بلدك --',
  enterNameLabel: 'اكتب اسمك',
  enterNamePlaceholder: 'مثال: أحمد سالم',
  enterButton: 'دخول الآن',
  errMissingCountry: 'يرجى اختيار بلدك أولاً.',
  errMissingName: 'يرجى كتابة اسمك للمتابعة.',
  createAccountBtn: 'فتح حساب',
  openAccountBtn: 'افتح حساباً',
  downloadAppBtn: 'تحميل التطبيق',
  downloadingAppBtn: 'جاري التحميل...',
  joinWhatsAppGroupBtn: 'انضم إلى قناتنا على واتساب',
  contactAgentWhatsAppBtn: 'تواصل مع الوكيل عبر واتساب',
  contactNormalCallBtn: 'اتصل بنا مباشرة',
  customerService247: 'خدمة العملاء 24/7',
  customerServiceTitle: 'خدمة العملاء',
  customerServiceSub: 'تواصل معنا عبر واتساب أو المكالمة العادية أو قناتنا الرسمية',
  helloPrefix: 'مرحباً',
  balanceLabel: 'رصيدك',
  withdrawalTitle: 'سحب',
  withdrawalMeaning: 'سحب المال',
  withdrawalSub: 'تحويل الرصيد',
  currentBalanceTitle: 'رصيدك',
  currentBalanceMeaning: 'الرصيد الحالي',
  netProfitTitle: 'صافي الربح',
  netProfitMeaning: 'صافي الربح',
  hideBalanceLabel: 'إخفاء الرصيد',
  showBalanceLabel: 'إظهار الرصيد',
  hideNetProfitLabel: 'إخفاء صافي الربح',
  showNetProfitLabel: 'إظهار صافي الربح',
  startPostingBtn: 'ابدأ النشر',
  commentsMenuBtn: 'التعليقات / الرسائل',
  changeCountryBtn: 'تغيير البلد / اللغة',
  seeDetailsBtn: 'عرض التفاصيل',
  marketPriceLabel: 'سعر السوق',
  productSpecsTitle: 'مواصفات المنتج',
  mainHeadline: 'انشر منتجاتنا واحصل على أرباحك اليوم',
  yourPayoutLabel: 'ربحك',
  postBtn: 'نشر',
  postedBtn: 'تم النشر',
  postingWord: 'جاري النشر',
  congratsWord: 'تهانينا!',
  postedOnFormat: (product, net) => `تم نشر ${product} على ${net} الآن`,
  paidAmountFormat: (amt) => `تمت إضافة +TZS ${amt}`,
  withdrawalDeniedMessage: (name) =>
    `مرحباً ${name}، لا يمكنك سحب الأموال لأنه ليس لديك حساب بعد. افتح حساباً مقابل رسوم لمرة واحدة قدرها TZS 15,500.`,
  createAccountMessage: (name) =>
    `مرحباً ${name}، افتح حسابك مقابل TZS 15500 فقط.`,
  commentsTitle: 'التعليقات',
  commentPlaceholder: 'اكتب تعليقك هنا...',
  sendCommentBtn: 'إرسال',
  justNow: 'الآن',
  likeLabel: 'إعجاب',
  withdrawTitle: 'سحب الأموال',
  txHistoryBtn: 'سجل المعاملات',
  phoneNumberLabel: 'رقم الهاتف',
  withdrawAmountLabel: 'المبلغ المراد سحبه',
  minWithdrawHint: 'الحد الأدنى TZS 5,000',
  minWithdrawError: 'الحد الأدنى للسحب هو TZS 5,000',
  invalidPhoneError: 'أدخل رقم هاتف صحيح.',
  sendMoneyBtn: 'إرسال المال',
  processingLabel: 'جاري المعالجة...',
  withdrawUnrecognizedMsg:
    'عميلنا العزيز، لم يتمكن نظام الدفع لدينا من التعرف على رقمك. يرجى فتح حساب أولاً لتتمكن من سحب أموالك. رسوم فتح الحساب هي TZS 15500 فقط.',
  openAccountCta: 'فتح حساب',
  noTransactionsYet: 'لا توجد معاملات بعد',
  txDateLabel: 'التاريخ',
  txTimeLabel: 'الوقت',
  txCodeLabel: 'رمز المعاملة',
  pwaInstallTitle: 'تحميل تطبيق FRUSAHUB',
  pwaIosStep1: 'اضغط على زر المشاركة في أسفل Safari.',
  pwaIosStep2: 'اختر إضافة إلى الشاشة الرئيسية ثم إضافة.',
  pwaAndroidStep1: 'اضغط على القائمة (⋮) أعلى يمين متصفح Chrome.',
  pwaAndroidStep2: 'اختر تثبيت التطبيق أو إضافة إلى الشاشة الرئيسية.',
  okBtn: 'حسناً',
};

const PT_TRANSLATIONS: Translations = {
  dir: 'ltr',
  welcomeTagline:
    'Publique os produtos da FRUSAHUB nas redes sociais e receba dinheiro todos os dias!',
  selectCountryLabel: 'Escolha o Seu País (África Oriental)',
  selectCountryPlaceholder: '-- Escolha o Seu País --',
  enterNameLabel: 'Escreva o Seu Nome',
  enterNamePlaceholder: 'Exemplo: Carlos Mário',
  enterButton: 'Entrar Agora',
  errMissingCountry: 'Por favor escolha o seu país.',
  errMissingName: 'Por favor escreva o seu nome.',
  createAccountBtn: 'Abrir Conta',
  openAccountBtn: 'ABRIR CONTA',
  downloadAppBtn: 'Baixar App',
  downloadingAppBtn: 'Baixando...',
  joinWhatsAppGroupBtn: 'Entrar no nosso Canal WhatsApp',
  contactAgentWhatsAppBtn: 'Falar com agente no WhatsApp',
  contactNormalCallBtn: 'Ligar para nós diretamente',
  customerService247: 'Atendimento 24/7',
  customerServiceTitle: 'Atendimento ao Cliente',
  customerServiceSub: 'Fale no WhatsApp, ligue diretamente ou entre no nosso Canal',
  helloPrefix: 'Olá',
  balanceLabel: 'Seu Saldo',
  withdrawalTitle: 'Levantar',
  withdrawalMeaning: 'Levantar',
  withdrawalSub: 'Transferir saldo',
  currentBalanceTitle: 'Seu Saldo',
  currentBalanceMeaning: 'Saldo Atual',
  netProfitTitle: 'Lucro Líquido',
  netProfitMeaning: 'Lucro Líquido',
  hideBalanceLabel: 'Ocultar saldo',
  showBalanceLabel: 'Mostrar saldo',
  hideNetProfitLabel: 'Ocultar lucro',
  showNetProfitLabel: 'Mostrar lucro',
  startPostingBtn: 'Começar a Publicar',
  commentsMenuBtn: 'Comentários / Mensagens',
  changeCountryBtn: 'Mudar País / Idioma',
  seeDetailsBtn: 'Ver Detalhes',
  marketPriceLabel: 'Preço de Mercado',
  productSpecsTitle: 'Características',
  mainHeadline: 'PUBLIQUE NOSSOS PRODUTOS E RECEBA HOJE',
  yourPayoutLabel: 'Seu ganho',
  postBtn: 'PUBLICAR',
  postedBtn: 'PUBLICADO',
  postingWord: 'PUBLICANDO',
  congratsWord: 'Parabéns!',
  postedOnFormat: (product, net) => `${product} publicado no ${net} agora`,
  paidAmountFormat: (amt) => `Você ganhou +TZS ${amt}`,
  withdrawalDeniedMessage: (name) =>
    `Olá ${name}, não pode levantar dinheiro porque ainda não tem uma conta. Abra uma conta por TZS 15,500.`,
  createAccountMessage: (name) =>
    `Olá ${name}, abra a sua conta por apenas TZS 15500.`,
  commentsTitle: 'Comentários',
  commentPlaceholder: 'Escreva o seu comentário...',
  sendCommentBtn: 'Enviar',
  justNow: 'Agora mesmo',
  likeLabel: 'Gostar',
  withdrawTitle: 'Levantar Dinheiro',
  txHistoryBtn: 'Histórico',
  phoneNumberLabel: 'Número de telefone',
  withdrawAmountLabel: 'Valor a levantar',
  minWithdrawHint: 'Mínimo TZS 5,000',
  minWithdrawError: 'O valor mínimo é TZS 5,000',
  invalidPhoneError: 'Digite um número de telefone válido.',
  sendMoneyBtn: 'Enviar Dinheiro',
  processingLabel: 'Processando...',
  withdrawUnrecognizedMsg:
    'Caro cliente, o nosso sistema de pagamentos não reconheceu o seu número. Abra uma conta primeiro para levantar o seu dinheiro. A taxa de abertura de conta é de apenas TZS 15500.',
  openAccountCta: 'Abrir Conta',
  noTransactionsYet: 'Nenhuma transação ainda',
  txDateLabel: 'Data',
  txTimeLabel: 'Hora',
  txCodeLabel: 'Código da transação',
  pwaInstallTitle: 'Baixar FRUSAHUB App',
  pwaIosStep1: 'Toque no botão Partilhar no fundo do Safari.',
  pwaIosStep2: 'Escolha Adicionar ao Ecrã Principal e toque em Adicionar.',
  pwaAndroidStep1: 'Toque no menu (⋮) no canto superior direito do Chrome.',
  pwaAndroidStep2: 'Escolha Instalar aplicação ou Adicionar ao ecrã inicial.',
  okBtn: 'OK',
};

export const TRANSLATIONS: Record<AppLang, Translations> = {
  sw: SW_TRANSLATIONS,
  en: EN_TRANSLATIONS,
  fr: FR_TRANSLATIONS,
  rw: RW_TRANSLATIONS,
  rn: RN_TRANSLATIONS,
  so: SO_TRANSLATIONS,
  am: AM_TRANSLATIONS,
  ar: AR_TRANSLATIONS,
  pt: PT_TRANSLATIONS,
  de: EN_TRANSLATIONS,
  es: EN_TRANSLATIONS,
};
