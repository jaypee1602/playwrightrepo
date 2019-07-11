import { FileData } from "./fileData.model";
import { Partner } from "./partner.model";
import { Accounting } from "./accounting.model";

export interface InformationUnit {
  id: string;
  status: string;
  category: string;
  subCategory: string;
  description: string;
  prePaid: boolean;
  refObjectId: number;
  fileData : FileData;
  created: string;
  partner: Partner;
  processingUserIds: number[];
  accounting: Accounting;
  [propName: string]: any;
}
