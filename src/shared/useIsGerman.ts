import { useTranslation } from "react-i18next";

// True while the site is shown in German. Used to swap the phone screenshots
// for their Swiss German versions in src/assets/de/ (screens with no German
// export keep the English image).
export const useIsGerman = (): boolean => {
  const { i18n } = useTranslation();
  return (i18n.resolvedLanguage || i18n.language || "").startsWith("de");
};
