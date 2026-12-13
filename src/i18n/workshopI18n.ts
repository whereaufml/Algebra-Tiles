import { AppLanguage, TileSign, TileType } from '../types/algebra';

export const LANGUAGE_STORAGE_KEY = 'algebra_tiles_language_v1';

export interface LanguageStorageLike {
  getItem: (key: string) => string | null;
  setItem: (key: string, value: string) => void;
}

function getSafeBrowserStorage(customStorage?: LanguageStorageLike): LanguageStorageLike | null {
  if (customStorage) return customStorage;
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      return window.localStorage;
    }
  } catch {
    return null;
  }
  return null;
}

export function loadLanguagePreference(customStorage?: LanguageStorageLike): AppLanguage {
  const storage = getSafeBrowserStorage(customStorage);
  if (!storage) return 'en';
  try {
    const raw = storage.getItem(LANGUAGE_STORAGE_KEY);
    return raw === 'id' ? 'id' : 'en';
  } catch {
    return 'en';
  }
}

export function saveLanguagePreference(
  lang: AppLanguage,
  customStorage?: LanguageStorageLike
): boolean {
  const storage = getSafeBrowserStorage(customStorage);
  if (!storage) return false;
  try {
    storage.setItem(LANGUAGE_STORAGE_KEY, lang);
    return true;
  } catch {
    return false;
  }
}

export function getTermLabelLocalized(type: TileType, lang: AppLanguage = 'en'): string {
  if (lang === 'id') {
    if (type === 'x2') return 'x² (suku kuadrat x)';
    if (type === 'xy') return 'xy (suku silang variabel)';
    if (type === 'y2') return 'y² (suku kuadrat y)';
    if (type === 'x') return 'x (suku linear x)';
    if (type === 'y') return 'y (suku linear y)';
    return '1 (konstanta)';
  }
  if (type === 'x2') return 'x² (quadratic x-term)';
  if (type === 'xy') return 'xy (cross-variable term)';
  if (type === 'y2') return 'y² (quadratic y-term)';
  if (type === 'x') return 'x (linear x-term)';
  if (type === 'y') return 'y (linear y-term)';
  return '1 (constant)';
}

export function getTileRatioMeta(
  type: TileType,
  lang: AppLanguage = 'en'
): { family: string; ratio: string } {
  if (lang === 'id') {
    const map: Record<TileType, { family: string; ratio: string }> = {
      x2: { family: 'Keluarga X', ratio: 'Persegi 5 × 5 (x²)' },
      x: { family: 'Keluarga X', ratio: 'Batang 5 × 2 (x)' },
      '1': { family: 'Keluarga X', ratio: 'Satuan 2 × 2 (1)' },
      y: { family: 'Keluarga Y', ratio: 'Batang 7 × 2 (y)' },
      xy: { family: 'Keluarga Y', ratio: 'Persegi panjang 5 × 7 (xy)' },
      y2: { family: 'Keluarga Y', ratio: 'Persegi 7 × 7 (y²)' },
    };
    return map[type];
  }
  const map: Record<TileType, { family: string; ratio: string }> = {
    x2: { family: 'X Family', ratio: '5 × 5 square (x²)' },
    x: { family: 'X Family', ratio: '5 × 2 bar (x)' },
    '1': { family: 'X Family', ratio: '2 × 2 unit (1)' },
    y: { family: 'Y Family', ratio: '7 × 2 bar (y)' },
    xy: { family: 'Y Family', ratio: '5 × 7 rectangle (xy)' },
    y2: { family: 'Y Family', ratio: '7 × 7 square (y²)' },
  };
  return map[type];
}

export function getPaletteTileName(type: TileType, sign: TileSign, lang: AppLanguage = 'en'): string {
  const s = sign === 1 ? '+' : '−';
  const sym = type === 'x2' ? 'x²' : type === 'y2' ? 'y²' : type;
  if (lang === 'id') {
    return type === '1' ? `Ubin Satuan ${s}1` : `Ubin ${s}${sym}`;
  }
  return type === '1' ? `${s}1 Unit Tile` : `${s}${sym} Tile`;
}

export interface WorkshopTextBundle {
  header: {
    title: string;
    modeExplore: string;
    modeEquation: string;
    modeEquationShort: string;
    modeArea: string;
    storageUnavailable: string;
    lastAutoSaved: (time: string) => string;
    autoSaveReady: string;
    savedAtShort: (time: string) => string;
    autoSaveShort: string;
    historyLabel: string;
    stepsShort: string;
    undo: string;
    redo: string;
    newWorkspace: string;
    newWorkspaceShort: string;
    fullscreenEnter: string;
    fullscreenExit: string;
    labOptionsAria: string;
    languageGroupAria: string;
    switchToEn: string;
    switchToId: string;
  };
  banners: {
    corruptedWarning: string;
    storageUnavailableNotice: string;
    newWorkspaceReady: string;
    restoredTitle: string;
    restoredDetail: (time: string | null) => string;
    restoredFeedback: string;
    close: string;
    confirmNewTitle: string;
    confirmNewQuestion: string;
    confirmNewNote: string;
    cancel: string;
    confirmNewButton: string;
  };
  palette: {
    title: string;
    collapsedLabel: string;
    dragOrTap: string;
    expandAria: string;
    collapseAria: string;
    familyFilterAria: string;
    all: string;
    xFamily: string;
    yFamily: string;
    yFamilyTag: string;
    yFamilySubtitle: string;
    tapModeActive: string;
    tapCanvasPrompt: string;
    quickAddAria: (name: string) => string;
    selectOrDragAria: (name: string, label: string) => string;
    drawerTitle: string;
    openDrawer: string;
    hideDrawer: string;
    tapBadge: (label: string) => string;
  };
  workspace: {
    defaultFeedback: string;
    emptyTitle: string;
    emptyBody: string;
    zoomOut: string;
    zoomIn: string;
    resetZoom: string;
    pan: string;
    panToggleAria: string;
    panBanner: string;
    moveGroupBanner: string;
    resetView: string;
    resetViewAria: string;
    tilesWord: string;
    groupBadgeAria: (label: string, count: number) => string;
    zeroPairBadge: string;
    cancelledBadge: string;
    zeroPairMenuAria: string;
    matchZeroPairs: string;
    separate: string;
    closeZeroPairMenuAria: string;
    selectedGroupLabel: (count: number, tileLabel: string) => string;
    closeGroupMenuAria: string;
    deleteGroupPrompt: (count: number, label: string) => string;
    yesDelete: string;
    ungroup: string;
    moveGroup: string;
    addLikeTile: string;
    deleteGroup: string;
    groupLikeTerms: string;
    groupSelected: (count: number) => string;
    combineTerms: string;
    clearCancelled: string;
    selectMultiple: string;
    grid: string;
    deleteSelected: (count: number) => string;
    reset: string;
    confirmResetAria: string;
    confirmResetPrompt: string;
    yesResetBoard: string;
    symbolicTitleLegacy: string;
    solidPosLegend: string;
    negStripeLegend: string;
    fadedLegend: string;
    undoOrClearHint: string;
  };
  rightPanel: {
    symbolicLabel: string;
    rawPrefix: string;
    check: string;
    activeTiles: string;
    fadedTiles: string;
    zeroPairs: string;
    groupsWord: string;
    negativeKey: string;
    fadedKey: string;
    inspectorTitle: string;
    expandInspectorAria: string;
    collapseInspectorAria: string;
    clearSelectionAria: string;
    moreSelected: (n: number) => string;
    statusLabel: string;
    statusActive: string;
    statusCancelled: string;
    groupWord: string;
    duplicate: string;
    remove: string;
    inspectorEmptyHint: string;
    guideTitle: string;
    hint: string;
    explainResult: string;
    guideBody: string;
    shortcutsHint: string;
    quickStartersTitle: string;
    explanationLabel: string;
    hintText: string;
    starterLoaded: (label: string) => string;
  };
  feedback: {
    undoExplore: string;
    redoExplore: string;
    undoEquation: string;
    redoEquation: string;
    placedTile: (label: string) => string;
    addedTile: (label: string) => string;
    duplicatedTile: (label: string) => string;
    removedTiles: (count: number) => string;
    ungroupedTiles: (count: number) => string;
    snappedTiles: (count: number, label: string) => string;
    unlikeMismatch: (a: string, b: string) => string;
    checkActiveExpression: (expr: string) => string;
    movedGroup: (label: string, count: number) => string;
    ungroupedBack: (label: string, count: number, tileLabel: string) => string;
    ungroupedSimple: string;
    addedLikeTileToGroup: (count: number, label: string) => string;
    removedGroup: (label: string, count: number) => string;
    removedGroupSimple: string;
    oppositeSignsSelected: string;
    groupedSelected: (count: number, label: string) => string;
    emptyWorkspace: string;
    groupedAll: (expr: string) => string;
    workspaceCleared: string;
  };
  equation: {
    chooseSample: string;
    title: string;
    subtitle: string;
    bothSides: string;
    leftOnly: string;
    rightOnly: string;
    addPrefix: string;
    matchZeroPairs: string;
    clearCancelled: string;
    checkSolution: string;
    balanceOk: string;
    balanceBad: string;
    leftSide: string;
    rightSide: string;
    emptyZero: string;
    balancedWord: string;
    tiltedWord: string;
    currentActiveEq: string;
    activeTiles: string;
    fadedTiles: string;
    legendPos: string;
    legendNeg: string;
    legendFaded: string;
  };
  area: {
    kicker: string;
    coreTitle: string;
    extTitle: string;
    coreSubtitle: string;
    extSubtitle: string;
    tabCore: string;
    tabExt: string;
    productResult: string;
    numGroupsLabel: (k: number) => string;
    insideConstLabel: (a: number) => string;
    firstFactorLabel: (a: number) => string;
    secondFactorLabel: (b: number) => string;
    groupShort: (idx: number) => string;
    mathNoteTitle: string;
    mathNotePrefix: string;
    mathNoteMiddle: string;
    mathNoteSuffix: string;
  };
  tileAria: {
    cancelledBoard: (label: string) => string;
    activeBoard: (label: string) => string;
    cancelledGeneric: (label: string) => string;
    activeGeneric: (label: string) => string;
  };
}

const EN_BUNDLE: WorkshopTextBundle = {
  header: {
    title: 'ALGEBRA TILES LAB',
    modeExplore: 'Expression',
    modeEquation: 'Equation Balance',
    modeEquationShort: 'Equation',
    modeArea: 'Area Model',
    storageUnavailable: 'Local storage unavailable',
    lastAutoSaved: (t) => `Last auto-saved: ${t}`,
    autoSaveReady: 'Auto-save ready (LocalStorage)',
    savedAtShort: (t) => `Saved at ${t}`,
    autoSaveShort: 'Auto-save ready',
    historyLabel: 'History:',
    stepsShort: 'Steps',
    undo: 'Undo',
    redo: 'Redo',
    newWorkspace: 'New Workspace',
    newWorkspaceShort: 'New',
    fullscreenEnter: 'Enter fullscreen',
    fullscreenExit: 'Exit fullscreen',
    labOptionsAria: 'Workshop options menu',
    languageGroupAria: 'Choose language',
    switchToEn: 'Switch language to English',
    switchToId: 'Switch language to Bahasa Indonesia',
  },
  banners: {
    corruptedWarning: 'Saved workspace data was corrupted or unreadable, so a fresh workspace was started.',
    storageUnavailableNotice: 'Local storage is unavailable in this browser mode.',
    newWorkspaceReady: 'New workspace is ready. Your board and Undo/Redo history have been reset.',
    restoredTitle: 'Last work restored',
    restoredDetail: (t) =>
      `${t ? ` (saved at ${t})` : ''}. Tile layout, faded status, and Undo/Redo history are ready.`,
    restoredFeedback:
      'Last work restored from local storage. Your tile layout, faded tiles, and Undo/Redo history are ready.',
    close: 'Close',
    confirmNewTitle: 'Confirm starting a new workspace',
    confirmNewQuestion: 'Start a new workspace?',
    confirmNewNote: 'Current tile layout, equation board, and Undo/Redo history will be cleared.',
    cancel: 'Cancel',
    confirmNewButton: 'Yes, Start New Workspace',
  },
  palette: {
    title: 'Tile Palette',
    collapsedLabel: 'TILE PALETTE',
    dragOrTap: 'Drag onto canvas or tap +',
    expandAria: 'Expand Tile Palette',
    collapseAria: 'Collapse Tile Palette',
    familyFilterAria: 'Tile family filter',
    all: 'All',
    xFamily: 'X Family',
    yFamily: 'Y Family',
    yFamilyTag: 'Explore y tiles',
    yFamilySubtitle: 'Additional tile family (y, xy, y²) for multi-variable exploration.',
    tapModeActive: 'Tap Mode active:',
    tapCanvasPrompt: 'Tap canvas to place tile.',
    quickAddAria: (name) => `Quick add ${name}`,
    selectOrDragAria: (name, label) => `Select or drag ${name} (${label})`,
    drawerTitle: 'Tile Palette (X & Y Families)',
    openDrawer: 'Open Tile Palette',
    hideDrawer: 'Hide',
    tapBadge: (label) => `Tap: ${label}`,
  },
  workspace: {
    defaultFeedback:
      'Drag tiles onto the canvas, bring like tiles close to Snap, or stack + and − for a Zero Pair.',
    emptyTitle: 'Algebra Tiles Manipulation Canvas',
    emptyBody:
      'Drag x-family or y-family tiles here, or tap + to add. Bring like tiles together to snap into a group, or stack + and − to create a Zero Pair.',
    zoomOut: 'Zoom out',
    zoomIn: 'Zoom in',
    resetZoom: 'Reset zoom (100%)',
    pan: 'Pan',
    panToggleAria: 'Toggle canvas pan mode',
    panBanner: 'Pan Mode active — drag canvas background to move view',
    moveGroupBanner: 'Tap target position on canvas or drag the group directly',
    resetView: 'Reset View',
    resetViewAria: 'Reset canvas view',
    tilesWord: 'tiles',
    groupBadgeAria: (label, count) => `Group ${label} (${count} tiles). Tap for menu or drag to move`,
    zeroPairBadge: 'Zero Pair (= 0)',
    cancelledBadge: 'Cancelled (= 0)',
    zeroPairMenuAria: 'Selected zero pair actions',
    matchZeroPairs: 'Match Zero Pairs',
    separate: 'Separate',
    closeZeroPairMenuAria: 'Close zero pair menu',
    selectedGroupLabel: (count, tileLabel) => `Selected Group (${count} ${tileLabel} tiles)`,
    closeGroupMenuAria: 'Close group menu',
    deleteGroupPrompt: (count, label) => `Delete all ${count} tiles in group ${label}?`,
    yesDelete: 'Yes, Delete',
    ungroup: 'Ungroup',
    moveGroup: 'Move Group',
    addLikeTile: 'Add Like Tile',
    deleteGroup: 'Delete Group',
    groupLikeTerms: 'Group Like Terms',
    groupSelected: (count) => `Group (${count})`,
    combineTerms: 'Combine Terms',
    clearCancelled: 'Clear Cancelled Tiles',
    selectMultiple: 'Select Multiple',
    grid: 'Grid',
    deleteSelected: (count) => `Delete (${count})`,
    reset: 'Reset',
    confirmResetAria: 'Confirm workspace reset',
    confirmResetPrompt: 'Clear all tiles from the current workspace?',
    yesResetBoard: 'Yes, Reset Board',
    symbolicTitleLegacy: 'SYMBOLIC REPRESENTATION',
    solidPosLegend: 'Solid = active positive',
    negStripeLegend: 'Pale + red stripes = active negative',
    fadedLegend: 'Faded = cancelled zero pair (not counted)',
    undoOrClearHint: 'Use Undo to reactivate or Clear Cancelled Tiles to remove faded history.',
  },
  rightPanel: {
    symbolicLabel: 'Symbolic Expression',
    rawPrefix: 'raw:',
    check: 'Check',
    activeTiles: 'Active Tiles:',
    fadedTiles: 'Faded Tiles:',
    zeroPairs: 'Zero pairs:',
    groupsWord: 'groups',
    negativeKey: 'Negative',
    fadedKey: 'Faded (=0)',
    inspectorTitle: 'Tile Inspector',
    expandInspectorAria: 'Expand Tile Inspector',
    collapseInspectorAria: 'Collapse Tile Inspector',
    clearSelectionAria: 'Clear tile selection',
    moreSelected: (n) => `+${n} more`,
    statusLabel: 'Status:',
    statusActive: 'Active (counted)',
    statusCancelled: 'Faded (cancelled)',
    groupWord: 'Group',
    duplicate: 'Duplicate',
    remove: 'Remove',
    inspectorEmptyHint:
      'Select any tile or snapped group on the canvas to inspect its term family, dimensions, status, duplicate it, or ungroup.',
    guideTitle: 'Exploration Guide',
    hint: 'Hint',
    explainResult: 'Explain Result',
    guideBody:
      'Explore both X Family (x², x, 1) and Y Family (y, xy, y²) tiles. Unlike terms like x and y stay distinct, while + and − tiles of the exact same type form Zero Pairs.',
    shortcutsHint: 'Shortcuts: Ctrl/Cmd+Z Undo · Ctrl/Cmd+Y Redo · Del Remove selected',
    quickStartersTitle: 'Quick Starters',
    explanationLabel: 'Explanation:',
    hintText:
      'Exploration Hint: Drag like tiles together to snap them into a group, or stack + and − of the same type to form a Zero Pair.',
    starterLoaded: (label) => `Loaded starter layout: ${label}`,
  },
  feedback: {
    undoExplore: 'Previous step restored (Undo).',
    redoExplore: 'Step reapplied (Redo).',
    undoEquation: 'Previous equation step restored (Undo).',
    redoEquation: 'Equation step reapplied (Redo).',
    placedTile: (label) => `Placed ${label} tile in workspace.`,
    addedTile: (label) => `Added ${label} tile.`,
    duplicatedTile: (label) => `Duplicated ${label} tile.`,
    removedTiles: (count) => `Removed ${count} selected tile(s).`,
    ungroupedTiles: (count) => `Ungrouped into ${count} individual tiles.`,
    snappedTiles: (count, label) => `${count} like tiles snapped together to form group ${label}.`,
    unlikeMismatch: (a, b) => `Unlike terms cannot be grouped! ${a} and ${b} were placed separately.`,
    checkActiveExpression: (expr) => `Active expression on board: ${expr}.`,
    movedGroup: (label, count) => `Moved group ${label} (${count} tiles).`,
    ungroupedBack: (label, count, tileLabel) =>
      `Group ${label} was ungrouped back into ${count} separate ${tileLabel} tiles.`,
    ungroupedSimple: 'Group separated into individual tiles.',
    addedLikeTileToGroup: (count, label) =>
      `Added 1 like tile. Group now contains ${count} tiles (${label}).`,
    removedGroup: (label, count) => `Removed group ${label} (${count} tiles) from workspace.`,
    removedGroupSimple: 'Group removed.',
    oppositeSignsSelected:
      'Selected tiles have opposite signs (+ and −). Use "Match Zero Pairs" to simplify zero pairs.',
    groupedSelected: (count, label) => `Grouped ${count} tiles into ${label}.`,
    emptyWorkspace: 'Workspace is currently empty.',
    groupedAll: (expr) => `Tiles grouped by like terms (${expr}). Unlike terms stay separate.`,
    workspaceCleared: 'Workspace has been cleared.',
  },
  equation: {
    chooseSample: 'Choose a sample equation:',
    title: 'Equation Balance Operations',
    subtitle:
      'Choose an operation target (Left Side, Right Side, or Both Sides Balanced), then add tiles.',
    bothSides: 'Both Sides (Balanced)',
    leftOnly: 'Left Side Only',
    rightOnly: 'Right Side Only',
    addPrefix: 'Add',
    matchZeroPairs: 'Match Zero Pairs',
    clearCancelled: 'Clear Cancelled Tiles',
    checkSolution: 'Check Solution',
    balanceOk: 'Balance Status: Equation Balanced',
    balanceBad: 'Balance Status: Unbalanced!',
    leftSide: 'Left Side',
    rightSide: 'Right Side',
    emptyZero: 'Empty (0)',
    balancedWord: 'Balanced',
    tiltedWord: 'Tilted',
    currentActiveEq: 'CURRENT ACTIVE EQUATION:',
    activeTiles: 'Active Tiles:',
    fadedTiles: 'Faded Tiles:',
    legendPos: 'Solid = active positive (counted)',
    legendNeg: 'Pale + red stripes = active negative (counted)',
    legendFaded: 'Faded = cancelled zero pair, not counted',
  },
  area: {
    kicker: 'VISUAL MULTIPLICATION MODEL · AREA & TILE GROUPS',
    coreTitle: 'Scalar × Expression in Parentheses: k(x + a)',
    extTitle: 'Extension: Multiplying Two Binomials (x + a)(x + b)',
    coreSubtitle:
      'Core focus: adjust the number of groups k and constant a to explore the distributive property k(x + a) = kx + ka.',
    extSubtitle: 'Optional extension to explore an area model with positive quadratic terms.',
    tabCore: 'Core: k(x + a)',
    tabExt: 'Extension: (x + a)(x + b)',
    productResult: 'PRODUCT RESULT',
    numGroupsLabel: (k) => `Number of Groups (k): ${k}`,
    insideConstLabel: (a) => `Constant Inside Parentheses (x + ${a}): ${a}`,
    firstFactorLabel: (a) => `First Factor Constant (x + ${a}): ${a}`,
    secondFactorLabel: (b) => `Second Factor Constant (x + ${b}): ${b}`,
    groupShort: (idx) => `Grp ${idx}`,
    mathNoteTitle: 'Math Note:',
    mathNotePrefix: 'Core multiplication focuses on',
    mathNoteMiddle: 'using repeated tile groups. The',
    mathNoteSuffix: 'extension tab applies to positive terms as an introduction to the area model.',
  },
  tileAria: {
    cancelledBoard: (label) => `${label} tile (faded — cancelled as zero pair)`,
    activeBoard: (label) => `${label} tile on board`,
    cancelledGeneric: (label) => `${label} tile (cancelled as zero pair, not counted)`,
    activeGeneric: (label) => `${label} tile`,
  },
};

const ID_BUNDLE: WorkshopTextBundle = {
  header: {
    title: 'LAB UBIN ALJABAR',
    modeExplore: 'Ekspresi',
    modeEquation: 'Neraca Persamaan',
    modeEquationShort: 'Persamaan',
    modeArea: 'Model Luas',
    storageUnavailable: 'Penyimpanan lokal tidak tersedia',
    lastAutoSaved: (t) => `Tersimpan otomatis: ${t}`,
    autoSaveReady: 'Simpan otomatis siap (LocalStorage)',
    savedAtShort: (t) => `Disimpan pukul ${t}`,
    autoSaveShort: 'Simpan otomatis siap',
    historyLabel: 'Riwayat:',
    stepsShort: 'Langkah',
    undo: 'Undo',
    redo: 'Redo',
    newWorkspace: 'Workspace Baru',
    newWorkspaceShort: 'Baru',
    fullscreenEnter: 'Layar penuh',
    fullscreenExit: 'Keluar layar penuh',
    labOptionsAria: 'Menu opsi workshop',
    languageGroupAria: 'Pilih bahasa',
    switchToEn: 'Ganti bahasa ke English',
    switchToId: 'Ganti bahasa ke Bahasa Indonesia',
  },
  banners: {
    corruptedWarning:
      'Data workspace tersimpan rusak atau tidak dapat dibaca, sehingga workspace baru dimulai dengan aman.',
    storageUnavailableNotice: 'Penyimpanan lokal tidak tersedia pada mode peramban ini.',
    newWorkspaceReady:
      'Workspace baru siap digunakan. Susunan papan dan riwayat Undo/Redo telah direset.',
    restoredTitle: 'Pekerjaan terakhir dipulihkan',
    restoredDetail: (t) =>
      `${t ? ` (disimpan pukul ${t})` : ''}. Susunan ubin, status ubin samar, dan riwayat Undo/Redo siap dilanjutkan.`,
    restoredFeedback:
      'Pekerjaan terakhir dipulihkan dari penyimpanan lokal. Susunan ubin, ubin samar, dan riwayat Undo/Redo siap digunakan.',
    close: 'Tutup',
    confirmNewTitle: 'Konfirmasi mulai workspace baru',
    confirmNewQuestion: 'Mulai workspace baru?',
    confirmNewNote: 'Susunan ubin, papan persamaan, dan riwayat Undo/Redo saat ini akan dihapus.',
    cancel: 'Batal',
    confirmNewButton: 'Ya, Mulai Workspace Baru',
  },
  palette: {
    title: 'Palet Ubin',
    collapsedLabel: 'PALET UBIN',
    dragOrTap: 'Seret ke kanvas atau ketuk +',
    expandAria: 'Perluas Palet Ubin',
    collapseAria: 'Ciutkan Palet Ubin',
    familyFilterAria: 'Filter keluarga ubin',
    all: 'Semua',
    xFamily: 'Keluarga X',
    yFamily: 'Keluarga Y',
    yFamilyTag: 'Eksplorasi ubin y',
    yFamilySubtitle: 'Keluarga ubin tambahan (y, xy, y²) untuk eksplorasi multi-variabel.',
    tapModeActive: 'Mode Ketuk aktif:',
    tapCanvasPrompt: 'Ketuk kanvas untuk menaruh ubin.',
    quickAddAria: (name) => `Tambah cepat ${name}`,
    selectOrDragAria: (name, label) => `Pilih atau seret ${name} (${label})`,
    drawerTitle: 'Palet Ubin (Keluarga X & Y)',
    openDrawer: 'Buka Palet Ubin',
    hideDrawer: 'Tutup',
    tapBadge: (label) => `Ketuk: ${label}`,
  },
  workspace: {
    defaultFeedback:
      'Seret ubin ke kanvas, dekatkan ubin sejenis untuk Snap, atau tumpuk + dan − menjadi Pasangan Nol.',
    emptyTitle: 'Kanvas Manipulasi Ubin Aljabar',
    emptyBody:
      'Seret ubin keluarga x atau y ke sini, atau ketuk + untuk menambah. Dekatkan ubin sejenis agar menyatu dalam grup, atau tumpuk + dan − untuk membuat Pasangan Nol.',
    zoomOut: 'Perkecil',
    zoomIn: 'Perbesar',
    resetZoom: 'Reset zoom (100%)',
    pan: 'Geser',
    panToggleAria: 'Aktifkan mode geser kanvas',
    panBanner: 'Mode Geser aktif — seret latar kanvas untuk menggeser tampilan',
    moveGroupBanner: 'Ketuk posisi tujuan di kanvas atau seret grup langsung',
    resetView: 'Reset Tampilan',
    resetViewAria: 'Reset tampilan kanvas',
    tilesWord: 'ubin',
    groupBadgeAria: (label, count) =>
      `Grup ${label} (${count} ubin). Ketuk untuk menu atau seret untuk memindah`,
    zeroPairBadge: 'Pasangan Nol (= 0)',
    cancelledBadge: 'Ditiadakan (= 0)',
    zeroPairMenuAria: 'Aksi pasangan nol terpilih',
    matchZeroPairs: 'Pasangkan Pasangan Nol',
    separate: 'Pisahkan',
    closeZeroPairMenuAria: 'Tutup menu pasangan nol',
    selectedGroupLabel: (count, tileLabel) => `Grup Terpilih (${count} ubin ${tileLabel})`,
    closeGroupMenuAria: 'Tutup menu grup',
    deleteGroupPrompt: (count, label) => `Hapus seluruh ${count} ubin dalam grup ${label}?`,
    yesDelete: 'Ya, Hapus',
    ungroup: 'Pisahkan Grup',
    moveGroup: 'Pindah Grup',
    addLikeTile: 'Tambah Ubin Sejenis',
    deleteGroup: 'Hapus Grup',
    groupLikeTerms: 'Kelompokkan Suku Sejenis',
    groupSelected: (count) => `Kelompokkan (${count})`,
    combineTerms: 'Gabungkan Suku',
    clearCancelled: 'Bersihkan Ubin Samar',
    selectMultiple: 'Pilih Banyak',
    grid: 'Kisi',
    deleteSelected: (count) => `Hapus (${count})`,
    reset: 'Reset',
    confirmResetAria: 'Konfirmasi reset workspace',
    confirmResetPrompt: 'Hapus semua ubin dari workspace saat ini?',
    yesResetBoard: 'Ya, Kosongkan Papan',
    symbolicTitleLegacy: 'REPRESENTASI SIMBOLIK',
    solidPosLegend: 'Padat = positif aktif',
    negStripeLegend: 'Pucat + garis merah = negatif aktif',
    fadedLegend: 'Samar = pasangan nol ditiadakan (tidak dihitung)',
    undoOrClearHint:
      'Gunakan Undo untuk mengaktifkan kembali atau Bersihkan Ubin Samar untuk menghapus riwayat samar.',
  },
  rightPanel: {
    symbolicLabel: 'Ekspresi Simbolik',
    rawPrefix: 'mentah:',
    check: 'Periksa',
    activeTiles: 'Ubin Aktif:',
    fadedTiles: 'Ubin Samar:',
    zeroPairs: 'Pasangan nol:',
    groupsWord: 'grup',
    negativeKey: 'Negatif',
    fadedKey: 'Samar (=0)',
    inspectorTitle: 'Inspektor Ubin',
    expandInspectorAria: 'Perluas Inspektor Ubin',
    collapseInspectorAria: 'Ciutkan Inspektor Ubin',
    clearSelectionAria: 'Hapus pilihan ubin',
    moreSelected: (n) => `+${n} lainnya`,
    statusLabel: 'Status:',
    statusActive: 'Aktif (dihitung)',
    statusCancelled: 'Samar (ditiadakan)',
    groupWord: 'Grup',
    duplicate: 'Duplikat',
    remove: 'Hapus',
    inspectorEmptyHint:
      'Pilih ubin atau grup di kanvas untuk memeriksa keluarga suku, ukuran, status, menduplikat, atau memisahkan grup.',
    guideTitle: 'Panduan Eksplorasi',
    hint: 'Petunjuk',
    explainResult: 'Jelaskan Hasil',
    guideBody:
      'Jelajahi ubin Keluarga X (x², x, 1) dan Keluarga Y (y, xy, y²). Suku berbeda seperti x dan y tetap terpisah, sedangkan ubin + dan − dengan jenis sama membentuk Pasangan Nol.',
    shortcutsHint: 'Pintasan: Ctrl/Cmd+Z Undo · Ctrl/Cmd+Y Redo · Del Hapus pilihan',
    quickStartersTitle: 'Contoh Cepat',
    explanationLabel: 'Penjelasan:',
    hintText:
      'Petunjuk Eksplorasi: Seret ubin sejenis berdekatan untuk membentuk grup, atau tumpuk + dan − berjenis sama untuk membuat Pasangan Nol.',
    starterLoaded: (label) => `Contoh dimuat: ${label}`,
  },
  feedback: {
    undoExplore: 'Langkah sebelumnya dipulihkan (Undo).',
    redoExplore: 'Langkah diterapkan kembali (Redo).',
    undoEquation: 'Langkah persamaan sebelumnya dipulihkan (Undo).',
    redoEquation: 'Langkah persamaan diterapkan kembali (Redo).',
    placedTile: (label) => `Menaruh ubin ${label} ke workspace.`,
    addedTile: (label) => `Menambahkan ubin ${label}.`,
    duplicatedTile: (label) => `Menduplikat ubin ${label}.`,
    removedTiles: (count) => `Menghapus ${count} ubin terpilih.`,
    ungroupedTiles: (count) => `Dipisahkan menjadi ${count} ubin satuan.`,
    snappedTiles: (count, label) => `${count} ubin sejenis menyatu membentuk grup ${label}.`,
    unlikeMismatch: (a, b) =>
      `Suku tidak sejenis tidak dapat digabung! ${a} dan ${b} diletakkan terpisah.`,
    checkActiveExpression: (expr) => `Ekspresi aktif di papan: ${expr}.`,
    movedGroup: (label, count) => `Memindahkan grup ${label} (${count} ubin).`,
    ungroupedBack: (label, count, tileLabel) =>
      `Grup ${label} dipisahkan kembali menjadi ${count} ubin ${tileLabel} terpisah.`,
    ungroupedSimple: 'Grup dipisahkan menjadi ubin individual.',
    addedLikeTileToGroup: (count, label) =>
      `Menambahkan 1 ubin sejenis. Grup sekarang berisi ${count} ubin (${label}).`,
    removedGroup: (label, count) => `Menghapus grup ${label} (${count} ubin) dari workspace.`,
    removedGroupSimple: 'Grup dihapus.',
    oppositeSignsSelected:
      'Ubin terpilih memiliki tanda berlawanan (+ dan −). Gunakan "Pasangkan Pasangan Nol" untuk menyederhanakannya.',
    groupedSelected: (count, label) => `Mengelompokkan ${count} ubin menjadi ${label}.`,
    emptyWorkspace: 'Workspace saat ini kosong.',
    groupedAll: (expr) =>
      `Ubin dikelompokkan berdasarkan suku sejenis (${expr}). Suku berbeda tetap terpisah.`,
    workspaceCleared: 'Workspace telah dikosongkan.',
  },
  equation: {
    chooseSample: 'Pilih contoh persamaan:',
    title: 'Operasi Neraca Persamaan',
    subtitle:
      'Pilih target operasi (Ruas Kiri, Ruas Kanan, atau Kedua Ruas Seimbang), lalu tambahkan ubin.',
    bothSides: 'Kedua Ruas (Seimbang)',
    leftOnly: 'Ruas Kiri Saja',
    rightOnly: 'Ruas Kanan Saja',
    addPrefix: 'Tambah',
    matchZeroPairs: 'Pasangkan Pasangan Nol',
    clearCancelled: 'Bersihkan Ubin Samar',
    checkSolution: 'Periksa Solusi',
    balanceOk: 'Status Neraca: Persamaan Seimbang',
    balanceBad: 'Status Neraca: Tidak Seimbang!',
    leftSide: 'Ruas Kiri',
    rightSide: 'Ruas Kanan',
    emptyZero: 'Kosong (0)',
    balancedWord: 'Seimbang',
    tiltedWord: 'Miring',
    currentActiveEq: 'PERSAMAAN AKTIF SAAT INI:',
    activeTiles: 'Ubin Aktif:',
    fadedTiles: 'Ubin Samar:',
    legendPos: 'Padat = positif aktif (dihitung)',
    legendNeg: 'Pucat + garis merah = negatif aktif (dihitung)',
    legendFaded: 'Samar = pasangan nol ditiadakan, tidak dihitung',
  },
  area: {
    kicker: 'MODEL PERKALIAN VISUAL · LUAS & KELOMPOK UBIN',
    coreTitle: 'Skalar × Ekspresi dalam Kurung: k(x + a)',
    extTitle: 'Ekstensi: Perkalian Dua Binomial (x + a)(x + b)',
    coreSubtitle:
      'Fokus utama: atur jumlah kelompok k dan konstanta a untuk mengeksplorasi sifat distributif k(x + a) = kx + ka.',
    extSubtitle: 'Ekstensi opsional untuk mengeksplorasi model luas dengan suku kuadrat positif.',
    tabCore: 'Inti: k(x + a)',
    tabExt: 'Ekstensi: (x + a)(x + b)',
    productResult: 'HASIL PERKALIAN',
    numGroupsLabel: (k) => `Jumlah Kelompok (k): ${k}`,
    insideConstLabel: (a) => `Konstanta dalam Kurung (x + ${a}): ${a}`,
    firstFactorLabel: (a) => `Konstanta Faktor Pertama (x + ${a}): ${a}`,
    secondFactorLabel: (b) => `Konstanta Faktor Kedua (x + ${b}): ${b}`,
    groupShort: (idx) => `Klp ${idx}`,
    mathNoteTitle: 'Catatan Matematika:',
    mathNotePrefix: 'Perkalian inti berfokus pada',
    mathNoteMiddle: 'menggunakan kelompok ubin berulang. Tab',
    mathNoteSuffix:
      'berlaku untuk suku positif sebagai pengantar model luas.',
  },
  tileAria: {
    cancelledBoard: (label) => `Ubin ${label} (samar — ditiadakan sebagai pasangan nol)`,
    activeBoard: (label) => `Ubin ${label} di papan`,
    cancelledGeneric: (label) => `Ubin ${label} (ditiadakan sebagai pasangan nol, tidak dihitung)`,
    activeGeneric: (label) => `Ubin ${label}`,
  },
};

export function getWorkshopText(lang: AppLanguage = 'en'): WorkshopTextBundle {
  return lang === 'id' ? ID_BUNDLE : EN_BUNDLE;
}
