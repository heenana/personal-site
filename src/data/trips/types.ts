export interface Stop {
  name: string;
  note?: string;
  booked?: boolean;
}

export interface Day {
  date: string;
  weekday: string;
  city: string;
  theme?: string;
  stops: Stop[];
  stay?: string;
}

export interface DayPhoto {
  src: string;
  alt: string;
  credit?: string;
  license?: string;
  source?: string;
}
