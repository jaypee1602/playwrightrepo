export interface Bank {
  id: number;
  name: string;
  bic: string;
  blz: string;
  location: string;
  city: string;
  isTestBank?: boolean;
  popularity: number;
  testBank?: boolean;
}
