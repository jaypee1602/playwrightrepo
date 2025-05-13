import { provideIcons as _provideIcons } from '@ng-icons/core';

import * as bootstrapIcons from '@ng-icons/bootstrap-icons';
import * as heroOutlineIcons from '@ng-icons/heroicons/outline';
import * as heroSolidIcons from '@ng-icons/heroicons/solid';
import * as materialBaselineIcons from '@ng-icons/material-icons/baseline';
import * as materialOutlineIcons from '@ng-icons/material-icons/outline';
import * as monoIcons from '@ng-icons/mono-icons';

export const provideIcons = () =>
  _provideIcons({
    ...materialBaselineIcons,
    ...materialOutlineIcons,
    ...heroOutlineIcons,
    ...heroSolidIcons,
    ...bootstrapIcons,
    ...monoIcons,
  });
