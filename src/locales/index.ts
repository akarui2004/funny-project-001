import { Locale, TranslationKey, TranslationParams } from './types';

const DEFAULT_LOCALE = 'en';

// Replace placeholders in the message with param values
function interpolate(template: string, params?: TranslationParams) {
  //
}

// what should I add description for this?
function t(key: TranslationKey, params?: TranslationParams, locale: Locale = DEFAULT_LOCALE) {
  // How can I put the locale outside of this function, and this function just use the default locale that we set it of
}