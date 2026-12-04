import { en } from "./en";
import { fa } from "./fa";
import type { Language, TranslationContent } from "./types";

export const translations: Record<Language, TranslationContent> = {
  en,
  fa,
};

export type { Language, TranslationContent };
