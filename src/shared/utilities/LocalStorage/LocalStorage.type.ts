export type LanguageStoreValue = {
  id: string,
  language: string,
}

export interface LocalStorageInterface {
  setLanguage : (_value: LanguageStoreValue) => void;
  getLanguage : () => LanguageStoreValue;
  setIdentifier: () => void;
  getIdentifier: () => string | null;
  removeIdentifier: () => void;
}
