import { DeepString } from 'src/types';
import { en } from './templates/en';

export type LocaleMessages = DeepString<typeof en>;
export type Locale = 'en' | 'vi';

// Recursively extracts all dot-nation leaf keys:
// error.validation.not_found | error.validation.required
type NestedKeyOf<T> = T extends object
  ? {
    [K in Extract<keyof T, string>]: T[K] extends object
    ? `${K}.${NestedKeyOf<T[K]>}`
    : K;
  }[Extract<keyof T, string>]
  : never;

export type TranslationKey = NestedKeyOf<LocaleMessages>;
export type TranslationParams = Record<string, string | number>;
