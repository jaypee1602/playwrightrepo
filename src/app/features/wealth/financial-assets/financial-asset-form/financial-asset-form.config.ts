import { FinancialAssetType, FinancialAssetTypeEnum } from "@app/shared/models";
import { z, ZodTypeAny } from "zod";
import { FinancialAssetsFormFields } from "../financial-assets.interface";

export type FinancialAssetsFormTypeConfig = {
    [field in FinancialAssetsFormFields]?: ZodTypeAny;
}

export type FinancialAssetsFormConfig = {
    [k in FinancialAssetTypeEnum]?: FinancialAssetsFormTypeConfig;
};

export type AssetNameCheckFunction = (name: string) => Promise<boolean>;

export const financialAssetsFormConfig = (type: FinancialAssetType, checkAssetName: AssetNameCheckFunction): FinancialAssetsFormTypeConfig => {
    const c: FinancialAssetsFormConfig = {
        [FinancialAssetTypeEnum.VEHICLE]: {
            type: z.literal(FinancialAssetTypeEnum.VEHICLE).describe("financialAssets.type"),
            id: z.number().nullable().optional().describe("financialAssets.id"),
            //
            unitId: z.number().describe("financialAssets.assignedTo"),
            name: z.string().min(1).refine(checkAssetName, { message: "financialAssets.name_unique" }).describe("financialAssets.name"),
            location: z.string().nullable().optional().describe("financialAssets.location"),
            acquisitionValue: z.number().min(0).describe('financialAssets.purchasePrice'),
            marketValue: z.number().nullable().optional().describe('financialAssets.marketValueEur'),
            acquisitionDate: z.date().nullable().optional().describe('financialAssets.purchaseDate'),
            notes: z.string().nullable().optional().describe('financialAssets.notes'),
            documents: z.array(z.object({ id: z.number(), name: z.string() })).nullable().optional().describe('financialAssets.documents.documents'),
            profilePicture: z.string().or(z.instanceof(File)).nullable().optional().describe('financialAssets.profilePicture'),
        },
        [FinancialAssetTypeEnum.YACHT]: {
            type: z.literal(FinancialAssetTypeEnum.VEHICLE).describe("financialAssets.type"),
            id: z.number().nullable().optional().describe("financialAssets.id"),
            //
            unitId: z.number().describe("financialAssets.assignedTo"),
            name: z.string().min(1).describe("financialAssets.name"),
            location: z.string().nullable().optional().describe("financialAssets.location"),
            acquisitionValue: z.number().nullable().optional().describe('financialAssets.purchasePrice'),
            marketValue: z.number().nullable().optional().describe('financialAssets.marketValueEur'),
            acquisitionDate: z.date().nullable().optional().describe('financialAssets.purchaseDate'),
            notes: z.string().nullable().optional().describe('financialAssets.notes'),
            documents: z.array(z.object({ id: z.number(), name: z.string() })).nullable().optional().describe('financialAssets.documents.documents'),
            profilePicture: z.string().or(z.instanceof(File)).nullable().optional().describe('financialAssets.profilePicture'),
        },
        [FinancialAssetTypeEnum.JEWELRY]: {
            type: z.literal(FinancialAssetTypeEnum.VEHICLE).describe("financialAssets.type"),
            id: z.number().nullable().optional().describe("financialAssets.id"),
            //
            unitId: z.number().describe("financialAssets.assignedTo"),
            name: z.string().min(1).describe("financialAssets.name"),
            location: z.string().nullable().optional().describe("financialAssets.location"),
            acquisitionValue: z.number().nullable().optional().describe('financialAssets.purchasePrice'),
            marketValue: z.number().nullable().optional().describe('financialAssets.marketValueEur'),
            acquisitionDate: z.date().nullable().optional().describe('financialAssets.purchaseDate'),
            notes: z.string().nullable().optional().describe('financialAssets.notes'),
            documents: z.array(z.object({ id: z.number(), name: z.string() })).nullable().optional().describe('financialAssets.documents.documents'),
            profilePicture: z.string().or(z.instanceof(File)).nullable().optional().describe('financialAssets.profilePicture'),
        },
        [FinancialAssetTypeEnum.PRECIOUS_METAL]: {
            type: z.literal(FinancialAssetTypeEnum.VEHICLE).describe("financialAssets.type"),
            id: z.number().nullable().optional().describe("financialAssets.id"),
            //
            unitId: z.number().describe("financialAssets.assignedTo"),
            name: z.string().min(1).describe("financialAssets.name"),
            location: z.string().nullable().optional().describe("financialAssets.location"),
            acquisitionValue: z.number().nullable().optional().describe('financialAssets.purchasePrice'),
            marketValue: z.number().nullable().optional().describe('financialAssets.marketValueEur'),
            acquisitionDate: z.date().nullable().optional().describe('financialAssets.purchaseDate'),
            notes: z.string().nullable().optional().describe('financialAssets.notes'),
            documents: z.array(z.object({ id: z.number(), name: z.string() })).nullable().optional().describe('financialAssets.documents.documents'),
            profilePicture: z.string().or(z.instanceof(File)).nullable().optional().describe('financialAssets.profilePicture'),
        },
        [FinancialAssetTypeEnum.ARTWORK]: {
            type: z.literal(FinancialAssetTypeEnum.VEHICLE).describe("financialAssets.type"),
            id: z.number().nullable().optional().describe("financialAssets.id"),
            //
            unitId: z.number().describe("financialAssets.assignedTo"),
            name: z.string().min(1).describe("financialAssets.name"),
            location: z.string().nullable().optional().describe("financialAssets.location"),
            acquisitionValue: z.number().nullable().optional().describe('financialAssets.purchasePrice'),
            marketValue: z.number().nullable().optional().describe('financialAssets.marketValueEur'),
            acquisitionDate: z.date().nullable().optional().describe('financialAssets.purchaseDate'),
            notes: z.string().nullable().optional().describe('financialAssets.notes'),
            documents: z.array(z.object({ id: z.number(), name: z.string() })).nullable().optional().describe('financialAssets.documents.documents'),
            profilePicture: z.string().or(z.instanceof(File)).nullable().optional().describe('financialAssets.profilePicture'),
        },
        [FinancialAssetTypeEnum.OTHER]: {
            type: z.literal(FinancialAssetTypeEnum.VEHICLE).describe("financialAssets.type"),
            id: z.number().nullable().optional().describe("financialAssets.id"),
            //
            unitId: z.number().describe("financialAssets.assignedTo"),
            name: z.string().min(1).describe("financialAssets.name"),
            location: z.string().nullable().optional().describe("financialAssets.location"),
            acquisitionValue: z.number().nullable().optional().describe('financialAssets.purchasePrice'),
            marketValue: z.number().nullable().optional().describe('financialAssets.marketValueEur'),
            acquisitionDate: z.date().nullable().optional().describe('financialAssets.purchaseDate'),
            notes: z.string().nullable().optional().describe('financialAssets.notes'),
            documents: z.array(z.object({ id: z.number(), name: z.string() })).nullable().optional().describe('financialAssets.documents.documents'),
            profilePicture: z.string().or(z.instanceof(File)).nullable().optional().describe('financialAssets.profilePicture'),
        },
        [FinancialAssetTypeEnum.REAL_ESTATE]: {
            type: z.literal(FinancialAssetTypeEnum.VEHICLE).describe("financialAssets.type"),
            id: z.number().nullable().optional().describe("financialAssets.id"),
            //
            unitId: z.number().describe("financialAssets.assignedTo"),
            name: z.string().min(1).describe("financialAssets.name"),
            location: z.string().nullable().optional().describe("financialAssets.location"),
            acquisitionValue: z.number().nullable().optional().describe('financialAssets.purchasePrice'),
            marketValue: z.number().nullable().optional().describe('financialAssets.marketValueEur'),
            originalMortgageAmount: z.number().nullable().optional().describe('financialAssets.originalMortgageAmount'),
            currentLoanBalance: z.number().nullable().optional().describe('financialAssets.currentLoanBalance'),
            freeMortgageLien: z.number().nullable().optional().describe('financialAssets.freeMortgageLien'),
            yearOfConstruction: z.number().nullable().optional().describe('financialAssets.yearOfConstruction'),
            surfaceArea: z.number().nullable().optional().describe('financialAssets.surfaceArea'),
            numberOfResidentialUnits: z.number().nullable().optional().describe('financialAssets.numberOfResidentialUnits'),
            acquisitionDate: z.date().nullable().optional().describe('financialAssets.purchaseDate'),
            notes: z.string().nullable().optional().describe('financialAssets.notes'),
            documents: z.array(z.object({ id: z.number(), name: z.string() })).nullable().optional().describe('financialAssets.documents.documents'),
            profilePicture: z.string().or(z.instanceof(File)).nullable().optional().describe('financialAssets.profilePicture'),
        },
        [FinancialAssetTypeEnum.LOAN]: {
            type: z.literal(FinancialAssetTypeEnum.VEHICLE).describe("financialAssets.type"),
            id: z.number().nullable().optional().describe("financialAssets.id"),
            //
            unitId: z.number().describe("financialAssets.assignedTo"),
            name: z.string().min(1).describe("financialAssets.name"),
            location: z.string().nullable().optional().describe("financialAssets.location"),
            acquisitionValue: z.number().nullable().optional().describe('financialAssets.purchasePrice'),
            marketValue: z.number().nullable().optional().describe('financialAssets.marketValueEur'),
            acquisitionDate: z.date().nullable().optional().describe('financialAssets.purchaseDate'),
            notes: z.string().nullable().optional().describe('financialAssets.notes'),
            documents: z.array(z.object({ id: z.number(), name: z.string() })).nullable().optional().describe('financialAssets.documents.documents'),
            profilePicture: z.string().or(z.instanceof(File)).nullable().optional().describe('financialAssets.profilePicture'),
        },
        [FinancialAssetTypeEnum.BANK_ACCOUNT]: {
            type: z.literal(FinancialAssetTypeEnum.VEHICLE).describe("financialAssets.type"),
            id: z.number().nullable().optional().describe("financialAssets.id"),
            //
            unitId: z.number().describe("financialAssets.assignedTo"),
            name: z.string().min(1).describe("financialAssets.name"),
            provider: z.string().nullable().optional().describe("financialAssets.provider"),
            acquisitionValue: z.number().nullable().optional().describe('financialAssets.purchasePrice'),
            marketValue: z.number().nullable().optional().describe('financialAssets.marketValueEur'),
            acquisitionDate: z.date().nullable().optional().describe('financialAssets.purchaseDate'),
            notes: z.string().nullable().optional().describe('financialAssets.notes'),
            documents: z.array(z.object({ id: z.number(), name: z.string() })).nullable().optional().describe('financialAssets.documents.documents'),
            profilePicture: z.string().or(z.instanceof(File)).nullable().optional().describe('financialAssets.profilePicture'),
        },
        [FinancialAssetTypeEnum.INVESTMENT_ACCOUNT]: {
            type: z.literal(FinancialAssetTypeEnum.VEHICLE).describe("financialAssets.type"),
            id: z.number().nullable().optional().describe("financialAssets.id"),
            //
            unitId: z.number().describe("financialAssets.assignedTo"),
            name: z.string().min(1).describe("financialAssets.name"),
            provider: z.string().nullable().optional().describe("financialAssets.provider"),
            acquisitionValue: z.number().nullable().optional().describe('financialAssets.purchasePrice'),
            marketValue: z.number().nullable().optional().describe('financialAssets.portfolioValue'),
            acquisitionDate: z.date().nullable().optional().describe('financialAssets.purchaseDate'),
            notes: z.string().nullable().optional().describe('financialAssets.notes'),
            documents: z.array(z.object({ id: z.number(), name: z.string() })).nullable().optional().describe('financialAssets.documents.documents'),
            profilePicture: z.string().or(z.instanceof(File)).nullable().optional().describe('financialAssets.profilePicture'),
        },
        [FinancialAssetTypeEnum.CRYPTO_CURRENCY]: {
            type: z.literal(FinancialAssetTypeEnum.VEHICLE).describe("financialAssets.type"),
            id: z.number().nullable().optional().describe("financialAssets.id"),
            //
            unitId: z.number().describe("financialAssets.assignedTo"),
            name: z.string().min(1).describe("financialAssets.name"),
            wallet: z.string().nullable().optional().describe("financialAssets.cryptoWallet"),
            tokenValue: z.number().nullable().optional().describe('financialAssets.tokenValue'),
            tokenAmount: z.number().nullable().optional().describe('financialAssets.tokenAmount'),
            acquisitionValue: z.number().nullable().optional().describe('financialAssets.investedAmount'),
            acquisitionDate: z.date().nullable().optional().describe('financialAssets.purchaseDate'),
            notes: z.string().nullable().optional().describe('financialAssets.notes'),
            documents: z.array(z.object({ id: z.number(), name: z.string() })).nullable().optional().describe('financialAssets.documents.documents'),
            profilePicture: z.string().or(z.instanceof(File)).nullable().optional().describe('financialAssets.profilePicture'),
        },
        [FinancialAssetTypeEnum.RETIREMENT_PROVISION]: {
            type: z.literal(FinancialAssetTypeEnum.VEHICLE).describe("financialAssets.type"),
            id: z.number().nullable().optional().describe("financialAssets.id"),
            //
            unitId: z.number().describe("financialAssets.assignedTo"),
            name: z.string().min(1).describe("financialAssets.name"),
            provider: z.string().nullable().optional().describe("financialAssets.provider"),
            acquisitionValue: z.number().nullable().optional().describe('financialAssets.sumOfPayments'),
            maturityBenefit: z.number().nullable().optional().describe('financialAssets.maturityBenefit'),
            repurchaseValue: z.number().nullable().optional().describe('financialAssets.repurchaseValue'),
            acquisitionDate: z.date().nullable().optional().describe('financialAssets.startDate'),
            notes: z.string().nullable().optional().describe('financialAssets.notes'),
            documents: z.array(z.object({ id: z.number(), name: z.string() })).nullable().optional().describe('financialAssets.documents.documents'),
            profilePicture: z.string().or(z.instanceof(File)).nullable().optional().describe('financialAssets.profilePicture'),
        },
        [FinancialAssetTypeEnum.PRIVATE_EQUITY]: {
            type: z.literal(FinancialAssetTypeEnum.VEHICLE).describe("financialAssets.type"),
            id: z.number().nullable().optional().describe("financialAssets.id"),
            //
            unitId: z.number().describe("financialAssets.assignedTo"),
            name: z.string().min(1).describe("financialAssets.name"),
            shares: z.number().nullable().optional().describe('financialAssets.shares'),
            marketValue: z.number().nullable().optional().describe('financialAssets.marketValueEur'),
            acquisitionValue: z.number().nullable().optional().describe('financialAssets.capitalAmount'),
            acquisitionDate: z.date().nullable().optional().describe('financialAssets.startDate'),
            notes: z.string().nullable().optional().describe('financialAssets.notes'),
            documents: z.array(z.object({ id: z.number(), name: z.string() })).nullable().optional().describe('financialAssets.documents.documents'),
            profilePicture: z.string().or(z.instanceof(File)).nullable().optional().describe('financialAssets.profilePicture'),
        },
    };

    return c[type];
};