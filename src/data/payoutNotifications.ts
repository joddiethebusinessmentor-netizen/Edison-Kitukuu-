import type { AppLang } from '../utils/i18n';

export interface PayoutAlertItem {
  id: number;
  name: string;
  amount: number;
}

const RAW_PAYOUT_ALERTS: Array<[string, number]> = [
  ['Juma Hamis', 57600],
  ['Amina Hassan', 43200],
  ['Baraka Mushi', 84500],
  ['Neema Joseph', 36800],
  ['Kelvin Omondi', 72400],
  ['Asha Bakari', 51900],
  ['Denis Kato', 64300],
  ['Grace Wanjiku', 91200],
  ['Ramadhan Ally', 48500],
  ['Fatuma Salum', 62700],
  ['Emmanuel Njoroge', 114600],
  ['Zuhura Mohamed', 39400],
  ['Patrick Habimana', 78900],
  ['Mariam Juma', 53100],
  ['Samuel Okello', 67800],
  ['Halima Omary', 44600],
  ['David Mutua', 88300],
  ['Beatrice Niyonzima', 59200],
  ['Abdi Farah', 74500],
  ['Esther Kamau', 46700],
  ['Hassan Said', 95400],
  ['Rehema Mbwana', 38900],
  ['Brian Kipchoge', 108200],
  ['Salma Abdallah', 55400],
  ['Josephine Uwimana', 61800],
  ['Musa Ibrahim', 82100],
  ['Faith Chebet', 49300],
  ['Rashid Mwinyi', 71600],
  ['Brenda Namukasa', 41500],
  ['Peter Kimani', 126400],
  ['Hadija Athumani', 52800],
  ['Claude Ndayishimiye', 66900],
  ['Sarah Achieng', 47200],
  ['Yusuf Issa', 89700],
  ['Agnes Mwakalinga', 34600],
  ['Ronald Ssemwogerere', 76300],
  ['Mwanaisha Selemani', 58400],
  ['Eric Mugisha', 69100],
  ['Mercy Nyambura', 45900],
  ['Iddi Kassim', 93800],
  ['Lilian Massawe', 54700],
  ['Daniel Otieno', 102500],
  ['Khadija Maulid', 37800],
  ['Jean-Paul Kabongo', 81400],
  ['Tausi Rajabu', 60300],
  ['Ivan Wasswa', 73200],
  ['Joyce Wambui', 48900],
  ['Bakari Omari', 86500],
  ['Fabiola Irakoze', 51200],
  ['Mohamed Abukar', 68700],
  ['Happiness Swai', 42400],
  ['George Kariuki', 119300],
  ['Zainabu Mussa', 56100],
  ['Aline Mukamana', 63500],
  ['Shabani Nuru', 77800],
  ['Prossy Nakato', 44100],
  ['Collins Mwangi', 98600],
  ['Mwajuma Hussein', 39700],
  ['Innocent Bizimana', 70400],
  ['Rukia Said', 52300],
  ['Godfrey Mtema', 85900],
  ['Doreen Karanja', 46200],
  ['Hamisi Kondo', 64800],
  ['Chantal Uwase', 79200],
  ['Suleiman Jafar', 91700],
  ['Rosemary Mushi', 35900],
  ['Victor Ochieng', 111800],
  ['Saida Khamis', 58900],
  ['Pascal Nkurunziza', 67400],
  ['Miriam Wairimu', 49800],
  ['Abdallah Mfinanga', 83600],
  ['Annet Nabirye', 42900],
  ['Simon Macharia', 104200],
  ['Pili Ramadhani', 53600],
  ['Thierry Mbuyi', 75100],
  ['Amina Yusuf', 61200],
  ['Stephen Lema', 88900],
  ['Beatrice Muthoni', 47600],
  ['Omary Mchomvu', 69500],
  ['Sandrine Ingabire', 55800],
  ['Farah Warsame', 80300],
  ['Janeth Mollel', 40200],
  ['Nicholas Kiplagat', 116700],
  ['Maimuna Shaibu', 57100],
  ['Cedric Nsengiyumva', 65400],
  ['Carol Akinyi', 48100],
  ['Ally Mponda', 92400],
  ['Sylvia Namono', 43700],
  ['Francis Mwenda', 107900],
  ['Hawa Mgaya', 50600],
  ['Dieudonne Kalala', 74800],
  ['Nadia Hassan', 62300],
  ['Elias Chacha', 87200],
  ['Sharon Jepkorir', 45400],
  ['Rajabu Mkwawa', 68100],
  ['Clarisse Mutoni', 59700],
  ['Ismail Nur', 79600],
  ['Upendo Kileo', 38400],
  ['Benson Gitau', 122500],
  ['Mwanahamisi Juma', 54200],
  ['Fabrice Niyonkuru', 66300],
  ['Winnie Atieno', 49100],
  ['Haruna Mshana', 84900],
  ['Joanita Babirye', 41800],
  ['Timothy Kiptoo', 101300],
  ['Subira Msangi', 56700],
  ['Olivier Tuyisenge', 72900],
  ['Fardosa Ali', 60800],
  ['Josphat Mwaura', 94100],
  ['Vumilia Kavishe', 37300],
  ['Kenneth Mugabi', 76900],
  ['Rahma Seif', 51600],
  ['Blaise Tshisekedi', 89200],
  ['Tabitha Njeri', 46800],
  ['Nassoro Mbwambo', 70900],
  ['Diane Umutoni', 58200],
  ['Abdirahman Adan', 81700],
  ['Flora Lyimo', 43400],
  ['Anthony Waweru', 115400],
  ['Zaituni Bakari', 55100],
  ['Gaston Ndayizeye', 64100],
  ['Lucy Adhiambo', 47900],
  ['Khamis Makame', 90600],
  ['Ritah Namusoke', 44800],
  ['Jackson Ndegwa', 106800],
  ['Ashura Mrisho', 52100],
  ['Samuel Deng', 75600],
  ['Halima Shire', 61500],
  ['Frank Mwakibete', 86200],
  ['Purity Gathoni', 45700],
  ['Issa Mwalimu', 69800],
  ['Nadine Iradukunda', 57400],
  ['Mustafa Osman', 78400],
  ['Gloria Shirima', 39100],
  ['Lawrence Mutuku', 118900],
  ['Farida Mdoe', 53900],
  ['Arsene Kwizera', 66100],
  ['Evelyn Awuor', 48600],
  ['Seif Mtoro', 93100],
  ['Phiona Nambi', 42200],
  ['Martin Karanja', 109400],
  ['Mwatumu Chande', 56300],
  ['Serge Ilunga', 73700],
  ['Maryam Mahamud', 62100],
  ['Dickson Mbele', 85400],
  ['Celine Nyirahabimana', 46400],
  ['Hemedi Msuya', 71200],
  ['Rebecca Ajak', 59500],
  ['Charles Odhiambo', 113200],
  ['Latifa Mkumba', 40900],
  ['Boniface Mrema', 82700],
  ['Sonia Uwamahoro', 54800],
  ['Yassin Mbarak', 67900],
  ['Jackline Mwikali', 49500],
  ['Amani Ndunguru', 88100],
  ['Hafsa Abdullahi', 63200],
  ['Robert Kiiza', 77200],
  ['Salome Mushi', 44300],
  ['Elvis Gichuki', 103700],
  ['Mwanaidi Kikwete', 58700],
];

export const PAYOUT_ALERTS: PayoutAlertItem[] = RAW_PAYOUT_ALERTS.map(
  ([name, amount], idx) => ({
    id: idx + 1,
    name,
    amount,
  })
);

/**
 * Full Fisher-Yates shuffle returning a non-repeating queue of all 160 unique payout alerts.
 */
export function createShuffledPayoutQueue(): PayoutAlertItem[] {
  const arr = [...PAYOUT_ALERTS];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export function formatPayoutAlertMessage(item: PayoutAlertItem, lang: AppLang): string {
  const formattedAmount = item.amount.toLocaleString('en-US');
  switch (lang) {
    case 'en':
      return `🎉 Congratulations ${item.name} for withdrawing ${formattedAmount} TZS 💰`;
    case 'fr':
      return `🎉 Félicitations ${item.name} pour le retrait de ${formattedAmount} TZS 💰`;
    case 'rw':
      return `🎉 Amashyi ${item.name} kuko yabikuje ${formattedAmount} TZS 💰`;
    case 'rn':
      return `🎉 Turakeje ${item.name} kuko yabikuye ${formattedAmount} TZS 💰`;
    case 'so':
      return `🎉 Hambalyo ${item.name} waxa uu kala baxay ${formattedAmount} TZS 💰`;
    case 'am':
      return `🎉 እንኳን ደስ አለዎት ${item.name} ${formattedAmount} TZS አውጥተዋል 💰`;
    case 'ar':
      return `🎉 تهانينا لـ ${item.name} على سحب ${formattedAmount} TZS 💰`;
    case 'pt':
      return `🎉 Parabéns ${item.name} por levantar ${formattedAmount} TZS 💰`;
    case 'sw':
    default:
      return `🎉 Hongera ${item.name} kwa kutoa ${formattedAmount} TZS 💰`;
  }
}
