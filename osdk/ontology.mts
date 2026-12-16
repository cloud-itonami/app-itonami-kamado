import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objCarbonBalance = defineObject({
  apiName: "CarbonBalance",
  displayName: "Carbon Balance",
  pluralDisplayName: "Carbon Balances",
  description: "Net tCO₂e accounting record per tonne of product, decomposing origin, process, and fate emissions into a D3-compliant total.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    originEmissions: dbl(),
    processEmissions: dbl(),
    fateEmissions: dbl(),
    netEmissions: dbl(),
    d3Compliant: bool(),
    computedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDecommissionPlan = defineObject({
  apiName: "DecommissionPlan",
  displayName: "Decommission Plan",
  pluralDisplayName: "Decommission Plans",
  description: "Governed plan for retiring a fossil refinery unit, tracking authorization gates and robotic decommissioning milestones.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    planStatus: str(),
    authorizedBy: str(),
    roboticMilestones: int(),
    fossilRefusalFlag: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFeedstockProvenance = defineObject({
  apiName: "FeedstockProvenance",
  displayName: "Feedstock Provenance",
  pluralDisplayName: "Feedstock Provenances",
  description: "Origin and geological-storage history of a carbon feedstock, establishing whether it is biogenic or fossil-derived.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sourceType: str(),
    geologicalAgeMa: int(),
    carbonContent: dbl(),
    ingestedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRefineryAsset = defineObject({
  apiName: "RefineryAsset",
  displayName: "Refinery Asset",
  pluralDisplayName: "Refinery Assets",
  description: "Physical refinery asset record tracking observation state, operational status, and decommissioning linkage.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    assetName: str(),
    operationalStatus: str(),
    lastObservationAt: ts(),
    observationCount: int(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRefineryUnit = defineObject({
  apiName: "RefineryUnit",
  displayName: "Refinery Unit",
  pluralDisplayName: "Refinery Units",
  description: "Process unit within a refinery (distillation, cracking, reforming, hydrotreating) with pathway-specific emission profiles.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    unitType: str(),
    capacityTpd: dbl(),
    unitStatus: str(),
    commissionedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSynthesisRun = defineObject({
  apiName: "SynthesisRun",
  displayName: "Synthesis Run",
  pluralDisplayName: "Synthesis Runs",
  description: "A closed-loop carbon synthesis execution record tracking feedstock input, product output, and emission accounting.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    runStatus: str(),
    feedstockMassTonnes: dbl(),
    productMassTonnes: dbl(),
    startedAt: ts(),
    completedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkCarbonBalanceForSynthesisRun = defineLink({
  apiName: "carbonBalanceForSynthesisRun",
  one: {
    object: objCarbonBalance,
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
      apiName: "carbonBalance",
      displayName: "carbonBalance",
      pluralDisplayName: "carbonBalance",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDecommissionPlanCoversRefineryUnit = defineLink({
  apiName: "decommissionPlanCoversRefineryUnit",
  one: {
    object: objDecommissionPlan,
    metadata: {
      apiName: "refineryUnits",
      displayName: "refineryUnits",
      pluralDisplayName: "refineryUnits",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRefineryUnit,
    metadata: {
      apiName: "decommissionPlan",
      displayName: "decommissionPlan",
      pluralDisplayName: "decommissionPlan",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkFeedstockProvenanceFeedsSynthesisRun = defineLink({
  apiName: "feedstockProvenanceFeedsSynthesisRun",
  one: {
    object: objFeedstockProvenance,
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
      apiName: "feedstockProvenance",
      displayName: "feedstockProvenance",
      pluralDisplayName: "feedstockProvenance",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRefineryAssetContainsRefineryUnit = defineLink({
  apiName: "refineryAssetContainsRefineryUnit",
  one: {
    object: objRefineryAsset,
    metadata: {
      apiName: "refineryUnits",
      displayName: "refineryUnits",
      pluralDisplayName: "refineryUnits",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRefineryUnit,
    metadata: {
      apiName: "refineryAsset",
      displayName: "refineryAsset",
      pluralDisplayName: "refineryAsset",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRefineryUnitHostsCarbonBalance = defineLink({
  apiName: "refineryUnitHostsCarbonBalance",
  one: {
    object: objRefineryUnit,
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
      apiName: "refineryUnit",
      displayName: "refineryUnit",
      pluralDisplayName: "refineryUnit",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "kamadoCarbonRefiningToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "kamadoCarbonRefiningGovernedRecords",
      displayName: "kamadoCarbonRefiningGovernedRecords",
      pluralDisplayName: "kamadoCarbonRefiningGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCarbonBalance,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "kamadoCarbonRefiningToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "kamadoCarbonRefiningDomainItems",
      displayName: "kamadoCarbonRefiningDomainItems",
      pluralDisplayName: "kamadoCarbonRefiningDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCarbonBalance,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionAuthorizeDecommission = defineCreateObjectAction({
  objectType: objDecommissionPlan,
  apiName: "authorize-decommission",
  displayName: "Authorize Decommission",
  description: "Sets the decommission plan status to AUTHORIZED and records the authorizing governance actor.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    planStatus: reqStr(),
    authorizedBy: reqStr(),
    roboticMilestones: reqInt(),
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
  description: "Recalculates net tCO₂e from origin, process, and fate components and evaluates D3 compliance.",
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

export const actionFlagFossilRefusal = defineCreateObjectAction({
  objectType: objDecommissionPlan,
  apiName: "flag-fossil-refusal",
  displayName: "Flag Fossil Refusal",
  description: "Records a formal fossil feedstock refusal flag on the decommission plan.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    planStatus: reqStr(),
    authorizedBy: reqStr(),
    roboticMilestones: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionInitiateSynthesisRun = defineCreateObjectAction({
  objectType: objSynthesisRun,
  apiName: "initiate-synthesis-run",
  displayName: "Initiate Synthesis Run",
  description: "Creates a new synthesis run in INITIATED state with feedstock mass and product mass parameters.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    runStatus: reqStr(),
    feedstockMassTonnes: reqDbl(),
    productMassTonnes: reqDbl(),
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
  description: "Appends a timestamped observation to the refinery asset and increments the observation count.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    assetName: reqStr(),
    operationalStatus: reqStr(),
    lastObservationAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
