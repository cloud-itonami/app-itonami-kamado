export const REPO_FULL_NAME = "cloud-itonami/app-itonami-kamado" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-kamado-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.kamadocarbonrefining" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiKamado" as const;
export const ONTOLOGY_DISPLAY_NAME = "Kamado Closed-Loop Carbon Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for closed-loop carbon refining, fossil-refinery decommissioning, and refinery observation within the Kamado (竈) transformation apparatus." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/kamado-carbon-refining-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "RefineryUnit": "entityId",
  "SynthesisRun": "entityId",
  "FeedstockProvenance": "entityId",
  "DecommissionPlan": "entityId",
  "CarbonBalance": "entityId",
  "RefineryAsset": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "initiate-synthesis-run": {
    "objectType": "SynthesisRun",
    "primaryKey": "entityId"
  },
  "compute-carbon-balance": {
    "objectType": "CarbonBalance",
    "primaryKey": "entityId"
  },
  "authorize-decommission": {
    "objectType": "DecommissionPlan",
    "primaryKey": "entityId"
  },
  "record-asset-observation": {
    "objectType": "RefineryAsset",
    "primaryKey": "entityId"
  },
  "flag-fossil-refusal": {
    "objectType": "FeedstockProvenance",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
