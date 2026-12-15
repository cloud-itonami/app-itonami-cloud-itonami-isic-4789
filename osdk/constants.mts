export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-4789" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-478-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.stallmarketothergoodsops" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic4789" as const;
export const ONTOLOGY_DISPLAY_NAME = "Stall Market Other Goods Operations" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISIC Rev.5 4789 market-stall vendor operations covering stall placement, inventory supply, sales logging, and compliance flagging." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/stall-market-other-goods-ops-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "StallPlacement": "entityId",
  "InventoryItem": "entityId",
  "SalesTransaction": "entityId",
  "SupplyOrder": "entityId",
  "ComplianceFlag": "entityId",
  "VendorProfile": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-stall-placement": {
    "objectType": "StallPlacement",
    "primaryKey": "entityId"
  },
  "log-sales-transaction": {
    "objectType": "SalesTransaction",
    "primaryKey": "entityId"
  },
  "raise-compliance-flag": {
    "objectType": "ComplianceFlag",
    "primaryKey": "entityId"
  },
  "issue-supply-order": {
    "objectType": "SupplyOrder",
    "primaryKey": "entityId"
  },
  "update-vendor-profile": {
    "objectType": "VendorProfile",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
