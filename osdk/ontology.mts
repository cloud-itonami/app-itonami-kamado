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
  description: "Common governed interface for cloud-itonami/app-itonami-kamado under ADR-2608130100 and ADR-0093.",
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

export const objRefineryUnit = defineObject({
  apiName: "RefineryUnit",
  displayName: "Refinery Unit",
  pluralDisplayName: "Refinery Units",
  description: "A physical distillation, cracking, reforming, or hydrotreating unit within the Kamado furnace apparatus.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    unitDesignation: str(),
    processType: str(),
    commissionDate: ts(),
    operationalStatus: str(),
    isRoboticControlled: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSynthesisRun = defineObject({
  apiName: "SynthesisRun",
  displayName: "Synthesis Run",
  pluralDisplayName: "Synthesis Runs",
  description: "A single closed-loop carbon synthesis event through a refinery unit, tracking feedstock origin and product fate.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    runTimestamp: ts(),
    feedstockMassTonnes: dbl(),
    productMassTonnes: dbl(),
    netCarbonEmissions: dbl(),
    d3Compliant: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFeedstockProvenance = defineObject({
  apiName: "FeedstockProvenance",
  displayName: "Feedstock Provenance",
  pluralDisplayName: "Feedstock Provenances",
  description: "Origin record for a carbon feedstock, distinguishing biogenic from geological (fossil) sources.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sourceType: str(),
    harvestRegion: str(),
    acquisitionDate: ts(),
    isFossilRefused: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDecommissionPlan = defineObject({
  apiName: "DecommissionPlan",
  displayName: "Decommission Plan",
  pluralDisplayName: "Decommission Plans",
  description: "A structured plan for retiring a fossil refinery unit, including robotic decommissioning and transition scheduling.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    plannedStartDate: ts(),
    plannedCompletionDate: ts(),
    roboticDecommissionEnabled: bool(),
    transitionBridgeActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCarbonBalance = defineObject({
  apiName: "CarbonBalance",
  displayName: "Carbon Balance",
  pluralDisplayName: "Carbon Balances",
  description: "Computed carbon accounting record for a synthesis run, decomposing emissions into origin, process, and fate components.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    originEmissions: dbl(),
    processEmissions: dbl(),
    fateEmissions: dbl(),
    netEmissions: dbl(),
    computedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRefineryAsset = defineObject({
  apiName: "RefineryAsset",
  displayName: "Refinery Asset",
  pluralDisplayName: "Refinery Assets",
  description: "An observable asset within the Kamado refinery, tracked via the asset observation state machine.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    assetCategory: str(),
    observationState: str(),
    lastObservedAt: ts(),
    maintenanceRequired: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkUnitProcessesRun = defineLink({
  apiName: "unitProcessesRun",
  one: {
    object: objRefineryUnit,
    metadata: {
      apiName: "synthesisRuns",
      displayName: "synthesisRuns",
      pluralDisplayName: "synthesisRuns",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSynthesisRun,
    metadata: {
      apiName: "refineryUnit",
      displayName: "refineryUnit",
      pluralDisplayName: "refineryUnit",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRunConsumesProvenance = defineLink({
  apiName: "runConsumesProvenance",
  one: {
    object: objSynthesisRun,
    metadata: {
      apiName: "feedstockProvenances",
      displayName: "feedstockProvenances",
      pluralDisplayName: "feedstockProvenances",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFeedstockProvenance,
    metadata: {
      apiName: "synthesisRun",
      displayName: "synthesisRun",
      pluralDisplayName: "synthesisRun",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRunYieldsCarbonBalance = defineLink({
  apiName: "runYieldsCarbonBalance",
  one: {
    object: objSynthesisRun,
    metadata: {
      apiName: "carbonBalances",
      displayName: "carbonBalances",
      pluralDisplayName: "carbonBalances",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCarbonBalance,
    metadata: {
      apiName: "synthesisRun",
      displayName: "synthesisRun",
      pluralDisplayName: "synthesisRun",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkUnitScheduledForDecommission = defineLink({
  apiName: "unitScheduledForDecommission",
  one: {
    object: objRefineryUnit,
    metadata: {
      apiName: "decommissionPlans",
      displayName: "decommissionPlans",
      pluralDisplayName: "decommissionPlans",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDecommissionPlan,
    metadata: {
      apiName: "refineryUnit",
      displayName: "refineryUnit",
      pluralDisplayName: "refineryUnit",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkUnitContainsAsset = defineLink({
  apiName: "unitContainsAsset",
  one: {
    object: objRefineryUnit,
    metadata: {
      apiName: "refineryAssets",
      displayName: "refineryAssets",
      pluralDisplayName: "refineryAssets",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRefineryAsset,
    metadata: {
      apiName: "refineryUnit",
      displayName: "refineryUnit",
      pluralDisplayName: "refineryUnit",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionInitiateSynthesisRun = defineCreateObjectAction({
  objectType: objSynthesisRun,
  apiName: "initiate-synthesis-run",
  displayName: "Initiate Synthesis Run",
  description: "Create a new synthesis run record and bind it to a refinery unit and feedstock provenance.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    runTimestamp: reqTs(),
    feedstockMassTonnes: reqDbl(),
    productMassTonnes: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionComputeCarbonBalance = defineCreateObjectAction({
  objectType: objCarbonBalance,
  apiName: "compute-carbon-balance",
  displayName: "Compute Carbon Balance",
  description: "Calculate origin, process, and fate emissions for a synthesis run and produce a carbon balance record.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    originEmissions: reqDbl(),
    processEmissions: reqDbl(),
    fateEmissions: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAuthorizeDecommission = defineCreateObjectAction({
  objectType: objDecommissionPlan,
  apiName: "authorize-decommission",
  displayName: "Authorize Decommission",
  description: "Create and activate a decommission plan for a refinery unit, optionally enabling robotic decommissioning.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    plannedStartDate: reqTs(),
    plannedCompletionDate: reqTs(),
    roboticDecommissionEnabled: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordAssetObservation = defineCreateObjectAction({
  objectType: objRefineryAsset,
  apiName: "record-asset-observation",
  displayName: "Record Asset Observation",
  description: "Log a new observation against a refinery asset and advance the asset observation state machine.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    assetCategory: reqStr(),
    observationState: reqStr(),
    lastObservedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFlagFossilRefusal = defineCreateObjectAction({
  objectType: objFeedstockProvenance,
  apiName: "flag-fossil-refusal",
  displayName: "Flag Fossil Refusal",
  description: "Mark a feedstock provenance record as refused fossil material, enforcing the closed-loop constraint.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sourceType: reqStr(),
    harvestRegion: reqStr(),
    acquisitionDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
