import { DateTypes } from '@app/core/models';

export const DATE_TYPES = [
  { id: DateTypes.serviceDateEnd, name: 'Service date' },
  {
    id: DateTypes.preliminaryVatReturnDate,
    name: 'Preliminary vat return date',
  },
  { id: DateTypes.bookingDate, name: 'Booking date' },
  { id: DateTypes.documentDate, name: 'Document date' },
];

export const YEAR_RANGE = {
  min: '1920',
  max: '2039',
};
