import { useSelector } from "react-redux";
import { translations, type SupportedLanguage } from "./i18n";
import type { RootState } from "../store/store";

const useTranslation = () => {
  const language = useSelector((state: RootState) => state.setting.language);
  const lang = language as SupportedLanguage;
  const t = translations[lang];

  return { t, lang };
};

export default useTranslation;