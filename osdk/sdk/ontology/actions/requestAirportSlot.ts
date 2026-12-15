import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace requestAirportSlot {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    airportCode: {
      displayName: 'AirportCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    allocatedAt: {
      displayName: 'AllocatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    allocationStatus: {
      displayName: 'AllocationStatus';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    requestedByFlightNumber: {
      displayName: 'RequestedByFlightNumber';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    slotDate: {
      displayName: 'SlotDate';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    slotTimeWindow: {
      displayName: 'SlotTimeWindow';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Submit a slot request for a specific airport and time window on behalf of a flight.
   */
  export interface Params {
    readonly airportCode: ActionParam.PrimitiveType<'string'>;

    readonly allocatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly allocationStatus?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly requestedByFlightNumber?: ActionParam.PrimitiveType<'string'> | null;

    readonly slotDate: ActionParam.PrimitiveType<'string'>;

    readonly slotTimeWindow: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Submit a slot request for a specific airport and time window on behalf of a flight.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: requestAirportSlot.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<requestAirportSlot.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Submit a slot request for a specific airport and time window on behalf of a flight.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} airportCode
 * @param {ActionParam.PrimitiveType<"timestamp">} [allocatedAt]
 * @param {ActionParam.PrimitiveType<"string">} [allocationStatus]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [requestedByFlightNumber]
 * @param {ActionParam.PrimitiveType<"string">} slotDate
 * @param {ActionParam.PrimitiveType<"string">} slotTimeWindow
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface requestAirportSlot extends ActionDefinition<requestAirportSlot.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'requestAirportSlot';
    description: 'Submit a slot request for a specific airport and time window on behalf of a flight.';
    displayName: '空港スロット要求';
    modifiedEntities: {
      AirportSlot: {
        created: true;
        modified: false;
      };
    };
    parameters: requestAirportSlot.ParamsDefinition;
    rid: 'ri.action.request-airport-slot';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'request-airport-slot';

    signatures: requestAirportSlot.Signatures;
  };
  apiName: 'requestAirportSlot';
  type: 'action';
  unsanitizedApiName: 'request-airport-slot';
  osdkMetadata: typeof $osdkMetadata;
}

export const requestAirportSlot: requestAirportSlot = {
  apiName: 'requestAirportSlot',
  type: 'action',
  unsanitizedApiName: 'request-airport-slot',
  osdkMetadata: $osdkMetadata,
};
