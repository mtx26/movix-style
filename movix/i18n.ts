// Doublure : seulement le français, et les textes utiles à cette page (fr.json).
import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import fr from './fr.json';

void i18n.use(initReactI18next).init({ lng: 'fr', fallbackLng: 'fr', resources: { fr: { translation: fr } }, interpolation: { escapeValue: false } });
export const getTmdbLanguage = () => 'fr-FR';
export const getResolvedAppLanguage = () => 'fr';
export const changeLanguage = async () => {};
export default i18n;
