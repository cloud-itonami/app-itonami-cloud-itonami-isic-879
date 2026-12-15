export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-879" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-879-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.residentialcarecoordination" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic879" as const;
export const ONTOLOGY_DISPLAY_NAME = "Other Residential Care Activities Coordination" as const;
export const ONTOLOGY_SUMMARY = "Coordination-only ontology for ISIC Rev.4 class 879 residential care facilities (children's homes, shelters, halfway houses, non-medical rehabilitation) governed by a structured proposal-advise-govern" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/residential-care-coordination-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ResidentRecord": "entityId",
  "CoordinationProposal": "entityId",
  "GovernorDecision": "entityId",
  "SafetyConcernFlag": "entityId",
  "StaffShiftProposal": "entityId",
  "SupplyRequest": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "log-resident-note": {
    "objectType": "CoordinationProposal",
    "primaryKey": "entityId"
  },
  "schedule-family-or-guardian-visit": {
    "objectType": "CoordinationProposal",
    "primaryKey": "entityId"
  },
  "coordinate-supply-request": {
    "objectType": "CoordinationProposal",
    "primaryKey": "entityId"
  },
  "schedule-staff-shift-proposal": {
    "objectType": "CoordinationProposal",
    "primaryKey": "entityId"
  },
  "flag-safety-concern": {
    "objectType": "CoordinationProposal",
    "primaryKey": "entityId"
  },
  "resolve-safety-concern": {
    "objectType": "SafetyConcernFlag",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
