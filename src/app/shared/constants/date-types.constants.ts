import { DateTypes } from '@app/shared/models';

export const DATE_TYPES = [
  {
    id: DateTypes.preliminaryVatReturnDate,
    name: 'views.dateTypes.preliminaryVatReturnDate',
  },
  { id: DateTypes.serviceDateStart, name: 'views.dateTypes.serviceDate' },
  { id: DateTypes.bookingDate, name: 'views.dateTypes.bookingDate' },
  { id: DateTypes.documentDate, name: 'views.dateTypes.documentDate' },
];

export const YEAR_RANGE = {
  min: '1920',
  max: '2039',
};
