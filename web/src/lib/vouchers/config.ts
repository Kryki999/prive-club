/* Privé — system bonów: ustawienia w jednym miejscu. */

/** Ważność bonu od wystawienia (do potwierdzenia z salonem). */
export const VOUCHER_VALID_MONTHS = 12;

/** Adres zakodowany w QR: zeskanowany zwykłym aparatem otwiera kartę bonu w panelu. */
export const PANEL_BASE = "https://prive-club.pl/panel";

/** Sesja panelu (jedno wspólne konto). */
export const SESSION_COOKIE = "pv_panel";
export const SESSION_DAYS = 30;

/** Limit prób logowania: tyle nieudanych prób z jednego adresu w oknie czasu. */
export const LOGIN_MAX_FAILS = 8;
export const LOGIN_WINDOW_MIN = 15;
