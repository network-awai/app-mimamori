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
  description: "Common governed interface for network-awai/app-mimamori under ADR-2608130100 and ADR-0093.",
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

export const objKeepingBond = defineObject({
  apiName: "KeepingBond",
  displayName: "Keeping Bond",
  pluralDisplayName: "Keeping Bonds",
  description: "An explicit, consent-bound bond of watchful care between actors, without surveillance or scoring.",
  primaryKeyPropertyApiName: "bondId",
  titlePropertyApiName: "bondId",
  implementsInterfaces: interfaceMapping,
  properties: {
    bondId: str(),
    originActorId: str(),
    targetActorId: str(),
    consentToken: str(),
    covenantScope: str(),
    isActive: bool(),
    identityId: str(),
    reportId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSocialCell = defineObject({
  apiName: "SocialCell",
  displayName: "Social Cell",
  pluralDisplayName: "Social Cells",
  description: "A governed unit of social interaction with its own state machine and covenant boundaries.",
  primaryKeyPropertyApiName: "cellId",
  titlePropertyApiName: "cellId",
  implementsInterfaces: interfaceMapping,
  properties: {
    cellId: str(),
    cellState: str(),
    memberCount: int(),
    governanceMode: str(),
    lastTransition: ts(),
    isPublic: bool(),
    artifactId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSocialPublication = defineObject({
  apiName: "SocialPublication",
  displayName: "Social Publication",
  pluralDisplayName: "Social Publications",
  description: "A published artifact within a social cell, subject to covenant and state-machine rules.",
  primaryKeyPropertyApiName: "publicationId",
  titlePropertyApiName: "publicationId",
  implementsInterfaces: interfaceMapping,
  properties: {
    publicationId: str(),
    cellId: str(),
    authorActorId: str(),
    contentHash: str(),
    publishedAt: ts(),
    visibilityLevel: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCoverageReport = defineObject({
  apiName: "CoverageReport",
  displayName: "Coverage Report",
  pluralDisplayName: "Coverage Reports",
  description: "A generated report summarizing covenant coverage across the actor network.",
  primaryKeyPropertyApiName: "reportId",
  titlePropertyApiName: "reportId",
  implementsInterfaces: interfaceMapping,
  properties: {
    reportId: str(),
    generatedAt: ts(),
    totalBonds: int(),
    coverageRatio: dbl(),
    actorCount: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objKotobaArtifact = defineObject({
  apiName: "KotobaArtifact",
  displayName: "Kotoba Artifact",
  pluralDisplayName: "Kotoba Artifacts",
  description: "A S-form specification artifact used for ontology parity and automated validation.",
  primaryKeyPropertyApiName: "artifactId",
  titlePropertyApiName: "artifactId",
  implementsInterfaces: interfaceMapping,
  properties: {
    artifactId: str(),
    specVersion: str(),
    isValid: bool(),
    lastValidatedAt: ts(),
    goldenHash: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objActorIdentity = defineObject({
  apiName: "ActorIdentity",
  displayName: "Actor Identity",
  pluralDisplayName: "Actor Identitys",
  description: "A DID-based identity record for an actor in the AWAI human-network plane.",
  primaryKeyPropertyApiName: "identityId",
  titlePropertyApiName: "identityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    identityId: str(),
    didValue: str(),
    displayName: str(),
    registeredAt: ts(),
    isVerified: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkBondOriginatesFrom = defineLink({
  apiName: "bondOriginatesFrom",
  one: {
    object: objActorIdentity,
    metadata: {
      apiName: "bondsInitiated",
      displayName: "bondsInitiated",
      pluralDisplayName: "bondsInitiated",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKeepingBond,
    metadata: {
      apiName: "originatingActor",
      displayName: "originatingActor",
      pluralDisplayName: "originatingActor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "identityId",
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
  manyForeignKeyProperty: "cellId",
});

export const linkReportCoversBonds = defineLink({
  apiName: "reportCoversBonds",
  one: {
    object: objCoverageReport,
    metadata: {
      apiName: "coveredBonds",
      displayName: "coveredBonds",
      pluralDisplayName: "coveredBonds",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKeepingBond,
    metadata: {
      apiName: "sourceReport",
      displayName: "sourceReport",
      pluralDisplayName: "sourceReport",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "reportId",
});

export const linkIdentityHoldsBond = defineLink({
  apiName: "identityHoldsBond",
  one: {
    object: objActorIdentity,
    metadata: {
      apiName: "bondsHeld",
      displayName: "bondsHeld",
      pluralDisplayName: "bondsHeld",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKeepingBond,
    metadata: {
      apiName: "boundActor",
      displayName: "boundActor",
      pluralDisplayName: "boundActor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "identityId",
});

export const linkArtifactValidatesCell = defineLink({
  apiName: "artifactValidatesCell",
  one: {
    object: objKotobaArtifact,
    metadata: {
      apiName: "validatedCells",
      displayName: "validatedCells",
      pluralDisplayName: "validatedCells",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSocialCell,
    metadata: {
      apiName: "sourceArtifact",
      displayName: "sourceArtifact",
      pluralDisplayName: "sourceArtifact",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "artifactId",
});

export const actionEstablishKeepingBond = defineCreateObjectAction({
  objectType: objKeepingBond,
  apiName: "establish-keeping-bond",
  displayName: "Establish Keeping Bond",
  description: "Create a new consent-bound keeping bond between two actors, requiring explicit consent token.",
  status: "active",
  parameterConfiguration: {
    bondId: reqStr(),
    originActorId: reqStr(),
    targetActorId: reqStr(),
    consentToken: reqStr(),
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
  description: "Advance or revert the state machine of a social cell according to governance rules.",
  status: "active",
  parameterConfiguration: {
    cellId: reqStr(),
    cellState: reqStr(),
    memberCount: reqInt(),
    governanceMode: reqStr(),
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
  description: "Publish a new artifact into a social cell, subject to covenant and visibility rules.",
  status: "active",
  parameterConfiguration: {
    publicationId: reqStr(),
    cellId: reqStr(),
    authorActorId: reqStr(),
    contentHash: reqStr(),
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
  description: "Produce a snapshot report of covenant coverage across the actor network.",
  status: "active",
  parameterConfiguration: {
    reportId: reqStr(),
    generatedAt: reqTs(),
    totalBonds: reqInt(),
    coverageRatio: reqDbl(),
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
  description: "Run ontology parity checks and golden-file validation against an S-form artifact.",
  status: "active",
  parameterConfiguration: {
    artifactId: reqStr(),
    specVersion: reqStr(),
    isValid: reqBool(),
    lastValidatedAt: reqTs(),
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
  description: "Deactivate an active keeping bond, preserving the consent record for audit.",
  status: "active",
  parameterConfiguration: {
    bondId: reqStr(),
    originActorId: reqStr(),
    targetActorId: reqStr(),
    consentToken: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
