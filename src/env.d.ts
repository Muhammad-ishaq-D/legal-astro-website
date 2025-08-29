interface Locale {
  code: string;
  name: string;
  shortName: string;
}

declare namespace App {
  interface Locals {
    locales: Locale[];
    defaultLocale: string;
  }
}
