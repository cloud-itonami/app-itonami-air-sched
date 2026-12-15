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
  description: "Common governed interface for cloud-itonami/app-itonami-air-sched under ADR-2608130100 and ADR-0093.",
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

export const objFlightSchedule = defineObject({
  apiName: "FlightSchedule",
  displayName: "便スケジュール",
  pluralDisplayName: "便スケジュールs",
  description: "A registered airline flight schedule entry containing route, timing, and operational day information.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    flightNumber: str(),
    carrierCode: str(),
    originAirportCode: str(),
    destinationAirportCode: str(),
    departureTime: str(),
    arrivalTime: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAirportSlot = defineObject({
  apiName: "AirportSlot",
  displayName: "空港スロット",
  pluralDisplayName: "空港スロットs",
  description: "An airport slot request or allocation record governing takeoff/landing permission at a specific airport.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    airportCode: str(),
    slotDate: str(),
    slotTimeWindow: str(),
    requestedByFlightNumber: str(),
    allocationStatus: str(),
    allocatedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCodeshareAgreement = defineObject({
  apiName: "CodeshareAgreement",
  displayName: "コードシェア契約",
  pluralDisplayName: "コードシェア契約s",
  description: "A codeshare registration linking a marketing carrier to an operating carrier for a shared flight route.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    marketingCarrierCode: str(),
    operatingCarrierCode: str(),
    sharedFlightNumber: str(),
    routeOrigin: str(),
    routeDestination: str(),
    agreementStatus: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFleetAssignment = defineObject({
  apiName: "FleetAssignment",
  displayName: "機材割当",
  pluralDisplayName: "機材割当s",
  description: "An aircraft type assignment record linking a specific aircraft registration to a flight schedule.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    aircraftRegistration: str(),
    aircraftType: str(),
    assignedFlightNumber: str(),
    seatCapacity: int(),
    assignmentStatus: str(),
    assignedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGateAssignment = defineObject({
  apiName: "GateAssignment",
  displayName: "ゲート割当",
  pluralDisplayName: "ゲート割当s",
  description: "A gate assignment record linking a flight to a specific terminal gate at an airport.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    airportCode: str(),
    terminalCode: str(),
    gateCode: str(),
    assignedFlightNumber: str(),
    boardingStart: str(),
    boardingEnd: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFrequencyChange = defineObject({
  apiName: "FrequencyChange",
  displayName: "運航頻度変更",
  pluralDisplayName: "運航頻度変更s",
  description: "A record of a change in the operating frequency of a flight route.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    flightNumber: str(),
    previousFrequency: str(),
    newFrequency: str(),
    changeReason: str(),
    effectiveFrom: str(),
    approvalStatus: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkFlightHasSlot = defineLink({
  apiName: "flightHasSlot",
  one: {
    object: objFlightSchedule,
    metadata: {
      apiName: "slotRecords",
      displayName: "slotRecords",
      pluralDisplayName: "slotRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAirportSlot,
    metadata: {
      apiName: "flightSchedule",
      displayName: "flightSchedule",
      pluralDisplayName: "flightSchedule",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkFlightHasFleetAssignment = defineLink({
  apiName: "flightHasFleetAssignment",
  one: {
    object: objFlightSchedule,
    metadata: {
      apiName: "fleetAssignments",
      displayName: "fleetAssignments",
      pluralDisplayName: "fleetAssignments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFleetAssignment,
    metadata: {
      apiName: "flightSchedule",
      displayName: "flightSchedule",
      pluralDisplayName: "flightSchedule",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkFlightHasGateAssignment = defineLink({
  apiName: "flightHasGateAssignment",
  one: {
    object: objFlightSchedule,
    metadata: {
      apiName: "gateAssignments",
      displayName: "gateAssignments",
      pluralDisplayName: "gateAssignments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGateAssignment,
    metadata: {
      apiName: "flightSchedule",
      displayName: "flightSchedule",
      pluralDisplayName: "flightSchedule",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCodeshareCoversFlight = defineLink({
  apiName: "codeshareCoversFlight",
  one: {
    object: objCodeshareAgreement,
    metadata: {
      apiName: "coveredFlights",
      displayName: "coveredFlights",
      pluralDisplayName: "coveredFlights",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFlightSchedule,
    metadata: {
      apiName: "codeshareAgreement",
      displayName: "codeshareAgreement",
      pluralDisplayName: "codeshareAgreement",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkFrequencyChangeAffectsFlight = defineLink({
  apiName: "frequencyChangeAffectsFlight",
  one: {
    object: objFrequencyChange,
    metadata: {
      apiName: "affectedFlights",
      displayName: "affectedFlights",
      pluralDisplayName: "affectedFlights",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFlightSchedule,
    metadata: {
      apiName: "frequencyChange",
      displayName: "frequencyChange",
      pluralDisplayName: "frequencyChange",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterFlightSchedule = defineCreateObjectAction({
  objectType: objFlightSchedule,
  apiName: "register-flight-schedule",
  displayName: "便スケジュール登録",
  description: "Register a new flight schedule entry with route, timing, and operating day details.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    flightNumber: reqStr(),
    carrierCode: reqStr(),
    originAirportCode: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRequestAirportSlot = defineCreateObjectAction({
  objectType: objAirportSlot,
  apiName: "request-airport-slot",
  displayName: "空港スロット要求",
  description: "Submit a slot request for a specific airport and time window on behalf of a flight.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    airportCode: reqStr(),
    slotDate: reqStr(),
    slotTimeWindow: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAllocateAirportSlot = defineCreateObjectAction({
  objectType: objAirportSlot,
  apiName: "allocate-airport-slot",
  displayName: "スロット割当",
  description: "Allocate or deny a pending airport slot request.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    airportCode: reqStr(),
    slotDate: reqStr(),
    slotTimeWindow: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterCodeshareAgreement = defineCreateObjectAction({
  objectType: objCodeshareAgreement,
  apiName: "register-codeshare-agreement",
  displayName: "コードシェア登録",
  description: "Register a new codeshare agreement between a marketing and operating carrier.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    marketingCarrierCode: reqStr(),
    operatingCarrierCode: reqStr(),
    sharedFlightNumber: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAssignFleetToFlight = defineCreateObjectAction({
  objectType: objFleetAssignment,
  apiName: "assign-fleet-to-flight",
  displayName: "機材割当",
  description: "Assign an aircraft type and registration to a flight schedule.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    aircraftRegistration: reqStr(),
    aircraftType: reqStr(),
    assignedFlightNumber: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSubmitFrequencyChange = defineCreateObjectAction({
  objectType: objFrequencyChange,
  apiName: "submit-frequency-change",
  displayName: "運航頻度変更申請",
  description: "Submit a frequency change request for an existing flight route.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    flightNumber: reqStr(),
    previousFrequency: reqStr(),
    newFrequency: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
