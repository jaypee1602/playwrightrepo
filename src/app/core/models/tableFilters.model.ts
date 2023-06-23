import { RefObject } from '@app/core/models/refObject.model';
import { User } from '@app/core/models/user.model';
import { Category } from '@app/core/models/category.model';
import { Partner } from '@app/core/models/partner.model';

declare interface CategoryAugmented extends Category {
  id?: string;
}

interface Status {
  id: string;
  name?: string;
}

export type FilterType =
  | Partial<RefObject>[]
  | Partial<User>[]
  | Partial<Category>[]
  | Partial<Partner>[]
  | Status[]
  | any[];

export type FilterItemType = RefObject | User | Partner | CategoryAugmented | Status;
