import type { AppLang } from '../utils/i18n';

export interface SocialComment {
  id: string;
  author: string;
  text: string;
  timeAgo: string;
  likes: number;
  avatarBg: string;
}

const AVATAR_COLORS = [
  'bg-indigo-600',
  'bg-violet-600',
  'bg-amber-600',
  'bg-rose-600',
  'bg-emerald-600',
  'bg-blue-600',
  'bg-fuchsia-600',
  'bg-teal-600',
  'bg-orange-600',
  'bg-slate-700',
];

const SWAHILI_COMMENTS: Array<[string, string, string, number]> = [
  ['Bakari L.', 'Nimevuta 36,000 yangu kwenye M-Pesa dakika tano zilizopita, safi sana 🔥', '1m', 24],
  ['Salma N.', 'Muonekano mpya wa mtandao umekaa vizuri mno na malipo bado ni fasta', '4m', 18],
  ['Issa M.', 'Channel yenu ya WhatsApp inanipa taarifa mpya kila asubuhi asanteni', '7m', 29],
  ['Pendo G.', 'Nilikuwa na mashaka wiki iliyopita leo nimeshatoa mara tatu tayari 🙌', '10m', 35],
  ['Kassim R.', 'Ukishafungua akaunti yako kila bidhaa unayopost inaongeza salio mara moja', '13m', 16],
  ['Tatu K.', 'Mimi napost bidhaa nne asubuhi na nne jioni, kipato hakikatiki', '17m', 21],
  ['Leonard S.', 'Niliwasiliana na huduma kwa wateja wakanielekeza haraka sana, hongereni', '21m', 14],
  ['Zena H.', 'Leo nimepokea elfu 28 kwa Tigo Pesa bila hata kusubiri muda mrefu ❤️', '26m', 33],
  ['Mussa C.', 'Hii kazi inafaa sana hata ukiwa chuoni au ofisini muda wa mapumziko', '30m', 19],
  ['Dorcas W.', 'Bidhaa za simu na viatu zinalipa vizuri sana nikishiriki kwenye status', '35m', 27],
  ['Selemani B.', 'Asante kaka aliyenitumia link ya kujisajili, sasa naingiza pesa ya matumizi', '41m', 15],
  ['Nuru D.', 'Nimelipia ada ya usajili asubuhi, kufika usiku tayari salio limevuka maradufu 😍', '48m', 42],
  ['Elias P.', 'Kila nikiona picha mpya hapa najua leo siku yangu imekwenda poa', '53m', 12],
  ['Mwanahamisi J.', 'Airtel Money yangu imeingia elfu 45 sahivi hivi, Mungu awabariki 🙏', '1h', 39],
  ['Fredrick T.', 'Rahisi kutumia hata kwa mtu ambaye hajawahi kufanya kazi za mtandaoni', '1h', 22],
  ['Ashura Y.', 'Nimejiunga na channel yao pia, napata muongozo mzuri kila siku', '1h', 17],
  ['Samson A.', 'Kwa kweli hii fursa imewasaidia vijana wengi hapa mtaani kwetu 👍', '2h', 26],
  ['Rukia F.', 'Salio halipotei hata ukifunga simu ukirudi kesho unalikuta palepale', '2h', 19],
  ['Shabani E.', 'Nimepost kwenye Facebook na WhatsApp leo nimekamilisha elfu 31', '2h', 30],
  ['Judith M.', 'Huduma yenu ya wateja inajibu kwa wakati sana, nimeipenda', '3h', 24],
  ['Yohana V.', 'Watu wangu wa Arusha msilale, huku tunapiga hela kwa simu tu 🔥', '3h', 34],
  ['Mariamu S.', 'Nimenunua vitu vya nyumbani wiki hii kwa faida ya kupost bidhaa hapa', '4h', 28],
  ['Athumani K.', 'Haina ugumu wowote, chagua bidhaa, chagua mtandao, subiri sekunde nne tu', '4h', 16],
  ['Violeth N.', 'Kila wiki napata zaidi ya laki moja bila kutoka nje ya nyumba', '5h', 47],
  ['Rajabu O.', 'Halopesa yangu imesoma malipo sahivi, kweli Frusahub hamuangushi 👌', '5h', 25],
  ['Devotha R.', 'Mwanzoni niliona ngumu ila baada ya post ya kwanza nikajua kumbe rahisi', '6h', 18],
  ['Gideon Z.', 'Nimeunganisha marafiki zangu watatu na wote wameshafungua akaunti zao', '6h', 23],
  ['Husna L.', 'Nafurahia sana kuona Net Profit ikipanda kila nikipost bidhaa mpya', '7h', 31],
  ['Benson I.', 'Sijaona mtandao mwingine wa kupost bidhaa wenye mpangilio mzuri kama huu', '7h', 15],
  ['Mwamvita U.', 'Leo nimeanza na salio la elfu 18 sasa nina elfu 52 ndani ya masaa machache 🎉', '8h', 44],
  ['Paschal D.', 'Asanteni sana kwa kuleta njia halali ya kujiongezea kipato kwa simu', '9h', 20],
  ['Safina M.', 'Hata mama wa nyumbani anaweza kufanya hii kazi kwa utulivu kabisa', '9h', 36],
  ['Wilson K.', 'Nimetoka Mwanza, nimepata malipo yangu leo mchana bila tatizo lolote', '10h', 27],
  ['Amina B.', 'Bidhaa ni nyingi mno huwezi kuishiwa kitu cha kupost kila siku', '11h', 14],
  ['Khamis J.', 'Kwa kweli ada ya mara moja ni ndogo sana ukilinganisha na unachovuna', '12h', 38],
  ['Esterina P.', 'Nimejiunga leo asubuhi na tayari nimeelewa mfumo mzima kwa dakika tano', '13h', 19],
  ['Noel H.', 'Ukimaliza kupost tu unaona pesa inaingia moja kwa moja kwenye salio lako', '14h', 22],
  ['Zakia C.', 'Mimi napenda kupost kwenye TikTok na Instagram, zote zinakubali fasta', '15h', 16],
  ['Clement G.', 'Tangu nianze kutumia Frusahub sina tena stress ya bando wala nauli 😂', '16h', 49],
  ['Fauzia W.', 'Wasiliana nao tu ukiwa na swali, wapo tayari kusaidia muda wowote', '17h', 21],
  ['Joram S.', 'Nimetengeneza akaunti yangu jana leo nimeshapata malipo ya kwanza 🙌', '18h', 29],
  ['Beatrice L.', 'Hii ni zawadi kubwa kwa sisi tunaopenda kutumia mitandao ya kijamii', '19h', 17],
  ['Iddi N.', 'Kila nikimaliza kazi zangu za mchana jioni napitia hapa napost bidhaa zangu', '20h', 13],
  ['Consolata T.', 'Nimependa muundo mpya wa salio na faida, kila kitu kinaonekana wazi', '21h', 26],
  ['Haruna M.', 'Pesa inatoka bila makato ya ajabu, asanteni sana timu nzima ❤️', '22h', 32],
  ['Neema S.', 'Niliwaambia ndugu zangu Dodoma nao wameanza leo wote wanafurahia', '23h', 24],
  ['Ezekiel K.', 'Usisubiri kuambiwa tena, anza leo utaona mabadiliko mwenyewe 🔥', '1d', 37],
  ['Laila A.', 'Kwa siku napata elfu 20 hadi 40 kulingana na muda wangu, si haba kabisa', '1d', 41],
];

const ENGLISH_COMMENTS: Array<[string, string, string, number]> = [
  ['Marcus B.', 'Just withdrew 36,000 straight to mobile money five minutes ago 🔥', '1m', 25],
  ['Brenda N.', 'The new look feels so clean and payouts are still instant', '4m', 19],
  ['Kelvin M.', 'Joined the WhatsApp channel and I get helpful updates every morning', '7m', 28],
  ['Patricia G.', 'I doubted last week and now I have already cashed out three times 🙌', '10m', 34],
  ['Ronald R.', 'Once your account is active every single product post adds up fast', '13m', 17],
  ['Diana K.', 'Four posts in the morning and four at night keeps my income steady', '17m', 22],
  ['Victor S.', 'Reached out to support and they guided me in less than two minutes', '21m', 15],
  ['Evelyn H.', 'Received my payout today without any waiting at all ❤️', '26m', 31],
  ['George C.', 'Great side income for students or anyone on a lunch break', '30m', 20],
  ['Doris W.', 'Phones and sneakers are my favorite items to share daily', '35m', 26],
  ['Simon B.', 'Grateful to my friend who sent me the registration link', '41m', 16],
  ['Naomi D.', 'Paid the one-time setup fee this morning and already doubled it 😍', '48m', 40],
  ['Eliud P.', 'Always fresh items to share whenever I open the site', '53m', 13],
  ['Miriam J.', 'Just got my payout alert right now, thank you team 🙏', '1h', 37],
  ['Fred T.', 'So easy to follow even if you are completely new to online earning', '1h', 21],
  ['Esther Y.', 'Customer care actually responds fast whenever you need help', '2h', 18],
  ['Sam A.', 'Shared this with three coworkers and everyone is loving it 👍', '2h', 24],
  ['Ruth F.', 'My balance stays safely saved even when I close my browser', '3h', 19],
  ['Brian E.', 'Posted on Facebook and WhatsApp today and made a solid profit', '4h', 29],
  ['Lydia V.', 'Love the new balance and net profit layout, super clear to track', '5h', 33],
];

const FRENCH_COMMENTS: Array<[string, string, string, number]> = [
  ['Benoit L.', 'Je viens de retirer mes gains il y a cinq minutes, super rapide 🔥', '1m', 23],
  ['Salome N.', 'Le nouveau design est magnifique et les paiements arrivent vite', '4m', 18],
  ['Ismael M.', 'Jai rejoint la chaine WhatsApp pour suivre toutes les nouveautes', '7m', 26],
  ['Pauline G.', 'Troisieme retrait cette semaine, merci beaucoup Frusahub 🙌', '10m', 32],
  ['Karim R.', 'Chaque produit publie augmente directement mon solde', '14m', 16],
  ['Tatiana K.', 'Quatre publications le matin et le soir, revenu regulier', '19m', 21],
  ['Lionel S.', 'Le service client repond tres vite et aide vraiment', '25m', 15],
  ['Zoe H.', 'Paiement recu aujourdhui sans aucune attente ❤️', '31m', 29],
  ['Moussa C.', 'Parfait pour gagner un revenu en plus pendant les pauses', '40m', 19],
  ['Dorothee W.', 'Super simple meme sur un telephone ordinaire', '52m', 24],
];

const ARABIC_COMMENTS: Array<[string, string, string, number]> = [
  ['بكر ل.', 'سحبت أرباحي قبل خمس دقائق فقط، سريع جداً 🔥', '1m', 24],
  ['سلمى ن.', 'التصميم الجديد رائع جداً والمدفوعات فورية كالعادة', '5m', 19],
  ['عيسى م.', 'انضممت لقناة واتساب وأحصل على كل التحديثات يومياً', '9m', 27],
  ['ريم ج.', 'ثالث سحب لي هذا الأسبوع، شكراً جزيلاً 🙌', '14m', 33],
  ['كريم ر.', 'كل منتج أنشره يضاف ربحه مباشرة إلى الرصيد', '20m', 17],
  ['ندى ك.', 'خدمة العملاء متعاونة جداً وترد بسرعة', '29m', 22],
  ['طارق س.', 'مناسب جداً لزيادة الدخل اليومي من الهاتف فقط ❤️', '41m', 30],
  ['هند و.', 'بسيط وواضح جداً والرصيد محفوظ دائماً', '55m', 21],
];

const PORTUGUESE_COMMENTS: Array<[string, string, string, number]> = [
  ['Bruno L.', 'Acabei de sacar meus ganhos ha cinco minutos, muito rapido 🔥', '1m', 22],
  ['Salma N.', 'O novo visual ficou lindo e os pagamentos continuam na hora', '5m', 18],
  ['Isaias M.', 'Entrei no canal do WhatsApp e acompanho tudo por la', '10m', 26],
  ['Paula G.', 'Terceiro saque essa semana, muito obrigada Frusahub 🙌', '16m', 31],
  ['Caio R.', 'Cada produto publicado aumenta meu saldo imediatamente', '24m', 16],
  ['Tatiana K.', 'O atendimento ao cliente responde super rapido', '35m', 20],
  ['Lucas S.', 'Excelente para fazer uma renda extra pelo celular ❤️', '48m', 28],
];

const GERMAN_COMMENTS: Array<[string, string, string, number]> = [
  ['Bastian L.', 'Gerade vor fuenf Minuten ausgezahlt, extrem schnell 🔥', '1m', 21],
  ['Selina N.', 'Das neue Design sieht stark aus und Auszahlungen kommen sofort', '6m', 17],
  ['Ilias M.', 'Bin dem WhatsApp-Kanal beigetreten fuer taegliche Updates', '12m', 25],
  ['Paula G.', 'Schon die dritte Auszahlung diese Woche, top 🙌', '19m', 30],
  ['Kilian R.', 'Jeder geteilte Artikel erhoeht das Guthaben direkt', '28m', 16],
  ['Tanja K.', 'Der Kundenservice antwortet richtig schnell und freundlich ❤️', '40m', 22],
];

const SPANISH_COMMENTS: Array<[string, string, string, number]> = [
  ['Bruno L.', 'Acabo de retirar mis ganancias hace cinco minutos, rapidisimo 🔥', '1m', 22],
  ['Salma N.', 'El nuevo diseno se ve increible y los pagos siguen al instante', '6m', 18],
  ['Ismael M.', 'Me uni al canal de WhatsApp para recibir todas las novedades', '12m', 26],
  ['Paula G.', 'Tercer retiro esta semana, muchas gracias Frusahub 🙌', '19m', 31],
  ['Carlos R.', 'Cada producto publicado suma saldo al momento', '28m', 17],
  ['Tatiana K.', 'La atencion al cliente responde enseguida ❤️', '42m', 24],
];

function buildList(rows: Array<[string, string, string, number]>, prefix: string): SocialComment[] {
  return rows.map(([author, text, timeAgo, likes], idx) => ({
    id: `${prefix}-${idx + 1}`,
    author,
    text,
    timeAgo,
    likes,
    avatarBg: AVATAR_COLORS[idx % AVATAR_COLORS.length],
  }));
}

export function getCommentsForLang(lang: AppLang): SocialComment[] {
  switch (lang) {
    case 'sw':
      return buildList(SWAHILI_COMMENTS, 'sw');
    case 'fr':
      return buildList(FRENCH_COMMENTS, 'fr');
    case 'ar':
      return buildList(ARABIC_COMMENTS, 'ar');
    case 'pt':
      return buildList(PORTUGUESE_COMMENTS, 'pt');
    case 'de':
      return buildList(GERMAN_COMMENTS, 'de');
    case 'es':
      return buildList(SPANISH_COMMENTS, 'es');
    case 'en':
    case 'am':
    case 'so':
    default:
      return buildList(ENGLISH_COMMENTS, 'en');
  }
}
