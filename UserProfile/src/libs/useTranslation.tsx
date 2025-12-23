import { useSetting } from "../context/settings/useSetting";
import { translations, type SupportedLanguage } from "./i18n";

const useTranslation = () => {
  const { preferences } = useSetting();
  const lang = preferences.language as SupportedLanguage;
  const t = translations[lang];

  return { t, lang };
};

export default useTranslation;