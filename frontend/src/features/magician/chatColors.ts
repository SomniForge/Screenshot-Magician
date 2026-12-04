import { t } from '@/i18n';
import type { ColorMapping } from './types';

// Chat lines come from the GTA World server, so each server language needs its own wording here
// (independent of the site's UI language). Turkish server phrases are included alongside English:
//   phone: "Name (telefon): ..." and "[TELEFON] Name diyor ki: ..."; speech: "Name diyor ki: ...".

// Prefix the Turkish server puts before the other party's phone lines; skipped when checking who is speaking.
export const PHONE_LINE_PREFIX_PATTERN = /^\[TELEFON\]\s*/i;

export const colorMappings: ColorMapping[] = [
  {
    pattern: /^\*\* \[S: .+? \| CH: .+?\]/i,
    color: 'rgb(214, 207, 140)',
    fullLine: true
  },
  {
    pattern: /\(cellphone\)|\(telefon\)|^\[TELEFON\]/i,
    color: 'rgb(251, 247, 36)',
    fullLine: true,
    checkPlayerName: true
  },
  {
    pattern: /Message from\s+[^:]+:/i,
    color: 'rgb(251, 247, 36)',
    fullLine: true
  },
  {
    pattern: /Message sent to\s+[^:]+:/i,
    color: 'rgb(237, 168, 65)',
    fullLine: true
  },
  { pattern: /says:|shouts:|diyor ki:/i, color: 'rgb(241, 241, 241)' },
  { pattern: /\(Car\)/i, color: 'rgb(251, 247, 36)' },
  {
    pattern: /^\*[^\n]* flips a coin and lands it on (?:Tails|Heads) \(\(COIN\)\)/i,
    color: 'rgb(194, 163, 218)',
    splitPattern: /(Tails|Heads)/i,
    markerColor: 'rgb(251, 247, 36)'
  },
  {
    pattern: /^\*[^\n]* flips a coin and lands it on (?:Tails|Heads) \(\(COIN\)\)/i,
    color: 'rgb(194, 163, 218)',
    splitPattern: /(\(\(COIN\)\))/,
    markerColor: 'rgb(255, 255, 255)'
  },
  { pattern: /^\*/, color: 'rgb(194, 163, 218)' },
  { pattern: /\bwhispers\b/i, color: 'rgb(237, 168, 65)' },
  { pattern: /\bYou paid\b|\bpaid you\b|\byou gave\b|\bgave you\b|\bYou received\b/i, color: 'rgb(86, 214, 75)' },
  { pattern: /g\)/i, color: 'rgb(255, 255, 0)' },
  // "says [low]:" / "says [lower]:" is ordinary speech in-game, so it shares the speech color.
  { pattern: /\[low\]:|\[lower\]:/i, color: 'rgb(241, 241, 241)' },
  {
    pattern: /\[!]/,
    color: 'rgb(255, 255, 255)',
    splitPattern: /(\[!])/,
    markerColor: 'rgb(255, 0, 195)'
  },
  { pattern: /\[INFO\](?::)?/, color: 'rgb(255, 255, 255)', splitPattern: /(\[INFO\](?::)?)/, markerColor: 'rgb(27, 124, 222)' },
  { pattern: /Hotwire successful/i, color: 'rgb(86, 214, 75)', fullLine: true },
  { pattern: /\[ALERT]/, color: 'rgb(255, 255, 255)', splitPattern: /(\[ALERT])/, markerColor: 'rgb(27, 124, 222)' },
  { pattern: /\[GYM]/, color: 'rgb(255, 255, 255)', splitPattern: /(\[GYM])/, markerColor: 'rgb(22, 106, 189)' },
  { pattern: /\[advertisement]/i, color: 'rgb(127, 239, 43)' },
  { pattern: /\(\( \(PM/i, color: 'rgb(239, 227, 0)' },
  { pattern: /\(\( \(/i, color: 'rgb(139, 138, 138)' },
  { pattern: /\[megaphone]/i, color: 'rgb(241, 213, 3)' },
  { pattern: /\[microphone]/i, color: 'rgb(246, 218, 3)' },
  { pattern: /\[intercom]/i, color: 'rgb(26, 131, 232)' },
  { pattern: /\[Character kill]/, color: 'rgb(240, 0, 0)', splitPattern: /(\[Character kill])/, markerColor: 'rgb(56, 150, 243)' },
  {
    pattern: /\[\$.*g\)/,
    color: 'rgb(255, 255, 0)',
    splitPattern: /(\[\$[^\]]*\])/,
    markerColor: 'rgb(86, 214, 75)'
  },
  {
    pattern: /\(\$.*g\)/,
    color: 'rgb(255, 255, 0)',
    splitPattern: /(\(\$[^\)]*\))/,
    markerColor: 'rgb(86, 214, 75)'
  },
  {
    pattern: / PH: .*g\)/,
    color: 'rgb(255, 255, 0)',
    splitPattern: /( PH: .*)/,
    markerColor: 'rgb(86, 214, 75)'
  }
];

// Swatch descriptions are i18n keys under colors.usage.* (see src/i18n/locales/en.ts).
export const defaultSwatchUsageMap = new Map<string, string[]>([
  ['rgb(255, 255, 255)', ['standardText', 'infoBody']],
  ['rgb(0, 0, 0)', ['blackBars']],
  ['rgb(214, 207, 140)', ['radio']],
  ['rgb(251, 247, 36)', ['cellphone', 'carChat', 'governmentChat']],
  ['rgb(241, 241, 241)', ['speech', 'lowChat']],
  ['rgb(194, 163, 218)', ['roleplayAction']],
  ['rgb(237, 168, 65)', ['whispers']],
  ['rgb(86, 214, 75)', ['money', 'paymentMarkers', 'success']],
  ['rgb(255, 0, 195)', ['exclamationMarkers']],
  ['rgb(27, 124, 222)', ['infoMarkers']],
  ['rgb(22, 106, 189)', ['gymMarkers']],
  ['rgb(127, 239, 43)', ['advertisements']],
  ['rgb(239, 227, 0)', ['privateMessages']],
  ['rgb(139, 138, 138)', ['ooc']],
  ['rgb(241, 213, 3)', ['megaphone']],
  ['rgb(246, 218, 3)', ['microphone']],
  ['rgb(26, 131, 232)', ['intercom']],
  ['rgb(240, 0, 0)', ['ckText']],
  ['rgb(56, 150, 243)', ['ckMarker']]
]);

export const formatSwatchLabel = (color: string, fallbackLabelKey: 'customSwatch' | 'defaultSwatch' = 'customSwatch') => {
  const uses = defaultSwatchUsageMap.get(color);
  return uses && uses.length > 0
    ? uses.map((use) => t(`colors.usage.${use}`)).join(' / ')
    : `${t(`colors.${fallbackLabelKey}`)} (${color})`;
};

/** Color of a chat line by its first matching rule; used by the home page examples. */
export const getChatLineColor = (text: string) =>
  colorMappings.find((mapping) => mapping.pattern.test(text))?.color ?? 'rgb(255, 255, 255)';
