export const REPO_FULL_NAME = "cloud-itonami/app-itonami-air-sched" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-air-sched-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.airsched" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiAirSched" as const;
export const ONTOLOGY_DISPLAY_NAME = "Airline Schedule Management Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for airline flight schedule registration, airport slot allocation, codeshare agreements, and fleet/gate assignment within the itonami aviation scheduling domain." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/air-sched-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "FlightSchedule": "entityId",
  "AirportSlot": "entityId",
  "CodeshareAgreement": "entityId",
  "FleetAssignment": "entityId",
  "GateAssignment": "entityId",
  "FrequencyChange": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-flight-schedule": {
    "objectType": "FlightSchedule",
    "primaryKey": "entityId"
  },
  "request-airport-slot": {
    "objectType": "AirportSlot",
    "primaryKey": "entityId"
  },
  "allocate-airport-slot": {
    "objectType": "AirportSlot",
    "primaryKey": "entityId"
  },
  "register-codeshare-agreement": {
    "objectType": "CodeshareAgreement",
    "primaryKey": "entityId"
  },
  "assign-fleet-to-flight": {
    "objectType": "FleetAssignment",
    "primaryKey": "entityId"
  },
  "submit-frequency-change": {
    "objectType": "FrequencyChange",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
