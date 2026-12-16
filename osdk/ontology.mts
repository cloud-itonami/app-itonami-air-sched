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

export const objFlightSchedule = defineObject({
  apiName: "FlightSchedule",
  displayName: "Flight Schedule",
  pluralDisplayName: "Flight Schedules",
  description: "A registered airline flight schedule entry containing route, timing, and operational day-of-week information.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    flightNumber: str(),
    originAirportCode: str(),
    destinationAirportCode: str(),
    departureTime: ts(),
    arrivalTime: ts(),
    operatingDays: str(),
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

export const objAirportSlot = defineObject({
  apiName: "AirportSlot",
  displayName: "Airport Slot",
  pluralDisplayName: "Airport Slots",
  description: "An airport slot allocation record governing take-off or landing permission at a specific airport.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    airportCode: str(),
    slotDate: ts(),
    slotTime: ts(),
    slotDirection: str(),
    isAllocated: bool(),
    requestDate: ts(),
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

export const objFleetAssignment = defineObject({
  apiName: "FleetAssignment",
  displayName: "Fleet Assignment",
  pluralDisplayName: "Fleet Assignments",
  description: "A record binding a specific aircraft registration to a flight schedule for operational execution.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    aircraftRegistration: str(),
    assignedFlightNumber: str(),
    assignmentDate: ts(),
    isConfirmed: bool(),
    seatingCapacity: int(),
    fuelCapacityLitres: dbl(),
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

export const objGateAssignment = defineObject({
  apiName: "GateAssignment",
  displayName: "Gate Assignment",
  pluralDisplayName: "Gate Assignments",
  description: "A record assigning a terminal gate to a flight for passenger boarding and baggage handling.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    gateCode: str(),
    terminalCode: str(),
    assignedFlightNumber: str(),
    boardingStartTime: ts(),
    isJetBridge: bool(),
    assignmentDate: ts(),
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

export const objFrequencyChange = defineObject({
  apiName: "FrequencyChange",
  displayName: "Frequency Change",
  pluralDisplayName: "Frequency Changes",
  description: "A submitted request to modify the operating frequency or schedule of an existing flight route.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    originalFlightNumber: str(),
    proposedNewDays: str(),
    proposedNewDepartureTime: ts(),
    changeReason: str(),
    isApproved: bool(),
    submissionDate: ts(),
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

export const objCodeshareAgreement = defineObject({
  apiName: "CodeshareAgreement",
  displayName: "Codeshare Agreement",
  pluralDisplayName: "Codeshare Agreements",
  description: "A registered codeshare agreement between two airlines allowing one carrier to market flights operated by another.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    marketingCarrierCode: str(),
    operatingCarrierCode: str(),
    agreementStartDate: ts(),
    agreementEndDate: ts(),
    isActive: bool(),
    registrationDate: ts(),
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

export const linkFlightHasFrequencyChange = defineLink({
  apiName: "flightHasFrequencyChange",
  one: {
    object: objFlightSchedule,
    metadata: {
      apiName: "frequencyChanges",
      displayName: "frequencyChanges",
      pluralDisplayName: "frequencyChanges",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFrequencyChange,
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

export const linkToRepositoryAnchor = defineLink({
  apiName: "airSchedToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "airSchedGovernedRecords",
      displayName: "airSchedGovernedRecords",
      pluralDisplayName: "airSchedGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFlightSchedule,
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
  apiName: "airSchedToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "airSchedDomainItems",
      displayName: "airSchedDomainItems",
      pluralDisplayName: "airSchedDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFlightSchedule,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionRegisterFlightSchedule = defineCreateObjectAction({
  objectType: objFlightSchedule,
  apiName: "register-flight-schedule",
  displayName: "Register Flight Schedule",
  description: "Registers a new flight schedule with route, timing, and operating day information.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    flightNumber: reqStr(),
    originAirportCode: reqStr(),
    destinationAirportCode: reqStr(),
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
  displayName: "Request Airport Slot",
  description: "Submits a slot request to the airport authority for a specific departure or arrival window.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    airportCode: reqStr(),
    slotDate: reqTs(),
    slotTime: reqTs(),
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
  displayName: "Allocate Airport Slot",
  description: "Confirms and allocates a previously requested airport slot.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    airportCode: reqStr(),
    slotDate: reqTs(),
    slotTime: reqTs(),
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
  displayName: "Assign Fleet to Flight",
  description: "Binds a specific aircraft registration to a flight schedule for operational execution.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    aircraftRegistration: reqStr(),
    assignedFlightNumber: reqStr(),
    assignmentDate: reqTs(),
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
  displayName: "Submit Frequency Change",
  description: "Submits a request to modify the operating frequency of an existing flight route.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    originalFlightNumber: reqStr(),
    proposedNewDays: reqStr(),
    proposedNewDepartureTime: reqTs(),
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
  displayName: "Register Codeshare Agreement",
  description: "Registers a new codeshare agreement between a marketing and operating carrier.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    marketingCarrierCode: reqStr(),
    operatingCarrierCode: reqStr(),
    agreementStartDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
