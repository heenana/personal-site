export interface Nutrition {
  calories: number;
  carbs: number;
  fat: number;
  protein: number;
}

export interface PotPortion {
  ingredients: string[];
  protein: string;
}

export interface DualZoneRecipe {
  cookingFunction: string;
  cuisine: string;
  id: string;
  method: string[];
  name: string;
  nutrition: { potA: Nutrition; potB: Nutrition };
  potA: PotPortion;
  potB: PotPortion;
  shared: string[];
  side: string;
  time: string;
  treat?: boolean;
}

export interface ProteinSource {
  bestFor: string;
  name: string;
  protein: string;
  serving: string;
}

export interface VeggieSide {
  calories: string;
  how: string;
  name: string;
}
