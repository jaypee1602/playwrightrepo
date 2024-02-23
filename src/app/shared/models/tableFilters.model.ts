import { RefObject } from '@app/shared/models/refObject.model';
import { User } from '@app/shared/models/user.model';
import { Category } from '@app/shared/models/category.model';
import { Partner } from '@app/shared/models/partner.model';
import { FinancialAsset } from './financial-assets.model';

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
  | Partial<FinancialAsset>[]
  | Status[];

export type FilterItemType = RefObject | User | Partner | CategoryAugmented | Status | FinancialAsset;
