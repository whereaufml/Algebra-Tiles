import { AppLanguage, EquationState, Tile, TileSign, TileType } from '../types/algebra';
import {
  clearCancelledZeroPairs,
  createTile,
  createTilesFromSpec,
  eliminateZeroPairs,
  findZeroPairs,
  formatExpression,
  summarizeTiles,
} from './MathEngine';

export function createInitialEquationState(
  leftSpec: Array<{ type: TileType; sign: TileSign; count: number }>,
  rightSpec: Array<{ type: TileType; sign: TileSign; count: number }>,
  lang: AppLanguage = 'en'
): EquationState {
  const leftTiles = createTilesFromSpec(leftSpec, 20, 24);
  const rightTiles = createTilesFromSpec(rightSpec, 20, 24);
  const eqStr = `${formatExpression(leftTiles, true)} = ${formatExpression(rightTiles, true)}`;

  return {
    leftTiles,
    rightTiles,
    initialLeft: summarizeTiles(leftTiles),
    initialRight: summarizeTiles(rightTiles),
    lastActionNote:
      lang === 'id'
        ? `Persamaan awal: ${eqStr}. Lakukan operasi yang sama pada kedua ruas agar persamaan tetap seimbang.`
        : `Initial equation: ${eqStr}. Apply the same operation to both sides to keep the equation balanced.`,
    isBalanced: true,
  };
}

export function formatEquation(leftTiles: Tile[], rightTiles: Tile[], simplified = true): string {
  return `${formatExpression(leftTiles, simplified)} = ${formatExpression(rightTiles, simplified)}`;
}

export interface EquationOperationFeedback {
  nextState: EquationState;
  isBalanced: boolean;
  message: string;
}

/**
 * Checks whether the current equation preserves mathematical equivalence
 * relative to the original equation (i.e. Left - Right === InitialLeft - InitialRight,
 * or both sides changed by the exact same algebraic delta).
 */
export function validateEquationEquality(
  leftTiles: Tile[],
  rightTiles: Tile[],
  initialLeft: { x2: number; x: number; constant: number },
  initialRight: { x2: number; x: number; constant: number },
  lang: AppLanguage = 'en'
): { isBalanced: boolean; reason?: string } {
  const left = summarizeTiles(leftTiles);
  const right = summarizeTiles(rightTiles);

  const deltaLeft = {
    x2: left.x2 - initialLeft.x2,
    x: left.x - initialLeft.x,
    constant: left.constant - initialLeft.constant,
  };
  const deltaRight = {
    x2: right.x2 - initialRight.x2,
    x: right.x - initialRight.x,
    constant: right.constant - initialRight.constant,
  };

  const diffX2 = deltaLeft.x2 - deltaRight.x2;
  const diffX = deltaLeft.x - deltaRight.x;
  const diffConst = deltaLeft.constant - deltaRight.constant;

  if (diffX2 === 0 && diffX === 0 && diffConst === 0) {
    return { isBalanced: true };
  }

  const changedSideIsLeft =
    deltaLeft.x2 !== deltaRight.x2 ||
    deltaLeft.x !== deltaRight.x ||
    deltaLeft.constant !== deltaRight.constant
      ? Math.abs(deltaLeft.x2) + Math.abs(deltaLeft.x) + Math.abs(deltaLeft.constant) >
        Math.abs(deltaRight.x2) + Math.abs(deltaRight.x) + Math.abs(deltaRight.constant)
      : null;

  const changedSide =
    changedSideIsLeft === true
      ? lang === 'id'
        ? 'Ruas Kiri'
        : 'Left Side'
      : changedSideIsLeft === false
      ? lang === 'id'
        ? 'Ruas Kanan'
        : 'Right Side'
      : lang === 'id'
      ? 'salah satu ruas'
      : 'one side';

  return {
    isBalanced: false,
    reason:
      lang === 'id'
        ? `Peringatan Neraca: ${changedSide} berubah tanpa operasi yang sama di ruas lainnya! Selalu terapkan operasi yang identik pada kedua ruas untuk menjaga kesamaan.`
        : `Balance Warning: The ${changedSide} changed without the same operation on the other side! Always apply identical operations to both sides to preserve equality.`,
  };
}

export function applyTileToEquationSide(
  state: EquationState,
  side: 'left' | 'right' | 'both',
  type: TileType,
  sign: TileSign,
  count = 1,
  lang: AppLanguage = 'en'
): EquationOperationFeedback {
  const addTilesToSide = (existing: Tile[]): Tile[] => {
    const next = [...existing];
    for (let i = 0; i < count; i += 1) {
      const idx = next.length;
      next.push(
        createTile(type, sign, {
          x: 20 + (idx % 4) * 74,
          y: 24 + Math.floor(idx / 4) * 86,
        })
      );
    }
    return next;
  };

  const nextLeft = side === 'left' || side === 'both' ? addTilesToSide(state.leftTiles) : state.leftTiles;
  const nextRight =
    side === 'right' || side === 'both' ? addTilesToSide(state.rightTiles) : state.rightTiles;

  const balanceCheck = validateEquationEquality(
    nextLeft,
    nextRight,
    state.initialLeft,
    state.initialRight,
    lang
  );

  const symbol = type === 'x2' ? 'x²' : type === '1' ? '' : 'x';
  const signStr = sign === 1 ? '+' : '−';
  const qtyStr = type === '1' ? String(count) : count === 1 ? '' : String(count);
  const termStr = `${signStr}${qtyStr}${symbol}`;
  const eqStr = formatEquation(nextLeft, nextRight, true);

  let message = '';
  if (side === 'both') {
    message = balanceCheck.isBalanced
      ? lang === 'id'
        ? `Operasi seimbang: menambahkan ${termStr} ke kedua ruas. Persamaan tetap seimbang (${eqStr}).`
        : `Balanced operation: added ${termStr} to both sides. The equation remains balanced (${eqStr}).`
      : balanceCheck.reason ||
        (lang === 'id' ? 'Persamaan tidak seimbang.' : 'The equation is unbalanced.');
  } else {
    message = balanceCheck.isBalanced
      ? lang === 'id'
        ? `Kedua ruas kembali seimbang: ${eqStr}.`
        : `Both sides are balanced again: ${eqStr}.`
      : balanceCheck.reason!;
  }

  return {
    nextState: {
      ...state,
      leftTiles: nextLeft,
      rightTiles: nextRight,
      isBalanced: balanceCheck.isBalanced,
      imbalanceReason: balanceCheck.reason,
      lastActionNote: message,
    },
    isBalanced: balanceCheck.isBalanced,
    message,
  };
}

export function eliminateEquationZeroPairs(
  state: EquationState,
  lang: AppLanguage = 'en'
): EquationOperationFeedback {
  const leftRes = eliminateZeroPairs(state.leftTiles, { lang });
  const rightRes = eliminateZeroPairs(state.rightTiles, { lang });

  const totalRemoved = leftRes.removedCount + rightRes.removedCount;
  const balanceCheck = validateEquationEquality(
    leftRes.remainingTiles,
    rightRes.remainingTiles,
    state.initialLeft,
    state.initialRight,
    lang
  );
  const eqStr = formatEquation(leftRes.remainingTiles, rightRes.remainingTiles, true);

  const message =
    totalRemoved > 0
      ? lang === 'id'
        ? `Menghilangkan ${totalRemoved} pasangan nol! Ubin pasangan nol samar tidak lagi dihitung, menyisakan persamaan aktif ${eqStr}.`
        : `Cancelled ${totalRemoved} zero pair(s)! Faded zero-pair tiles are no longer counted, leaving the active equation ${eqStr}.`
      : lang === 'id'
      ? 'Tidak ada pasangan nol aktif untuk disederhanakan di kedua ruas persamaan.'
      : 'There are no active zero pairs to simplify on either side of the equation.';

  return {
    nextState: {
      ...state,
      leftTiles: leftRes.remainingTiles,
      rightTiles: rightRes.remainingTiles,
      isBalanced: balanceCheck.isBalanced,
      imbalanceReason: balanceCheck.reason,
      lastActionNote: message,
    },
    isBalanced: balanceCheck.isBalanced,
    message,
  };
}

export function clearEquationCancelledTiles(
  state: EquationState,
  lang: AppLanguage = 'en'
): EquationOperationFeedback {
  const leftClear = clearCancelledZeroPairs(state.leftTiles, lang);
  const rightClear = clearCancelledZeroPairs(state.rightTiles, lang);
  const totalCleared = leftClear.clearedCount + rightClear.clearedCount;
  const eqStr = formatEquation(leftClear.remainingTiles, rightClear.remainingTiles, true);

  const message =
    totalCleared > 0
      ? lang === 'id'
        ? `Membersihkan ${totalCleared} ubin pasangan nol samar. Persamaan aktif tetap ${eqStr}.`
        : `Cleared ${totalCleared} faded zero-pair tile(s). The active equation remains ${eqStr}.`
      : lang === 'id'
      ? 'Tidak ada ubin samar yang perlu dibersihkan pada papan neraca persamaan.'
      : 'There are no faded tiles to clear on the equation balance board.';

  return {
    nextState: {
      ...state,
      leftTiles: leftClear.remainingTiles,
      rightTiles: rightClear.remainingTiles,
      lastActionNote: message,
    },
    isBalanced: state.isBalanced,
    message,
  };
}

export function checkEquationSolved(
  state: EquationState,
  expectedValue?: number,
  lang: AppLanguage = 'en'
): { solved: boolean; message: string } {
  const balance = validateEquationEquality(
    state.leftTiles,
    state.rightTiles,
    state.initialLeft,
    state.initialRight,
    lang
  );

  if (!balance.isBalanced) {
    return {
      solved: false,
      message:
        balance.reason ||
        (lang === 'id'
          ? 'Persamaan belum seimbang! Pastikan setiap operasi diterapkan sama pada ruas kiri dan ruas kanan.'
          : 'The equation is not balanced yet! Make sure every operation is applied equally to both the left and right sides.'),
    };
  }

  const leftPairs = findZeroPairs(state.leftTiles);
  const rightPairs = findZeroPairs(state.rightTiles);
  if (leftPairs.length > 0 || rightPairs.length > 0) {
    return {
      solved: false,
      message:
        lang === 'id'
          ? 'Kedua ruas sudah seimbang! Sekarang klik "Pasangkan Pasangan Nol" untuk meniadakan ubin berlawanan dan mengisolasi x.'
          : 'Both sides are balanced! Now click "Match Zero Pairs" to cancel opposite tiles and isolate x.',
    };
  }

  const left = summarizeTiles(state.leftTiles);
  const right = summarizeTiles(state.rightTiles);

  const leftIsSingleX = left.x2 === 0 && left.x === 1 && left.constant === 0;
  const rightIsConstant = right.x2 === 0 && right.x === 0;

  const rightIsSingleX = right.x2 === 0 && right.x === 1 && right.constant === 0;
  const leftIsConstant = left.x2 === 0 && left.x === 0;

  if (leftIsSingleX && rightIsConstant) {
    if (expectedValue !== undefined && right.constant !== expectedValue) {
      return {
        solved: false,
        message:
          lang === 'id'
            ? `Hasil saat ini adalah x = ${right.constant}. Periksa kembali operasi seimbang kamu.`
            : `Current result is x = ${right.constant}. Double-check your balanced operations.`,
      };
    }
    return {
      solved: true,
      message:
        lang === 'id'
          ? `Bagus sekali! Persamaan seimbang dan terselesaikan menjadi x = ${right.constant}.`
          : `Great job! The equation is balanced and solved to give x = ${right.constant}.`,
    };
  }

  if (rightIsSingleX && leftIsConstant) {
    if (expectedValue !== undefined && left.constant !== expectedValue) {
      return {
        solved: false,
        message:
          lang === 'id'
            ? `Hasil saat ini adalah ${left.constant} = x. Periksa kembali operasi seimbang kamu.`
            : `Current result is ${left.constant} = x. Double-check your balanced operations.`,
      };
    }
    return {
      solved: true,
      message:
        lang === 'id'
          ? `Bagus sekali! Persamaan seimbang dan terselesaikan menjadi x = ${left.constant}.`
          : `Great job! The equation is balanced and solved to give x = ${left.constant}.`,
    };
  }

  const eqStr = formatEquation(state.leftTiles, state.rightTiles, true);
  return {
    solved: false,
    message:
      lang === 'id'
        ? `Persamaan saat ini ${eqStr}. Sisakan satu ubin +x di satu ruas dan konstanta di ruas lainnya.`
        : `Current equation is ${eqStr}. Isolate a single +x tile on one side and constants on the other side.`,
  };
}
