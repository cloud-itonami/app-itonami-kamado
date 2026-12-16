export const REPO_FULL_NAME = "cloud-itonami/app-itonami-kamado" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-kamado-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.kamadocarbonrefining" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiKamado" as const;
export const ONTOLOGY_DISPLAY_NAME = "Kamado Closed-Loop Carbon Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for closed-loop carbon refining, fossil-refinery decommissioning, and refinery observation within the Kamado (竈) transformation apparatus." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "kamadoCarbonRefiningToRepositoryAnchor",
    "fromObject": "CarbonBalance",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "kamadoCarbonRefiningToCanonicalParent",
    "fromObject": "CarbonBalance",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 3 as const;
export const SDK_PACKAGE_NAME = "@itonami/kamado-carbon-refining-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "CarbonBalance": "entityId",
  "DecommissionPlan": "entityId",
  "FeedstockProvenance": "entityId",
  "RefineryAsset": "entityId",
  "RefineryUnit": "entityId",
  "SynthesisRun": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "authorize-decommission": {
    "objectType": "DecommissionPlan",
    "primaryKey": "entityId"
  },
  "compute-carbon-balance": {
    "objectType": "CarbonBalance",
    "primaryKey": "entityId"
  },
  "flag-fossil-refusal": {
    "objectType": "DecommissionPlan",
    "primaryKey": "entityId"
  },
  "initiate-synthesis-run": {
    "objectType": "SynthesisRun",
    "primaryKey": "entityId"
  },
  "record-asset-observation": {
    "objectType": "RefineryAsset",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
