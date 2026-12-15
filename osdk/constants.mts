export const REPO_FULL_NAME = "network-awai/app-mimamori" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.network-awai-app-mimamori-v1" as const;
export const ONTOLOGY_NAMESPACE = "network.awai.mimamoricovenantkeeping" as const;
export const ONTOLOGY_API_NAME = "networkAwaiAppMimamori" as const;
export const ONTOLOGY_DISPLAY_NAME = "Mimamori Covenant Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for consent-bound keeping bonds, social cells, and covenant lifecycle management in the AWAI human-network plane." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/mimamori-covenant-keeping-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "KeepingBond": "bondId",
  "SocialCell": "cellId",
  "SocialPublication": "publicationId",
  "CoverageReport": "reportId",
  "KotobaArtifact": "artifactId",
  "ActorIdentity": "identityId"
} as const;
export const ACTION_BINDINGS = {
  "establish-keeping-bond": {
    "objectType": "KeepingBond",
    "primaryKey": "bondId"
  },
  "transition-cell-state": {
    "objectType": "SocialCell",
    "primaryKey": "cellId"
  },
  "publish-to-cell": {
    "objectType": "SocialPublication",
    "primaryKey": "publicationId"
  },
  "generate-coverage-report": {
    "objectType": "CoverageReport",
    "primaryKey": "reportId"
  },
  "validate-kotoba-artifact": {
    "objectType": "KotobaArtifact",
    "primaryKey": "artifactId"
  },
  "revoke-keeping-bond": {
    "objectType": "KeepingBond",
    "primaryKey": "bondId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
