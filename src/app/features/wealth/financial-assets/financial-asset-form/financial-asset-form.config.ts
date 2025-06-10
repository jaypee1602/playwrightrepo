import { FinancialAssetType, FinancialAssetTypeEnum } from '@app/shared/models';
import { z, ZodObject } from 'zod';

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export type FinancialAssetsFormTypeConfig = ZodObject<any, any, any>;

export type FinancialAssetsFormConfig = Partial<
  Record<FinancialAssetTypeEnum, FinancialAssetsFormTypeConfig>
>;

export type AssetNameCheckFunction = (name: string) => Promise<boolean>;

/**
 * Warning
 * If something is changed here, remember that it will then apply to all asset types. 
 * If it should only apply to one type, it must be adapted below and 
 * perhaps even transferred from here to all definitions below.
 */
const createFinancialAssetSchema = (checkAssetName: AssetNameCheckFunction) =>
  z.object({
    type: z.literal(FinancialAssetTypeEnum.VEHICLE).describe('financialAssets.type'),
    id: z.number().or(z.string()).nullable().optional().describe('financialAssets.id'),
    unitId: z.number().or(z.string()).or(z.string()).describe('financialAssets.assignedTo'),
    documents: z
      .array(
        z.object({
          id: z.number().or(z.string()),
          fileMeta: z.object({
            name: z.string(),
          }),
        }),
      )
      .nullable()
      .optional()
      .describe('financialAssets.documents.documents'),
    profilePicture: z
      .string()
      .or(z.instanceof(File))
      .nullable()
      .optional()
      .describe('financialAssets.profilePicture'),
    name: z
      .string()
      .min(1)
      .refine(checkAssetName, { message: 'financialAssets.name_unique' })
      .describe('financialAssets.name'),
    notes: z.string().nullable().optional().describe('financialAssets.notes'),
  });

export const financialAssetsFormConfig = (
  type: FinancialAssetType,
  checkAssetName: AssetNameCheckFunction,
): FinancialAssetsFormTypeConfig => {
  const c: FinancialAssetsFormConfig = {
    [FinancialAssetTypeEnum.VEHICLE]: createFinancialAssetSchema(checkAssetName).extend({
      location: z.string().nullable().optional().describe('financialAssets.location'),
      acquisitionValue: z.number().min(0).describe('financialAssets.purchasePrice'),
      marketValue: z.number().nullable().optional().describe('financialAssets.marketValueEur'),
      acquisitionDate: z.date().nullable().optional().describe('financialAssets.purchaseDate'),
    }),
    [FinancialAssetTypeEnum.YACHT]: createFinancialAssetSchema(checkAssetName).extend({
      location: z.string().nullable().optional().describe('financialAssets.location'),
      acquisitionValue: z.number().nullable().optional().describe('financialAssets.purchasePrice'),
      marketValue: z.number().nullable().optional().describe('financialAssets.marketValueEur'),
      acquisitionDate: z.date().nullable().optional().describe('financialAssets.purchaseDate'),
    }),
    [FinancialAssetTypeEnum.JEWELRY]: createFinancialAssetSchema(checkAssetName).extend({
      location: z.string().nullable().optional().describe('financialAssets.location'),
      acquisitionValue: z.number().nullable().optional().describe('financialAssets.purchasePrice'),
      marketValue: z.number().nullable().optional().describe('financialAssets.marketValueEur'),
      acquisitionDate: z.date().nullable().optional().describe('financialAssets.purchaseDate'),
    }),
    [FinancialAssetTypeEnum.PRECIOUS_METAL]: createFinancialAssetSchema(checkAssetName).extend({
      location: z.string().nullable().optional().describe('financialAssets.location'),
      acquisitionValue: z.number().nullable().optional().describe('financialAssets.purchasePrice'),
      marketValue: z.number().nullable().optional().describe('financialAssets.marketValueEur'),
      acquisitionDate: z.date().nullable().optional().describe('financialAssets.purchaseDate'),
    }),
    [FinancialAssetTypeEnum.ARTWORK]: createFinancialAssetSchema(checkAssetName).extend({
      location: z.string().nullable().optional().describe('financialAssets.location'),
      acquisitionValue: z.number().nullable().optional().describe('financialAssets.purchasePrice'),
      marketValue: z.number().nullable().optional().describe('financialAssets.marketValueEur'),
      acquisitionDate: z.date().nullable().optional().describe('financialAssets.purchaseDate'),
    }),
    [FinancialAssetTypeEnum.OTHER]: createFinancialAssetSchema(checkAssetName).extend({
      location: z.string().nullable().optional().describe('financialAssets.location'),
      acquisitionValue: z.number().nullable().optional().describe('financialAssets.purchasePrice'),
      marketValue: z.number().nullable().optional().describe('financialAssets.marketValueEur'),
      acquisitionDate: z.date().nullable().optional().describe('financialAssets.purchaseDate'),
    }),
    [FinancialAssetTypeEnum.REAL_ESTATE]: createFinancialAssetSchema(checkAssetName).extend({
      type: z.literal(FinancialAssetTypeEnum.REAL_ESTATE).describe('financialAssets.type'),
      location: z.string().nullable().optional().describe('financialAssets.location'),
      acquisitionValue: z.number().nullable().optional().describe('financialAssets.purchasePrice'),
      marketValue: z.number().nullable().optional().describe('financialAssets.marketValueEur'),
      originalMortgageAmount: z
        .number()
        .nullable()
        .optional()
        .describe('financialAssets.originalMortgageAmount'),
      currentLoanBalance: z.number().nullable().optional().describe('financialAssets.currentLoanBalance'),
      freeMortgageLien: z.number().nullable().optional().describe('financialAssets.freeMortgageLien'),
      yearOfConstruction: z.number().nullable().optional().describe('financialAssets.yearOfConstruction'),
      surfaceArea: z.number().nullable().optional().describe('financialAssets.surfaceArea'),
      numberOfResidentialUnits: z
        .number()
        .nullable()
        .optional()
        .describe('financialAssets.numberOfResidentialUnits'),
      acquisitionDate: z.date().nullable().optional().describe('financialAssets.purchaseDate'),
    }),
    [FinancialAssetTypeEnum.LOAN]: createFinancialAssetSchema(checkAssetName).extend({
      name: z.string().min(1).describe('financialAssets.name'),
      location: z.string().nullable().optional().describe('financialAssets.location'),
      acquisitionValue: z.number().nullable().optional().describe('financialAssets.purchasePrice'),
      marketValue: z.number().nullable().optional().describe('financialAssets.marketValueEur'),
      acquisitionDate: z.date().nullable().optional().describe('financialAssets.purchaseDate'),
    }),
    [FinancialAssetTypeEnum.BANK_ACCOUNT]: createFinancialAssetSchema(checkAssetName).extend({
      provider: z.string().nullable().optional().describe('financialAssets.provider'),
      acquisitionValue: z.number().nullable().optional().describe('financialAssets.purchasePrice'),
      marketValue: z.number().nullable().optional().describe('financialAssets.marketValueEur'),
      acquisitionDate: z.date().nullable().optional().describe('financialAssets.purchaseDate'),
    }),
    [FinancialAssetTypeEnum.INVESTMENT_ACCOUNT]: createFinancialAssetSchema(checkAssetName).extend({
      provider: z.string().nullable().optional().describe('financialAssets.provider'),
      acquisitionValue: z.number().nullable().optional().describe('financialAssets.purchasePrice'),
      marketValue: z.number().nullable().optional().describe('financialAssets.portfolioValue'),
      acquisitionDate: z.date().nullable().optional().describe('financialAssets.purchaseDate'),
    }),
    [FinancialAssetTypeEnum.CRYPTO_CURRENCY]: createFinancialAssetSchema(checkAssetName).extend({
      wallet: z.string().nullable().optional().describe('financialAssets.cryptoWallet'),
      tokenValue: z.number().nullable().optional().describe('financialAssets.tokenValue'),
      tokenAmount: z.number().nullable().optional().describe('financialAssets.tokenAmount'),
      acquisitionValue: z.number().nullable().optional().describe('financialAssets.investedAmount'),
      acquisitionDate: z.date().nullable().optional().describe('financialAssets.purchaseDate'),
    }),
    [FinancialAssetTypeEnum.RETIREMENT_PROVISION]: createFinancialAssetSchema(checkAssetName).extend({
      provider: z.string().nullable().optional().describe('financialAssets.provider'),
      acquisitionValue: z.number().nullable().optional().describe('financialAssets.sumOfPayments'),
      maturityBenefit: z.number().nullable().optional().describe('financialAssets.maturityBenefit'),
      repurchaseValue: z.number().nullable().optional().describe('financialAssets.repurchaseValue'),
      acquisitionDate: z.date().nullable().optional().describe('financialAssets.startDate'),
    }),
    [FinancialAssetTypeEnum.PRIVATE_EQUITY]: createFinancialAssetSchema(checkAssetName).extend({
      shares: z.number().nullable().optional().describe('financialAssets.shares'),
      marketValue: z.number().nullable().optional().describe('financialAssets.marketValueEur'),
      acquisitionValue: z.number().nullable().optional().describe('financialAssets.capitalAmount'),
      acquisitionDate: z.date().nullable().optional().describe('financialAssets.startDate'),
    }),
  };

  return c[type];
};
