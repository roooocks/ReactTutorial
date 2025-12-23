import { useSettingStore } from "../store/settingStore";
import { translations, type SupportedLanguage } from "./i18n";

const useTranslation = () => {
  const language = useSettingStore((state) => state.language);
  const lang = language as SupportedLanguage;
  const t = translations[lang];

  return { t, lang };
};

export default useTranslation;