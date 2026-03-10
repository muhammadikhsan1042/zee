// Import data lokalisasi dari file JSON terpisah.
import auth from "./Auth.i18n.json";
import editor from "./Editor.i18n.json";
import error from "./Error.i18n.json";
import global from "./Global.i18n.json";
import header from "./Header.i18n.json";
import response from "./Response.i18n.json";
import menu from "./Menu.i18n.json";

/**
 * Objek lokalisasi multi-bahasa yang digabungkan dari semua file i18n JSON.
 * Penggabungan dilakukan secara dangkal (shallow merge).
 *
 * @type {TransformedData}
 */
const multiLangTransformedData: TransformedData = Object.merge(
    auth,
    editor,
    error,
    global,
    header,
    response,
    menu,
)

/**
 * @typedef {Object.<string, string>} LanguageMapping
 * Objek pemetaan yang menghubungkan kunci bahasa (misalnya, "ID", "EN")
 * dengan nama variabel keluaran yang diinginkan (misalnya, "indonesian", "english").
 */
const languageMapping = {
  "ID": "indonesian",
  "EN": "english",
};

/**
 * @typedef {Object.<string, string>} MultiLangValue
 * Objek yang berisi nilai string untuk setiap kunci bahasa di tingkat terdalam.
 */
type MultiLangValue = { [langKey: string]: string };

/**
 * @typedef {Object.<string, MultiLangValue | TransformedData>} TransformedData
 * Struktur data lokalisasi yang telah digabungkan, di mana setiap teks
 * berada di dalam objek yang berisi kunci bahasa.
 */
type TransformedData = {
  [key: string]: MultiLangValue | TransformedData;
};

/**
 * @typedef {Object.<string, string | OriginalData>} OriginalData
 * Struktur data lokalisasi yang telah dikembalikan ke format aslinya
 * (nilai string langsung), spesifik untuk satu bahasa.
 */
type OriginalData = {
  [key: string]: string | OriginalData;
};

/**
 * @typedef {Object.<string, OriginalData>} SplitLocalizationResult
 * Objek hasil akhir yang berisi objek OriginalData, dipisahkan per bahasa.
 */
type SplitLocalizationResult = {
  [languageName: string]: OriginalData;
};

/**
 * Fungsi rekursif untuk mengekstrak string berdasarkan satu kunci bahasa.
 * Fungsi ini menelusuri objek bertingkat hingga menemukan kunci bahasa yang dicari
 * dan mengembalikan nilainya (string).
 *
 * @param {TransformedData} data - Objek lokalisasi multi-bahasa yang bertingkat.
 * @param {string} langKey - Kunci bahasa yang akan diekstrak (misalnya, 'ID', 'EN').
 * @returns {OriginalData} Objek lokalisasi dalam format asli untuk bahasa tersebut.
 */
function extractSingleLanguage(data: TransformedData, langKey: string): OriginalData {
  const extractedData: OriginalData = {};

  for (const key in data) {
    if (data.hasOwnProperty(key)) {
      const value = data[key];

      // Cek kasus dasar: jika objek memiliki kunci bahasa yang dicari (level terdalam)
      if (typeof value === 'object' && value !== null && langKey in value) {
        extractedData[key] = (value as MultiLangValue)[langKey];

      // Cek kasus rekursif: jika nilainya adalah objek dan bukan nilai bahasa
      } else if (typeof value === 'object' && value !== null) {
        extractedData[key] = extractSingleLanguage(value as TransformedData, langKey);
      }
      // Nilai yang tidak memiliki kunci bahasa yang dicari akan diabaikan.
    }
  }

  return extractedData;
}

/**
 * Fungsi utama untuk memisahkan data lokalisasi multi-bahasa yang telah digabungkan
 * menjadi objek terpisah, diindeks berdasarkan nama bahasa yang ditentukan.
 *
 * @param {TransformedData} transformedData - Data lokalisasi yang telah digabungkan.
 * @param {LanguageMapping} langMap - Objek pemetaan dari kunci bahasa ke nama variabel.
 * @returns {SplitLocalizationResult} Objek yang berisi data lokalisasi yang dipisahkan per bahasa.
 */
function splitLocalizationByLang(
  transformedData: TransformedData,
  langMap: { [langKey: string]: string }
): SplitLocalizationResult {
  const result: SplitLocalizationResult = {};

  for (const langKey in langMap) {
    if (langMap.hasOwnProperty(langKey)) {
      const langName = langMap[langKey];
      // Ekstrak data spesifik bahasa tersebut
      result[langName] = extractSingleLanguage(transformedData, langKey);
    }
  }

  return result;
}

export const localization = splitLocalizationByLang(multiLangTransformedData, languageMapping);