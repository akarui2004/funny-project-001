import { DeepString, NestedKeyOf } from 'src/types';
import { en } from './templates/en';

export type LocaleMessages = DeepString<typeof en>;
export type Locale = 'en' | 'vi';

export type TranslationKey = NestedKeyOf<LocaleMessages>;
export type TranslationParams = Record<string, string | number>;
