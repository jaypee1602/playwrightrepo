import { FinancialAssetTypeEnum } from "@app/shared/models";

export const IconMap = {
    [FinancialAssetTypeEnum.VEHICLE]: 'matDirectionsCarOutline',
    [FinancialAssetTypeEnum.YACHT]: 'matAnchorOutline',
    [FinancialAssetTypeEnum.JEWELRY]: 'matDiamondOutline',
    [FinancialAssetTypeEnum.PRECIOUS_METAL]: 'matWidgetsOutline',
    [FinancialAssetTypeEnum.ARTWORK]: 'matPaletteOutline',
    [FinancialAssetTypeEnum.OTHER]: 'matCategoryOutline',
    [FinancialAssetTypeEnum.REAL_ESTATE]: 'monoHome',
    [FinancialAssetTypeEnum.LOAN]: 'monoCreditCard',
    [FinancialAssetTypeEnum.BANK_ACCOUNT]: 'matAccountBalanceOutline',
    [FinancialAssetTypeEnum.INVESTMENT_ACCOUNT]: 'matTrendingUpOutline',
    [FinancialAssetTypeEnum.CRYPTO_CURRENCY]: 'matCurrencyBitcoinOutline',
    [FinancialAssetTypeEnum.RETIREMENT_PROVISION]: 'matShieldOutline',
    [FinancialAssetTypeEnum.PRIVATE_EQUITY]: 'matDomainOutline',
};
