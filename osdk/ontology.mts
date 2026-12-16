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

export const objActorIdentity = defineObject({
  apiName: "ActorIdentity",
  displayName: "Actor Identity",
  pluralDisplayName: "Actor Identitys",
  description: "A registered social actor within the AWAI network plane, bound by manifest.edn contract.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    displayName: str(),
    registrationTimestamp: ts(),
    isResident: bool(),
    trustLevel: int(),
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

export const objKeepingBond = defineObject({
  apiName: "KeepingBond",
  displayName: "Keeping Bond",
  pluralDisplayName: "Keeping Bonds",
  description: "An explicit, consent-bound covenant between actors that enables mutual observation without surveillance.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    bondState: str(),
    consentDigest: str(),
    establishedAt: ts(),
    revokedAt: ts(),
    isEgressPermitted: bool(),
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

export const objSocialCell = defineObject({
  apiName: "SocialCell",
  displayName: "Social Cell",
  pluralDisplayName: "Social Cells",
  description: "A bounded social unit with a state machine governing publication lifecycle.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    cellState: str(),
    memberCount: int(),
    lastTransitionAt: ts(),
    isSealed: bool(),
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

export const objKotobaArtifact = defineObject({
  apiName: "KotobaArtifact",
  displayName: "Kotoba Artifact",
  pluralDisplayName: "Kotoba Artifacts",
  description: "A S-form specification artifact validated through the Kotoba pipeline.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    validatedAt: ts(),
    isValidated: bool(),
    statusLabel: str(),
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

export const objSocialPublication = defineObject({
  apiName: "SocialPublication",
  displayName: "Social Publication",
  pluralDisplayName: "Social Publications",
  description: "A published artifact within a social cell, governed by bond and cell state.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    publishedAt: ts(),
    coverageScore: dbl(),
    isPublished: bool(),
    sourceArtifactId: str(),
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

export const objCoverageReport = defineObject({
  apiName: "CoverageReport",
  displayName: "Coverage Report",
  pluralDisplayName: "Coverage Reports",
  description: "A generated report summarizing bond coverage and cell activity.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    generatedAt: ts(),
    totalBonds: int(),
    totalPublications: int(),
    coverageRatio: dbl(),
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

export const linkActorHoldsBond = defineLink({
  apiName: "actorHoldsBond",
  one: {
    object: objActorIdentity,
    metadata: {
      apiName: "bonds",
      displayName: "bonds",
      pluralDisplayName: "bonds",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKeepingBond,
    metadata: {
      apiName: "holder",
      displayName: "holder",
      pluralDisplayName: "holder",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkBondGovernsCell = defineLink({
  apiName: "bondGovernsCell",
  one: {
    object: objKeepingBond,
    metadata: {
      apiName: "governedCells",
      displayName: "governedCells",
      pluralDisplayName: "governedCells",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSocialCell,
    metadata: {
      apiName: "governingBond",
      displayName: "governingBond",
      pluralDisplayName: "governingBond",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCellContainsPublication = defineLink({
  apiName: "cellContainsPublication",
  one: {
    object: objSocialCell,
    metadata: {
      apiName: "publications",
      displayName: "publications",
      pluralDisplayName: "publications",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSocialPublication,
    metadata: {
      apiName: "parentCell",
      displayName: "parentCell",
      pluralDisplayName: "parentCell",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPublicationDerivesFromArtifact = defineLink({
  apiName: "publicationDerivesFromArtifact",
  one: {
    object: objSocialPublication,
    metadata: {
      apiName: "sourceArtifacts",
      displayName: "sourceArtifacts",
      pluralDisplayName: "sourceArtifacts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKotobaArtifact,
    metadata: {
      apiName: "derivedPublication",
      displayName: "derivedPublication",
      pluralDisplayName: "derivedPublication",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkReportCoversCell = defineLink({
  apiName: "reportCoversCell",
  one: {
    object: objCoverageReport,
    metadata: {
      apiName: "coveredCells",
      displayName: "coveredCells",
      pluralDisplayName: "coveredCells",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSocialCell,
    metadata: {
      apiName: "sourceReport",
      displayName: "sourceReport",
      pluralDisplayName: "sourceReport",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "mimamoriCovenantKeepingToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "mimamoriCovenantKeepingGovernedRecords",
      displayName: "mimamoriCovenantKeepingGovernedRecords",
      pluralDisplayName: "mimamoriCovenantKeepingGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objActorIdentity,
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
  apiName: "mimamoriCovenantKeepingToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "mimamoriCovenantKeepingDomainItems",
      displayName: "mimamoriCovenantKeepingDomainItems",
      pluralDisplayName: "mimamoriCovenantKeepingDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objActorIdentity,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionEstablishKeepingBond = defineCreateObjectAction({
  objectType: objKeepingBond,
  apiName: "establish-keeping-bond",
  displayName: "Establish Keeping Bond",
  description: "Creates a new consent-bound keeping bond between two actor identities, recording the consent digest and establishing the bond state as active.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    bondState: reqStr(),
    consentDigest: reqStr(),
    establishedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRevokeKeepingBond = defineCreateObjectAction({
  objectType: objKeepingBond,
  apiName: "revoke-keeping-bond",
  displayName: "Revoke Keeping Bond",
  description: "Transitions an active keeping bond to revoked state, recording the revocation timestamp and updating egress posture.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    bondState: reqStr(),
    consentDigest: reqStr(),
    establishedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionTransitionCellState = defineCreateObjectAction({
  objectType: objSocialCell,
  apiName: "transition-cell-state",
  displayName: "Transition Cell State",
  description: "Advances a social cell through its state machine (idle → active → sealed → archived), enforcing valid transition paths.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    cellState: reqStr(),
    memberCount: reqInt(),
    lastTransitionAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionValidateKotobaArtifact = defineCreateObjectAction({
  objectType: objKotobaArtifact,
  apiName: "validate-kotoba-artifact",
  displayName: "Validate Kotoba Artifact",
  description: "Runs the Kotoba S-form validation pipeline on an artifact, computing the validation digest and setting the validated flag.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    validatedAt: reqTs(),
    isValidated: reqBool(),
    statusLabel: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionGenerateCoverageReport = defineCreateObjectAction({
  objectType: objCoverageReport,
  apiName: "generate-coverage-report",
  displayName: "Generate Coverage Report",
  description: "Aggregates active bonds and publications across social cells to produce a coverage report with ratio and totals.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    generatedAt: reqTs(),
    totalBonds: reqInt(),
    totalPublications: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPublishToCell = defineCreateObjectAction({
  objectType: objSocialPublication,
  apiName: "publish-to-cell",
  displayName: "Publish to Cell",
  description: "Publishes a validated KotobaArtifact into a social cell, creating a SocialPublication record gated by bond and cell state.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    publishedAt: reqTs(),
    coverageScore: reqDbl(),
    isPublished: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
