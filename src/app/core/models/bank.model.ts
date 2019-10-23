
export interface Bank {
  id?: number;
  name: string;
  bic?: string;
  blz?: string;
  location?: string;
  city?: string;
  popularity?: number;
  health?: number;
  lastCommunicationAttempt?: string;
  lastSuccessfulCommunication?: string;
  testBank?: boolean;
  supported?: boolean;
}
