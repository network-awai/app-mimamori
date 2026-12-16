export const REPO_FULL_NAME = "network-awai/app-mimamori" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.network-awai-app-mimamori-v1" as const;
export const ONTOLOGY_NAMESPACE = "network.awai.mimamoricovenantkeeping" as const;
export const ONTOLOGY_API_NAME = "networkAwaiAppMimamori" as const;
export const ONTOLOGY_DISPLAY_NAME = "Mimamori Covenant Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for consent-bound keeping bonds, social cells, and Kotoba artifact validation within the AWAI human-network plane." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "mimamoriCovenantKeepingToRepositoryAnchor",
    "fromObject": "ActorIdentity",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "mimamoriCovenantKeepingToCanonicalParent",
    "fromObject": "ActorIdentity",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 3 as const;
export const SDK_PACKAGE_NAME = "@itonami/mimamori-covenant-keeping-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ActorIdentity": "entityId",
  "KeepingBond": "entityId",
  "SocialCell": "entityId",
  "KotobaArtifact": "entityId",
  "SocialPublication": "entityId",
  "CoverageReport": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "establish-keeping-bond": {
    "objectType": "KeepingBond",
    "primaryKey": "entityId"
  },
  "revoke-keeping-bond": {
    "objectType": "KeepingBond",
    "primaryKey": "entityId"
  },
  "transition-cell-state": {
    "objectType": "SocialCell",
    "primaryKey": "entityId"
  },
  "validate-kotoba-artifact": {
    "objectType": "KotobaArtifact",
    "primaryKey": "entityId"
  },
  "generate-coverage-report": {
    "objectType": "CoverageReport",
    "primaryKey": "entityId"
  },
  "publish-to-cell": {
    "objectType": "SocialPublication",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
