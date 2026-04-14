export interface ProofPoint {
  type: 'stat' | 'quote' | 'case_study';
  text: string;
  source?: string;
}

export interface BattleCard {
  id: string;
  type: 'competitor' | 'objection' | 'feature_comparison';
  title: string;
  category: string;
  tags: string[];
  competitor?: string;
  objection?: string;
  responseFramework: string;
  keyDifferentiators: string[];
  proofPoints: ProofPoint[];
  avoidSaying: string[];
  lastUpdated: string;
  createdBy: string;
  isArchived: boolean;
}

export interface Tag {
  id: string;
  name: string;
  color: string;
}

export type CardType = BattleCard['type'];
export type ProofPointType = ProofPoint['type'];

export interface SearchResult {
  item: BattleCard;
  score: number;
  matches?: ReadonlyArray<{
    key?: string;
    value?: string;
    indices: ReadonlyArray<readonly [number, number]>;
  }>;
}
