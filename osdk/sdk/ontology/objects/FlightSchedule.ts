import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { AirportSlot } from './AirportSlot.js';
import type { FleetAssignment } from './FleetAssignment.js';
import type { GateAssignment } from './GateAssignment.js';
import type { CodeshareAgreement } from './CodeshareAgreement.js';
import type { FrequencyChange } from './FrequencyChange.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace FlightSchedule {
  export type PropertyKeys =
    | 'arrivalTime'
    | 'carrierCode'
    | 'createdAt'
    | 'departureTime'
    | 'destinationAirportCode'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'flightNumber'
    | 'governanceStatus'
    | 'originAirportCode'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly codeshareAgreement: $SingleLinkAccessor<CodeshareAgreement>;
    readonly fleetAssignments: FleetAssignment.ObjectSet;
    readonly frequencyChange: $SingleLinkAccessor<FrequencyChange>;
    readonly gateAssignments: GateAssignment.ObjectSet;
    readonly slotRecords: AirportSlot.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ArrivalTime'
     */
    readonly arrivalTime: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CarrierCode'
     */
    readonly carrierCode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DepartureTime'
     */
    readonly departureTime: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DestinationAirportCode'
     */
    readonly destinationAirportCode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'FlightNumber'
     */
    readonly flightNumber: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OriginAirportCode'
     */
    readonly originAirportCode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<FlightSchedule, FlightSchedule.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof FlightSchedule.Props = keyof FlightSchedule.Props,
  > = $Osdk.Instance<FlightSchedule, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof FlightSchedule.Props = keyof FlightSchedule.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface FlightSchedule extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'FlightSchedule';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: FlightSchedule.ObjectSet;
    props: FlightSchedule.Props;
    linksType: FlightSchedule.Links;
    strictProps: FlightSchedule.StrictProps;
    requiredProps: 'entityId';
    apiName: 'FlightSchedule';
    description: 'A registered airline flight schedule entry containing route, timing, and operational day information.';
    displayName: '便スケジュール';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      codeshareAgreement: $ObjectMetadata.Link<CodeshareAgreement, false>;
      fleetAssignments: $ObjectMetadata.Link<FleetAssignment, true>;
      frequencyChange: $ObjectMetadata.Link<FrequencyChange, false>;
      gateAssignments: $ObjectMetadata.Link<GateAssignment, true>;
      slotRecords: $ObjectMetadata.Link<AirportSlot, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ArrivalTime'
       */
      arrivalTime: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CarrierCode'
       */
      carrierCode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DepartureTime'
       */
      departureTime: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DestinationAirportCode'
       */
      destinationAirportCode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'FlightNumber'
       */
      flightNumber: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OriginAirportCode'
       */
      originAirportCode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.FlightSchedule';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const FlightSchedule = {
  type: 'object',
  apiName: 'FlightSchedule',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.FlightSchedule',
  },
} satisfies FlightSchedule & { internalDoNotUseMetadata: { rid: string } } as FlightSchedule;
