import { Position } from './position.model';

export interface JournalEntry {
    currency: string;
    debitPositions: Position[];
    creditPositions: Position[];
    recurring?: boolean;
    recurringStartDate?: string;
    recurringEndDate?: string;
    everyNRecurringUnit?: number;
    recurringUnit?: string;
    bookingDate?: string;
    uuid?: string;
    id?: number;
}
