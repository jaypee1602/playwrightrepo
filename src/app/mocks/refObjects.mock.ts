import {RefObject} from '@app/core/models';

import faker from 'faker';
faker.locale = 'de';
import { Generator } from '@mangm/ts-mock-generator';

const generator = new Generator('./tsconfig.json');

generator.add<RefObject>('RefObject', 'created', faker.date.past());
generator.add<RefObject>('RefObject', 'updated', faker.date.past());
generator.add<RefObject>('RefObject', 'lastName', 'Michelson');


const data = generator.generate<RefObject>('./src/app/core/models/refObject.model.ts', 'RefObject',
  {
    includeAllProps: true,
    primitiveValues: {
      number: 1
    }
  }
) as RefObject;

export const refObjectMock = data;

export const refObjectsMocksArray: RefObject[] = [
  { ...data },
  {
    ...data,
    id: 2
  },
  {
    ...data,
    id: 3,
    isInitialized: false
  }
];
