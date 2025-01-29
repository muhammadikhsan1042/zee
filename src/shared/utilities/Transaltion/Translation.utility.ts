import i18n from "@config/I18n.config";
import { KeyTranslation } from "./Translation.type";

export const t = (key: KeyTranslation) => i18n.t(key);
