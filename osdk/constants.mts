export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-6391" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-639-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.communitynewswireservice" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic6391" as const;
export const ONTOLOGY_DISPLAY_NAME = "Community News Wire Service" as const;
export const ONTOLOGY_SUMMARY = "Ontology for a subscriber news-wire operator that gathers, verifies, and distributes news content to subscribing media outlets." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/community-news-wire-service-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "StoryIntake": "entityId",
  "SourceVerification": "entityId",
  "LegalSensitivityScreen": "entityId",
  "DistributionRecord": "entityId",
  "CorrectionRetraction": "entityId",
  "WireDeskOperator": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "submit-story-intake": {
    "objectType": "StoryIntake",
    "primaryKey": "entityId"
  },
  "verify-source": {
    "objectType": "SourceVerification",
    "primaryKey": "entityId"
  },
  "screen-legal-sensitivity": {
    "objectType": "LegalSensitivityScreen",
    "primaryKey": "entityId"
  },
  "distribute-story": {
    "objectType": "DistributionRecord",
    "primaryKey": "entityId"
  },
  "issue-correction": {
    "objectType": "CorrectionRetraction",
    "primaryKey": "entityId"
  },
  "assign-operator": {
    "objectType": "WireDeskOperator",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
