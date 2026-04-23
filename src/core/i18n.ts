type Language = "tr" | "en";

interface Translations {
  scanStarted: string;
  noFindings: string;
  success: string;
  error: string;
  potentialLeak: string;
  potentialLeaks: string;
  selectDetail: string;
  closeReport: string;
  leakDetails: string;
  match: string;
  file: string;
  line: string;
  gitInfo: string;
  hash: string;
  author: string;
  date: string;
  cleanupWizard: string;
  cleanupWarning: string;
  dataToDelete: string;
  affected: string;
  attention: string;
  cleanupRules: string[];
  cancelAndBack: string;
  confirm: string;
  cleaningProgress: string;
  cleanupSuccess: string;
  backToList: string;
  unknownCommand: string;
  helpHint: string;
  noLeakClosed: string;
  notReadyToPush: string;
  forcePushNote: string;
}

const tr: Translations = {
  scanStarted: "noLeak t\u00fcm Git ge\u00e7mi\u015fini tar\u0131yor...",
  noFindings: "Analiz tamamland\u0131. Herhangi bir s\u0131z\u0131nt\u0131 tespit edilmedi.",
  success: "BA\u015eARILI",
  error: "HATA",
  potentialLeak: "potansiyel s\u0131z\u0131nt\u0131",
  potentialLeaks: "potansiyel s\u0131z\u0131nt\u0131",
  selectDetail: "Detaylar\u0131 incelemek i\u00e7in se\u00e7in",
  closeReport: "Raporu Kapat",
  leakDetails: "SIZINTI DETAYLARI",
  match: "E\u015fle\u015fme",
  file: "Dosya",
  line: "Sat\u0131r",
  gitInfo: "G\u0130T B\u0130LG\u0130LER\u0130",
  hash: "Hash",
  author: "Yazar",
  date: "Tarih",
  cleanupWizard: "GE\u00c7M\u0130\u015e TEM\u0130ZLEME S\u0130H\u0130RBAZI",
  cleanupWarning: "Se\u00e7ilen s\u0131z\u0131nt\u0131 t\u00fcm Git ge\u00e7mi\u015finden kal\u0131c\u0131 olarak silinecektir.",
  dataToDelete: "Silinecek Veri",
  affected: "Etkilenen",
  attention: "D\u0130KKAT",
  cleanupRules: [
    "Bu i\u015flem Git ge\u00e7mi\u015fini yeniden yazar.",
    "\u0130\u015flem bitti\u011finde 'git push --force' yapman\u0131z gerekecektir.",
    "Di\u011fer ekip \u00fcyelerinin repoyu tekrar klonlamas\u0131 gerekebilir."
  ],
  cancelAndBack: "\u0130ptal Et ve Geri D\u00f6n",
  confirm: "ONAYLIYORUM",
  cleaningProgress: "Git ge\u00e7mi\u015fi temizleniyor...",
  cleanupSuccess: "S\u0131z\u0131nt\u0131 t\u00fcm ge\u00e7mi\u015ften ba\u015far\u0131yla silindi!",
  backToList: "Listeye Geri D\u00f6n",
  unknownCommand: "Bilinmeyen komut",
  helpHint: "Yard\u0131m i\u00e7in --help kullan\u0131n.",
  noLeakClosed: "noLeak kapat\u0131ld\u0131.",
  notReadyToPush: "NOT:",
  forcePushNote: "De\u011fi\u015fikliklerin uzak sunucuda (GitHub vb.) ge\u00e7erli olmas\u0131 i\u00e7in 'git push origin --force' komutunu \u00e7al\u0131\u015ft\u0131rmay\u0131 unutmay\u0131n."
};

const en: Translations = {
  scanStarted: "noLeak is scanning all Git history...",
  noFindings: "Analysis complete. No leaks detected.",
  success: "SUCCESS",
  error: "ERROR",
  potentialLeak: "potential leak",
  potentialLeaks: "potential leaks",
  selectDetail: "Select to view details",
  closeReport: "Close Report",
  leakDetails: "LEAK DETAILS",
  match: "Match",
  file: "File",
  line: "Line",
  gitInfo: "GIT INFORMATION",
  hash: "Hash",
  author: "Author",
  date: "Date",
  cleanupWizard: "HISTORY CLEANUP WIZARD",
  cleanupWarning: "The selected leak will be permanently removed from all Git history.",
  dataToDelete: "Data to Delete",
  affected: "Affected",
  attention: "WARNING",
  cleanupRules: [
    "This operation rewrites the Git history.",
    "You will need to 'git push --force' when finished.",
    "Other team members may need to re-clone the repository."
  ],
  cancelAndBack: "Cancel and Go Back",
  confirm: "I CONFIRM",
  cleaningProgress: "Cleaning Git history...",
  cleanupSuccess: "Leak successfully deleted from all history!",
  backToList: "Back to List",
  unknownCommand: "Unknown command",
  helpHint: "Use --help for help.",
  noLeakClosed: "noLeak closed.",
  notReadyToPush: "NOTE:",
  forcePushNote: "To make changes effective on the remote (GitHub etc.), don't forget to run 'git push origin --force'."
};

const languages = { tr, en };
export let currentLang: Language = "tr";

export function setLanguage(lang: string) {
  if (lang === "en" || lang === "tr") {
    currentLang = lang;
  }
}

export function t() {
  return languages[currentLang];
}
