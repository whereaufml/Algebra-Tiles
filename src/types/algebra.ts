export type AppLanguage = 'en' | 'id';

export type TileType = 'x2' | 'x' | '1' | 'y2' | 'xy' | 'y';
export type TileSign = 1 | -1;
export type TileStatus = 'active' | 'cancelled';

export interface TilePosition {
  x: number;
  y: number;
}

export interface Tile {
  id: string;
  type: TileType;
  sign: TileSign;
  position: TilePosition;
  status?: TileStatus;
  groupId?: string | null;
  zeroPairId?: string | null;
}

export type WorkspaceMode = 'explore' | 'equation' | 'area';

export interface ExpressionSummary {
  x2: number;
  x: number;
  constant: number;
  y2: number;
  xy: number;
  y: number;
  posX2: number;
  negX2: number;
  posX: number;
  negX: number;
  posOne: number;
  negOne: number;
  posY2: number;
  negY2: number;
  posXY: number;
  negXY: number;
  posY: number;
  negY: number;
}

export interface EquationState {
  leftTiles: Tile[];
  rightTiles: Tile[];
  initialLeft: ExpressionSummary;
  initialRight: ExpressionSummary;
  lastActionNote: string;
  isBalanced: boolean;
  imbalanceReason?: string;
}
