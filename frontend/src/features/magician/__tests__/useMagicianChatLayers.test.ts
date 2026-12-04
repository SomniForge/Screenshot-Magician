import { computed, reactive, ref } from 'vue';
import { describe, expect, it, vi } from 'vitest';
import { DEFAULT_CHAT_LINE_WIDTH } from '../constants';
import { CensorType, type ChatOverlay } from '../types';
import { normalizeChatText, useMagicianChatLayers } from '../useMagicianChatLayers';

const createOverlay = (overrides: Partial<ChatOverlay> = {}): ChatOverlay => ({
  id: 'overlay-1',
  name: 'Chatlog 1',
  rawText: '',
  parsedLines: [],
  transform: { x: 0, y: 0, scale: 1 },
  censoredRegions: [],
  manualColorRegions: [],
  lineWidth: DEFAULT_CHAT_LINE_WIDTH,
  isHidden: false,
  isLocked: false,
  ...overrides
});

const createHarness = (initialOverlays: ChatOverlay[] = [], chatlogText = ref('')) => {
  const activeChatOverlayId = ref<string | null>(initialOverlays[0]?.id ?? null);
  const chatOverlays = ref<ChatOverlay[]>(initialOverlays);
  const selectedText = reactive({
    lineIndex: -1,
    startOffset: 0,
    endOffset: 0,
    text: ''
  });
  const trackEvent = vi.fn();

  const layers = useMagicianChatLayers({
    activeChatOverlay: computed(() =>
      chatOverlays.value.find((overlay) => overlay.id === activeChatOverlayId.value) ?? null
    ),
    activeChatOverlayId,
    characterName: ref('Avery Stone'),
    chatLineWidth: ref(DEFAULT_CHAT_LINE_WIDTH),
    chatOverlays,
    chatlogText,
    createDefaultChatTransform: () => ({ x: 24, y: 32, scale: 1 }),
    createOverlayId: () => `overlay-${chatOverlays.value.length + 1}`,
    getAnalyticsContext: () => ({ source: 'unit-test' }),
    getChatOverlayName: (_rawText, overlayIndex) => `Chatlog ${overlayIndex + 1}`,
    nextTick: () => Promise.resolve(),
    renderKey: ref(0),
    selectedText,
    showColorDialog: ref(false),
    trackEvent
  });

  return {
    activeChatOverlayId,
    chatOverlays,
    layers,
    selectedText,
    trackEvent
  };
};

describe('useMagicianChatLayers', () => {
  it('colors Turkish-server phone calls like English ones: yellow for the other party, white for you', () => {
    const { layers } = createHarness();
    const overlay = createOverlay();
    const lineColor = (text: string) => [...new Set(layers.getStyledCharacters(overlay, 0, text).map((c) => c.color))];

    const yellow = 'rgb(251, 247, 36)';
    const white = 'rgb(255, 255, 255)';

    // Turkish server (sample from a player), with the harness character name "Avery Stone".
    expect(lineColor('[TELEFON] MorsMutual Operatörü diyor ki: Aracını kaç gün sigortalamak istiyorsun?')).toEqual([yellow]);
    expect(lineColor('Avery Stone (telefon): 1.')).toEqual([white]);
    expect(lineColor('Patrick Dunphy (telefon): Yes.')).toEqual([yellow]);
    expect(lineColor('[TELEFON] Avery Stone diyor ki: Merhaba')).toEqual([white]);
    expect(lineColor('Avery Stone diyor ki: Merhaba')).toEqual(['rgb(241, 241, 241)']);

    // English server behaviour is unchanged.
    expect(lineColor('Avery Stone says (cellphone): hello')).toEqual([white]);
    expect(lineColor('Marcus Hale says (cellphone): hello')).toEqual([yellow]);
    expect(lineColor('Marcus Hale says [low]: hello')).toEqual(['rgb(241, 241, 241)']);
  });

  it('parses non-empty chat lines and strips GTA timestamp prefixes', () => {
    const { layers } = createHarness();

    expect(layers.parseChatText('[22:14:03] Avery Stone says: Hello\n\n* waves')).toEqual([
      { id: 0, text: 'Avery Stone says: Hello' },
      { id: 1, text: '* waves' }
    ]);
  });

  it('joins timestamps copied from the UCP to the message below them', () => {
    const copied = [
      '00:47:22', '[!] Dylan Foster says (to Adrian Ozuna): Charles.',
      '00:48:49', 'Mikhail Zorin shouts: Can I ask what I did?',
      '00:49:42', '* Mikhail Zorin hops out the car.',
      '00:52:03', '(( (209) Adrian Ozuna: not on my screen ))',
      '00:54:16'
    ].join('\n');
    const chatlogText = ref(copied);
    const { chatOverlays, layers } = createHarness([], chatlogText);

    layers.parseChatlog();

    expect(chatOverlays.value[0].parsedLines.map((line) => line.text)).toEqual([
      '[!] Dylan Foster says (to Adrian Ozuna): Charles.',
      'Mikhail Zorin shouts: Can I ask what I did?',
      '* Mikhail Zorin hops out the car.',
      '(( (209) Adrian Ozuna: not on my screen ))'
    ]);
    // The editor shows one message per line, so a selected line is the line that gets censored.
    expect(chatlogText.value.split('\n')[1]).toBe('[00:48:49] Mikhail Zorin shouts: Can I ask what I did?');
    expect(normalizeChatText(chatlogText.value)).toBe(chatlogText.value);
  });

  it('keeps censoring on its message when lines move', () => {
    const overlay = createOverlay({
      rawText: 'Avery Stone says: secret',
      parsedLines: [{ id: 0, text: 'Avery Stone says: secret' }],
      censoredRegions: [{ lineIndex: 0, startOffset: 18, endOffset: 24, type: CensorType.BlackBar }]
    });
    const chatlogText = ref('00:47:22\n* Avery Stone waves.\n\n00:47:30\nAvery Stone says: secret');
    const { chatOverlays, layers } = createHarness([overlay], chatlogText);

    layers.parseChatlog();

    expect(chatOverlays.value[0].censoredRegions).toEqual([
      { lineIndex: 1, startOffset: 18, endOffset: 24, type: CensorType.BlackBar }
    ]);
  });

  it('translates raw textarea offsets into displayed offsets when timestamps are hidden', () => {
    const { layers } = createHarness();

    expect(layers.getDisplayedSelectionRange('[01:02:03] Hello world', 11, 16)).toEqual({
      displayedLine: 'Hello world',
      startOffset: 0,
      endOffset: 5
    });
  });

  it('creates and selects a new overlay when parsing editor text', () => {
    const chatlogText = ref('[12:00:00] Avery Stone says: Test line\n[12:00:01] * nods');
    const activeChatOverlayId = ref<string | null>(null);
    const chatOverlays = ref<ChatOverlay[]>([]);
    const trackEvent = vi.fn();

    const layers = useMagicianChatLayers({
      activeChatOverlay: computed(() =>
        chatOverlays.value.find((overlay) => overlay.id === activeChatOverlayId.value) ?? null
      ),
      activeChatOverlayId,
      characterName: ref('Avery Stone'),
      chatLineWidth: ref(420),
      chatOverlays,
      chatlogText,
      createDefaultChatTransform: () => ({ x: 24, y: 32, scale: 1 }),
      createOverlayId: () => 'overlay-new',
      getAnalyticsContext: () => ({ source: 'unit-test' }),
      getChatOverlayName: (_rawText, overlayIndex) => `Chatlog ${overlayIndex + 1}`,
      nextTick: () => Promise.resolve(),
      renderKey: ref(0),
      selectedText: reactive({ lineIndex: -1, startOffset: 0, endOffset: 0, text: '' }),
      showColorDialog: ref(false),
      trackEvent
    });

    layers.parseChatlog();

    expect(chatOverlays.value).toEqual([
      expect.objectContaining({
        id: 'overlay-new',
        lineWidth: 420,
        name: 'Chatlog 1',
        parsedLines: [
          { id: 0, text: 'Avery Stone says: Test line' },
          { id: 1, text: '* nods' }
        ],
        transform: { x: 24, y: 32, scale: 1 }
      })
    ]);
    expect(activeChatOverlayId.value).toBe('overlay-new');
    expect(trackEvent).toHaveBeenCalledWith('parse_chatlog', expect.objectContaining({
      mode: 'create',
      parsed_lines_count: 2,
      source: 'unit-test'
    }));
  });

  it('escapes rendered chat HTML and applies manual colors plus censor classes', () => {
    const overlay = createOverlay({
      rawText: 'Avery Stone says: <secret>',
      parsedLines: [{ id: 0, text: 'Avery Stone says: <secret>' }],
      manualColorRegions: [{ lineIndex: 0, startOffset: 18, endOffset: 26, color: 'rgb(255, 0, 0)' }],
      censoredRegions: [{ lineIndex: 0, startOffset: 18, endOffset: 26, type: CensorType.BlackBar }]
    });
    const { layers } = createHarness([overlay]);

    const html = layers.buildStyledLineHtml(overlay, 0, overlay.parsedLines[0].text);

    expect(html).toContain('&lt;secret&gt;');
    expect(html).toContain('class="censored-blackbar"');
    expect(html).toContain('color: rgb(255, 0, 0); color: transparent');
    expect(html).not.toContain('<secret>');
  });

  it('renders coin flip lines with purple base, yellow coin values, and white coin markers', () => {
    const overlay = createOverlay({
      rawText: '* Raymond Toh flips a coin and lands it on Tails ((COIN))',
      parsedLines: [{ id: 0, text: '* Raymond Toh flips a coin and lands it on Tails ((COIN))' }]
    });
    const { layers } = createHarness([overlay]);

    const html = layers.buildStyledLineHtml(overlay, 0, overlay.parsedLines[0].text);

    expect(html).toContain('color: rgb(194, 163, 218)');
    expect(html).toContain('color: rgb(251, 247, 36)');
    expect(html).toContain('((COIN))');
    expect(html).toContain('color: rgb(255, 255, 255)');
  });

  it('summarizes censored regions using displayed text instead of raw timestamp text', () => {
    const overlay = createOverlay({
      rawText: '[07:30:11] Avery Stone says: secret plan',
      parsedLines: [{ id: 0, text: 'Avery Stone says: secret plan' }],
      censoredRegions: [{ lineIndex: 0, startOffset: 18, endOffset: 24, type: CensorType.Blur }]
    });
    const { layers } = createHarness([overlay]);

    expect(layers.activeCensoredRegionSummaries.value).toEqual([
      expect.objectContaining({
        id: '0:18:24',
        label: 'Line 1 · Blur',
        lineText: 'Avery Stone says: secret plan',
        preview: 'secret'
      })
    ]);
  });
});
