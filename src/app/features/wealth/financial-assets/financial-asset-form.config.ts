import { FinancialAssetType, FinancialAssetTypeEnum } from '@app/shared/models';
import { z, ZodObject } from 'zod';

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export type FinancialAssetsFormTypeConfig = ZodObject<any, any, any>;

export type FinancialAssetsFormConfig = Partial<
  Record<FinancialAssetTypeEnum, FinancialAssetsFormTypeConfig>
>;

export type AssetNameCheckFunction = (name: string) => Promise<boolean>;

const optionalInt = (description: string) =>
  z
    .number()
    .int()
    .max(2147483647)
    .or(z.string().transform((val) => (val === '' ? null : val)))
    .nullable()
    .optional()
    .describe(description);

const optionalFloat = (description: string) =>
  z
    .number()
    .max(2147483647)
    .or(z.string().transform((val) => (val === '' ? null : val)))
    .nullable()
    .optional()
    .describe(description);

const requiredFloat = (description: string) => z.number().max(2147483647).describe(description);

const optionalString = (description: string) => z.string().nullable().optional().describe(description);

const optionalDate = (description: string) => z.date().nullable().optional().describe(description);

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
    notes: optionalString('financialAssets.notes'),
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
      location: optionalString('financialAssets.location'),
      acquisitionValue: requiredFloat('financialAssets.purchasePrice'),
      marketValue: optionalFloat('financialAssets.marketValue'),
      acquisitionDate: optionalDate('financialAssets.purchaseDate'),
    }),
    [FinancialAssetTypeEnum.YACHT]: createFinancialAssetSchema(
      FinancialAssetTypeEnum.YACHT,
      checkAssetName,
    ).extend({
      location: optionalString('financialAssets.location'),
      acquisitionValue: requiredFloat('financialAssets.purchasePrice'),
      marketValue: optionalFloat('financialAssets.marketValue'),
      acquisitionDate: optionalDate('financialAssets.purchaseDate'),
    }),
    [FinancialAssetTypeEnum.JEWELRY]: createFinancialAssetSchema(
      FinancialAssetTypeEnum.JEWELRY,
      checkAssetName,
    ).extend({
      location: optionalString('financialAssets.location'),
      acquisitionValue: requiredFloat('financialAssets.purchasePrice'),
      marketValue: optionalFloat('financialAssets.marketValue'),
      acquisitionDate: optionalDate('financialAssets.purchaseDate'),
    }),
    [FinancialAssetTypeEnum.PRECIOUS_METAL]: createFinancialAssetSchema(
      FinancialAssetTypeEnum.PRECIOUS_METAL,
      checkAssetName,
    ).extend({
      location: optionalString('financialAssets.location'),
      acquisitionValue: requiredFloat('financialAssets.purchasePrice'),
      marketValue: optionalFloat('financialAssets.marketValue'),
      acquisitionDate: optionalDate('financialAssets.purchaseDate'),
    }),
    [FinancialAssetTypeEnum.ARTWORK]: createFinancialAssetSchema(
      FinancialAssetTypeEnum.ARTWORK,
      checkAssetName,
    ).extend({
      location: optionalString('financialAssets.location'),
      acquisitionValue: requiredFloat('financialAssets.purchasePrice'),
      marketValue: optionalFloat('financialAssets.marketValue'),
      acquisitionDate: optionalDate('financialAssets.purchaseDate'),
    }),
    [FinancialAssetTypeEnum.OTHER]: createFinancialAssetSchema(
      FinancialAssetTypeEnum.OTHER,
      checkAssetName,
    ).extend({
      location: optionalString('financialAssets.location'),
      acquisitionValue: requiredFloat('financialAssets.purchasePrice'),
      marketValue: optionalFloat('financialAssets.marketValue'),
      acquisitionDate: optionalDate('financialAssets.purchaseDate'),
    }),
    [FinancialAssetTypeEnum.REAL_ESTATE]: createFinancialAssetSchema(
      FinancialAssetTypeEnum.REAL_ESTATE,
      checkAssetName,
    ).extend({
      type: z.literal(FinancialAssetTypeEnum.REAL_ESTATE).describe('financialAssets.type'),
      location: optionalString('financialAssets.location'),
      acquisitionValue: requiredFloat('financialAssets.purchasePrice'),
      marketValue: optionalFloat('financialAssets.marketValue'),
      originalMortgageAmount: optionalFloat('financialAssets.originalMortgageAmount'),
      currentLoanBalance: optionalFloat('financialAssets.currentLoanBalance'),
      freeMortgageLien: optionalFloat('financialAssets.freeMortgageLien'),
      yearOfConstruction: optionalInt('financialAssets.yearOfConstruction'),
      surfaceArea: optionalInt('financialAssets.surfaceArea'),
      numberOfResidentialUnits: optionalInt('financialAssets.numberOfResidentialUnits'),
      acquisitionDate: optionalDate('financialAssets.purchaseDate'),
    }),
    [FinancialAssetTypeEnum.LOAN]: createFinancialAssetSchema(
      FinancialAssetTypeEnum.LOAN,
      checkAssetName,
    ).extend({
      provider: optionalString('financialAssets.provider'),
      marketValue: requiredFloat('financialAssets.marketValue'),
    }),
    [FinancialAssetTypeEnum.BANK_ACCOUNT]: createFinancialAssetSchema(
      FinancialAssetTypeEnum.BANK_ACCOUNT,
      checkAssetName,
    ).extend({
      provider: optionalString('financialAssets.provider'),
      marketValue: requiredFloat('financialAssets.marketValue'),
    }),
    [FinancialAssetTypeEnum.INVESTMENT_ACCOUNT]: createFinancialAssetSchema(
      FinancialAssetTypeEnum.INVESTMENT_ACCOUNT,
      checkAssetName,
    ).extend({
      provider: optionalString('financialAssets.provider'),
      acquisitionValue: requiredFloat('financialAssets.purchasePrice'),
      marketValue: requiredFloat('financialAssets.portfolioValue'),
    }),
    [FinancialAssetTypeEnum.CRYPTO_CURRENCY]: createFinancialAssetSchema(
      FinancialAssetTypeEnum.CRYPTO_CURRENCY,
      checkAssetName,
    ).extend({
      wallet: optionalString('financialAssets.cryptoWallet'),
      tokenValue: requiredFloat('financialAssets.tokenValue'),
      tokenAmount: requiredFloat('financialAssets.tokenAmount'),
      acquisitionValue: requiredFloat('financialAssets.investedAmount'),
      marketValue: requiredFloat('financialAssets.marketValue'),
      acquisitionDate: optionalDate('financialAssets.purchaseDate'),
    }),
    [FinancialAssetTypeEnum.RETIREMENT_PROVISION]: createFinancialAssetSchema(
      FinancialAssetTypeEnum.RETIREMENT_PROVISION,
      checkAssetName,
    ).extend({
      provider: optionalString('financialAssets.provider'),
      marketValue: requiredFloat('financialAssets.marketValue'),
      acquisitionValue: requiredFloat('financialAssets.sumOfPayments'),
      maturityBenefit: optionalFloat('financialAssets.maturityBenefit'),
      repurchaseValue: optionalFloat('financialAssets.repurchaseValue'),
      acquisitionDate: optionalDate('financialAssets.startDate'),
    }),
    [FinancialAssetTypeEnum.PRIVATE_EQUITY]: createFinancialAssetSchema(
      FinancialAssetTypeEnum.PRIVATE_EQUITY,
      checkAssetName,
    ).extend({
      shares: z.number().max(2147483647).nullable().optional().describe('financialAssets.shares'),
      marketValue: optionalFloat('financialAssets.marketValue'),
      acquisitionValue: requiredFloat('financialAssets.capitalAmount'),
      acquisitionDate: optionalDate('financialAssets.startDate'),
      location: optionalString('financialAssets.location'),
    }),
  };

  return c[type];
};
