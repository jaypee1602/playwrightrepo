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
const createFinancialAssetSchema = (type: FinancialAssetTypeEnum, checkAssetName: AssetNameCheckFunction) =>
  z.object({
    type: z.literal(type).describe('financialAssets.type'),
    id: z.number().max(2147483647).or(z.string()).nullable().optional().describe('financialAssets.id'),
    unitId: z.number().max(2147483647).or(z.string()).or(z.string()).describe('financialAssets.assignedTo'),
    documents: z
      .array(
        z.object({
          id: z.number().max(2147483647).or(z.string()),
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
      .refine(checkAssetName, {
        message: 'unique',
      })
      .describe('financialAssets.name'),
    notes: z.string().nullable().optional().describe('financialAssets.notes'),
  });

export const financialAssetsFormConfig = (
  type: FinancialAssetType,
  checkAssetName: AssetNameCheckFunction,
): FinancialAssetsFormTypeConfig => {
  const c: FinancialAssetsFormConfig = {
    [FinancialAssetTypeEnum.VEHICLE]: createFinancialAssetSchema(
      FinancialAssetTypeEnum.VEHICLE,
      checkAssetName,
    ).extend({
      location: z.string().nullable().optional().describe('financialAssets.location'),
      acquisitionValue: z.number().max(2147483647).min(0).describe('financialAssets.purchasePrice'),
      marketValue: z
        .number()
        .max(2147483647)
        .nullable()
        .optional()
        .describe('financialAssets.marketValueEur'),
      acquisitionDate: z.date().nullable().optional().describe('financialAssets.purchaseDate'),
    }),
    [FinancialAssetTypeEnum.YACHT]: createFinancialAssetSchema(
      FinancialAssetTypeEnum.YACHT,
      checkAssetName,
    ).extend({
      location: z.string().nullable().optional().describe('financialAssets.location'),
      acquisitionValue: z.number().max(2147483647).min(0).describe('financialAssets.purchasePrice'),
      marketValue: z
        .number()
        .max(2147483647)
        .nullable()
        .optional()
        .describe('financialAssets.marketValueEur'),
      acquisitionDate: z.date().nullable().optional().describe('financialAssets.purchaseDate'),
    }),
    [FinancialAssetTypeEnum.JEWELRY]: createFinancialAssetSchema(
      FinancialAssetTypeEnum.JEWELRY,
      checkAssetName,
    ).extend({
      location: z.string().nullable().optional().describe('financialAssets.location'),
      acquisitionValue: z.number().max(2147483647).min(0).describe('financialAssets.purchasePrice'),
      marketValue: z
        .number()
        .max(2147483647)
        .nullable()
        .optional()
        .describe('financialAssets.marketValueEur'),
      acquisitionDate: z.date().nullable().optional().describe('financialAssets.purchaseDate'),
    }),
    [FinancialAssetTypeEnum.PRECIOUS_METAL]: createFinancialAssetSchema(
      FinancialAssetTypeEnum.PRECIOUS_METAL,
      checkAssetName,
    ).extend({
      location: z.string().nullable().optional().describe('financialAssets.location'),
      acquisitionValue: z.number().max(2147483647).min(0).describe('financialAssets.purchasePrice'),
      marketValue: z
        .number()
        .max(2147483647)
        .nullable()
        .optional()
        .describe('financialAssets.marketValueEur'),
      acquisitionDate: z.date().nullable().optional().describe('financialAssets.purchaseDate'),
    }),
    [FinancialAssetTypeEnum.ARTWORK]: createFinancialAssetSchema(
      FinancialAssetTypeEnum.ARTWORK,
      checkAssetName,
    ).extend({
      location: z.string().nullable().optional().describe('financialAssets.location'),
      acquisitionValue: z.number().max(2147483647).min(0).describe('financialAssets.purchasePrice'),
      marketValue: z
        .number()
        .max(2147483647)
        .nullable()
        .optional()
        .describe('financialAssets.marketValueEur'),
      acquisitionDate: z.date().nullable().optional().describe('financialAssets.purchaseDate'),
    }),
    [FinancialAssetTypeEnum.OTHER]: createFinancialAssetSchema(
      FinancialAssetTypeEnum.OTHER,
      checkAssetName,
    ).extend({
      location: z.string().nullable().optional().describe('financialAssets.location'),
      acquisitionValue: z.number().max(2147483647).min(0).describe('financialAssets.purchasePrice'),
      marketValue: z
        .number()
        .max(2147483647)
        .nullable()
        .optional()
        .describe('financialAssets.marketValueEur'),
      acquisitionDate: z.date().nullable().optional().describe('financialAssets.purchaseDate'),
    }),
    [FinancialAssetTypeEnum.REAL_ESTATE]: createFinancialAssetSchema(
      FinancialAssetTypeEnum.REAL_ESTATE,
      checkAssetName,
    ).extend({
      type: z.literal(FinancialAssetTypeEnum.REAL_ESTATE).describe('financialAssets.type'),
      location: z.string().nullable().optional().describe('financialAssets.location'),
      acquisitionValue: z.number().max(2147483647).min(0).describe('financialAssets.purchasePrice'),
      marketValue: z
        .number()
        .max(2147483647)
        .nullable()
        .optional()
        .describe('financialAssets.marketValueEur'),
      originalMortgageAmount: z
        .number()
        .nullable()
        .optional()
        .describe('financialAssets.originalMortgageAmount'),
      currentLoanBalance: z
        .number()
        .max(2147483647)
        .nullable()
        .optional()
        .describe('financialAssets.currentLoanBalance'),
      freeMortgageLien: z
        .number()
        .max(2147483647)
        .nullable()
        .optional()
        .describe('financialAssets.freeMortgageLien'),
      yearOfConstruction: z
        .number()
        .max(2147483647)
        .nullable()
        .optional()
        .describe('financialAssets.yearOfConstruction'),
      surfaceArea: z.number().max(2147483647).nullable().optional().describe('financialAssets.surfaceArea'),
      numberOfResidentialUnits: z
        .number()
        .nullable()
        .optional()
        .describe('financialAssets.numberOfResidentialUnits'),
      acquisitionDate: z.date().nullable().optional().describe('financialAssets.purchaseDate'),
    }),
    [FinancialAssetTypeEnum.LOAN]: createFinancialAssetSchema(
      FinancialAssetTypeEnum.LOAN,
      checkAssetName,
    ).extend({
      provider: z.string().nullable().optional().describe('financialAssets.provider'),
      marketValue: z.number().max(2147483647).describe('financialAssets.marketValueEur'),
    }),
    [FinancialAssetTypeEnum.BANK_ACCOUNT]: createFinancialAssetSchema(
      FinancialAssetTypeEnum.BANK_ACCOUNT,
      checkAssetName,
    ).extend({
      provider: z.string().nullable().optional().describe('financialAssets.provider'),
      marketValue: z.number().max(2147483647).describe('financialAssets.marketValueEur'),
    }),
    [FinancialAssetTypeEnum.INVESTMENT_ACCOUNT]: createFinancialAssetSchema(
      FinancialAssetTypeEnum.INVESTMENT_ACCOUNT,
      checkAssetName,
    ).extend({
      provider: z.string().nullable().optional().describe('financialAssets.provider'),
      acquisitionValue: z.number().max(2147483647).min(0).describe('financialAssets.purchasePrice'),
      marketValue: z.number().max(2147483647).min(0).describe('financialAssets.portfolioValue'),
    }),
    [FinancialAssetTypeEnum.CRYPTO_CURRENCY]: createFinancialAssetSchema(
      FinancialAssetTypeEnum.CRYPTO_CURRENCY,
      checkAssetName,
    ).extend({
      wallet: z.string().nullable().optional().describe('financialAssets.cryptoWallet'),
      tokenValue: z.number().max(2147483647).describe('financialAssets.tokenValue'),
      tokenAmount: z.number().max(2147483647).describe('financialAssets.tokenAmount'),
      acquisitionValue: z.number().max(2147483647).min(0).describe('financialAssets.investedAmount'),
      acquisitionDate: z.date().nullable().optional().describe('financialAssets.purchaseDate'),
    }),
    [FinancialAssetTypeEnum.RETIREMENT_PROVISION]: createFinancialAssetSchema(
      FinancialAssetTypeEnum.RETIREMENT_PROVISION,
      checkAssetName,
    ).extend({
      provider: z.string().nullable().optional().describe('financialAssets.provider'),
      marketValue: z.number().max(2147483647).describe('financialAssets.marketValueEur'),
      acquisitionValue: z.number().max(2147483647).min(0).describe('financialAssets.sumOfPayments'),
      maturityBenefit: z
        .number()
        .max(2147483647)
        .nullable()
        .optional()
        .describe('financialAssets.maturityBenefit'),
      repurchaseValue: z
        .number()
        .max(2147483647)
        .nullable()
        .optional()
        .describe('financialAssets.repurchaseValue'),
      acquisitionDate: z.date().nullable().optional().describe('financialAssets.startDate'),
    }),
    [FinancialAssetTypeEnum.PRIVATE_EQUITY]: createFinancialAssetSchema(
      FinancialAssetTypeEnum.PRIVATE_EQUITY,
      checkAssetName,
    ).extend({
      shares: z.number().max(2147483647).nullable().optional().describe('financialAssets.shares'),
      marketValue: z
        .number()
        .max(2147483647)
        .nullable()
        .optional()
        .describe('financialAssets.marketValueEur'),
      acquisitionValue: z.number().max(2147483647).min(0).describe('financialAssets.capitalAmount'),
      acquisitionDate: z.date().nullable().optional().describe('financialAssets.startDate'),
      location: z.string().nullable().optional().describe('financialAssets.location'),
    }),
  };

  return c[type];
};
