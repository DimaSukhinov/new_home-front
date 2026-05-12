export type Suggestion = {
  value: string;
  label: string;
  data?: {
    city?: string;
    street?: string;
    coordinates: [number, number];
  };
};
