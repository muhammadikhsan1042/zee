import { LanguageStoreValue, LocalStorageInterface } from "./LocalStorage.type";

class LocalStorageClass implements LocalStorageInterface {
  setLanguage(value: LanguageStoreValue) {
    window.localStorage.setItem("zee-i8next", JSON.stringify(value));
  }

  getLanguage(): LanguageStoreValue {
    const lang = window.localStorage.getItem("zee-i8next");
    return lang ? JSON.parse(lang) : undefined;
  }

  setIdentifier() {
    const identifier = String.random(64);
    window.localStorage.setItem("zee-identifier", identifier);
  }

  getIdentifier(): string | null {
    return window.localStorage.getItem("zee-identifier");
  }

  removeIdentifier() {
    window.localStorage.removeItem("zee-identifier");
  }
}

export const LocalStorage: LocalStorageInterface = new LocalStorageClass();
