import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-4789 under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objStallPlacement = defineObject({
  apiName: "StallPlacement",
  displayName: "Stall Placement",
  pluralDisplayName: "Stall Placements",
  description: "A physical stall or pitch location within a market where a vendor operates.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    stallCode: str(),
    marketZone: str(),
    dailyRentalFee: dbl(),
    isActive: bool(),
    lastInspectionDate: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objInventoryItem = defineObject({
  apiName: "InventoryItem",
  displayName: "Inventory Item",
  pluralDisplayName: "Inventory Items",
  description: "A merchandise SKU tracked in stall inventory for resale.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    skuCode: str(),
    categoryLabel: str(),
    unitPrice: dbl(),
    stockQuantity: int(),
    restockThreshold: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSalesTransaction = defineObject({
  apiName: "SalesTransaction",
  displayName: "Sales Transaction",
  pluralDisplayName: "Sales Transactions",
  description: "A single point-of-sale event recorded at a market stall.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    transactionId: str(),
    totalAmount: dbl(),
    paymentMethod: str(),
    transactionTimestamp: ts(),
    isRefunded: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSupplyOrder = defineObject({
  apiName: "SupplyOrder",
  displayName: "Supply Order",
  pluralDisplayName: "Supply Orders",
  description: "A purchase order placed with a wholesaler or supplier to restock inventory.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    orderNumber: str(),
    supplierName: str(),
    estimatedDeliveryDate: ts(),
    totalCost: dbl(),
    isFulfilled: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objComplianceFlag = defineObject({
  apiName: "ComplianceFlag",
  displayName: "Compliance Flag",
  pluralDisplayName: "Compliance Flags",
  description: "A regulatory or safety concern raised against a stall operation.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    flagCode: str(),
    severityLevel: str(),
    reportedAt: ts(),
    isResolved: bool(),
    resolutionNotes: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objVendorProfile = defineObject({
  apiName: "VendorProfile",
  displayName: "Vendor Profile",
  pluralDisplayName: "Vendor Profiles",
  description: "Identity and registration record for a market-stall vendor operator.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    vendorId: str(),
    businessName: str(),
    registrationDate: ts(),
    isFormalized: bool(),
    annualRevenueEstimate: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkStallPlacementHasVendor = defineLink({
  apiName: "stallPlacementHasVendor",
  one: {
    object: objVendorProfile,
    metadata: {
      apiName: "stallPlacements",
      displayName: "stallPlacements",
      pluralDisplayName: "stallPlacements",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objStallPlacement,
    metadata: {
      apiName: "vendorProfile",
      displayName: "vendorProfile",
      pluralDisplayName: "vendorProfile",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkInventoryItemLinkedToSupplyOrder = defineLink({
  apiName: "inventoryItemLinkedToSupplyOrder",
  one: {
    object: objSupplyOrder,
    metadata: {
      apiName: "inventoryItems",
      displayName: "inventoryItems",
      pluralDisplayName: "inventoryItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objInventoryItem,
    metadata: {
      apiName: "supplyOrder",
      displayName: "supplyOrder",
      pluralDisplayName: "supplyOrder",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSalesTransactionAtStall = defineLink({
  apiName: "salesTransactionAtStall",
  one: {
    object: objSalesTransaction,
    metadata: {
      apiName: "salesTransactions",
      displayName: "salesTransactions",
      pluralDisplayName: "salesTransactions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objStallPlacement,
    metadata: {
      apiName: "stallPlacement",
      displayName: "stallPlacement",
      pluralDisplayName: "stallPlacement",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkComplianceFlagOnVendor = defineLink({
  apiName: "complianceFlagOnVendor",
  one: {
    object: objVendorProfile,
    metadata: {
      apiName: "complianceFlags",
      displayName: "complianceFlags",
      pluralDisplayName: "complianceFlags",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objComplianceFlag,
    metadata: {
      apiName: "vendorProfile",
      displayName: "vendorProfile",
      pluralDisplayName: "vendorProfile",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSalesTransactionForInventoryItem = defineLink({
  apiName: "salesTransactionForInventoryItem",
  one: {
    object: objSalesTransaction,
    metadata: {
      apiName: "inventoryItems",
      displayName: "inventoryItems",
      pluralDisplayName: "inventoryItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objInventoryItem,
    metadata: {
      apiName: "salesTransaction",
      displayName: "salesTransaction",
      pluralDisplayName: "salesTransaction",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterStallPlacement = defineCreateObjectAction({
  objectType: objStallPlacement,
  apiName: "register-stall-placement",
  displayName: "Register Stall Placement",
  description: "Create or update a stall placement record for a vendor at a market location.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    stallCode: reqStr(),
    marketZone: reqStr(),
    dailyRentalFee: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionLogSalesTransaction = defineCreateObjectAction({
  objectType: objSalesTransaction,
  apiName: "log-sales-transaction",
  displayName: "Log Sales Transaction",
  description: "Record a point-of-sale transaction against a stall and inventory item.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    transactionId: reqStr(),
    totalAmount: reqDbl(),
    paymentMethod: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRaiseComplianceFlag = defineCreateObjectAction({
  objectType: objComplianceFlag,
  apiName: "raise-compliance-flag",
  displayName: "Raise Compliance Flag",
  description: "Flag a regulatory or safety concern against a vendor or stall operation.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    flagCode: reqStr(),
    severityLevel: reqStr(),
    reportedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionIssueSupplyOrder = defineCreateObjectAction({
  objectType: objSupplyOrder,
  apiName: "issue-supply-order",
  displayName: "Issue Supply Order",
  description: "Create a new supply order to restock inventory items below threshold.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    orderNumber: reqStr(),
    supplierName: reqStr(),
    estimatedDeliveryDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionUpdateVendorProfile = defineCreateObjectAction({
  objectType: objVendorProfile,
  apiName: "update-vendor-profile",
  displayName: "Update Vendor Profile",
  description: "Update vendor registration details, formalization status, or revenue estimates.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    vendorId: reqStr(),
    businessName: reqStr(),
    registrationDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
