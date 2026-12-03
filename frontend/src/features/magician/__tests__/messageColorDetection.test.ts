import { describe, it, expect } from 'vitest';
import { colorMappings } from '../chatColors';

const TIMESTAMP_PREFIX_PATTERN = /^\[\d{2}:\d{2}:\d{2}\]\s*/;

const stripTimestampPrefix = (line: string) => line.replace(TIMESTAMP_PREFIX_PATTERN, '');

const detectFullLineColor = (rawLine: string, characterName?: string) => {
  const text = stripTimestampPrefix(rawLine);

  const cellphonePattern = colorMappings.find((mapping) => mapping.checkPlayerName && mapping.pattern.test(text));
  if (cellphonePattern && characterName) {
    return text.startsWith(characterName) ? 'rgb(255, 255, 255)' : cellphonePattern.color;
  }

  const fullLinePattern = colorMappings.find((mapping) => mapping.fullLine && !mapping.checkPlayerName && mapping.pattern.test(text));
  if (fullLinePattern) return fullLinePattern.color;

  const splitPattern = colorMappings.find((mapping) => mapping.splitPattern && mapping.pattern.test(text));
  if (splitPattern?.splitPattern && splitPattern.markerColor) {
    return splitPattern.color;
  }

  const genericPattern = colorMappings.find((mapping) => mapping.pattern.test(text));
  if (genericPattern) {
    return genericPattern.color;
  }

  return 'rgb(255, 255, 255)';
};

describe('Message color detection', () => {
  it('colors Message from as cellphone (yellow) and Message sent to as whisper (orange)', () => {
    const lines = [
      '[03:03:33] (iFruit 15) Message from Ruby: very nice, good job',
      '[03:03:44] (iFruit 15) Message sent to Ruby: thank u maybe more soon',
      '[03:03:53] (iFruit 15) Message from Ruby: lmk'
    ];

    const colors = lines.map((l) => detectFullLineColor(l, 'Ruby'));

    expect(colors[0]).toBe('rgb(251, 247, 36)');
    expect(colors[1]).toBe('rgb(237, 168, 65)');
    expect(colors[2]).toBe('rgb(251, 247, 36)');
  });

  it('colors action and info lines with the expected parser styles', () => {
    const lines = [
      '[03:07:36] * Raymond Toh flips a coin and lands it on Tails ((COIN))',
      '[03:07:48] * Raymond Toh flips a coin and lands it on Heads ((COIN))',
      '[03:08:18] [INFO] You\'ve begun hotwiring this vehicle.',
      '[03:09:06] Hotwire successful!'
    ];

    const colors = lines.map((l) => detectFullLineColor(l));

    expect(colors[0]).toBe('rgb(194, 163, 218)');
    expect(colors[1]).toBe('rgb(194, 163, 218)');
    expect(colors[2]).toBe('rgb(255, 255, 255)');
    expect(colors[3]).toBe('rgb(86, 214, 75)');
  });

  it('colors low and lower speech the same as normal speech', () => {
    const lines = [
      '[03:10:01] Sebz says: test',
      '[03:10:02] Sebz says [low]: test',
      '[03:10:03] Sebz says [lower]: test',
      '[03:10:04] Sebz shouts: test'
    ];

    const colors = lines.map((l) => detectFullLineColor(l));

    expect(new Set(colors)).toEqual(new Set(['rgb(241, 241, 241)']));
  });
});
