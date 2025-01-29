import i18n from "i18next";
import { indonesian } from "@shared/i18n";
import { LocalStorage } from "@shared/utilities";

let lang = LocalStorage.getLanguage();

if (!lang) {
  lang = {
    id: "ID",
    language: "Indonesia",
  };

  LocalStorage.setLanguage(lang);
}

i18n
  .init({
    resources: {
      ID: {
        translation: indonesian,
      },
    },
    lng: lang.id,
    interpolation: {
      escapeValue: false,
    },
  });

export default i18n;
