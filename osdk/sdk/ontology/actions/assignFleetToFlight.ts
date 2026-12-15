import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace assignFleetToFlight {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    aircraftRegistration: {
      displayName: 'AircraftRegistration';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    aircraftType: {
      displayName: 'AircraftType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    assignedAt: {
      displayName: 'AssignedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    assignedFlightNumber: {
      displayName: 'AssignedFlightNumber';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    assignmentStatus: {
      displayName: 'AssignmentStatus';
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
    seatCapacity: {
      displayName: 'SeatCapacity';
      multiplicity: false;
      nullable: true;
      type: 'integer';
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
   * Assign an aircraft type and registration to a flight schedule.
   */
  export interface Params {
    readonly aircraftRegistration: ActionParam.PrimitiveType<'string'>;

    readonly aircraftType: ActionParam.PrimitiveType<'string'>;

    readonly assignedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly assignedFlightNumber: ActionParam.PrimitiveType<'string'>;

    readonly assignmentStatus?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly seatCapacity?: ActionParam.PrimitiveType<'integer'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Assign an aircraft type and registration to a flight schedule.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: assignFleetToFlight.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<assignFleetToFlight.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Assign an aircraft type and registration to a flight schedule.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} aircraftRegistration
 * @param {ActionParam.PrimitiveType<"string">} aircraftType
 * @param {ActionParam.PrimitiveType<"timestamp">} [assignedAt]
 * @param {ActionParam.PrimitiveType<"string">} assignedFlightNumber
 * @param {ActionParam.PrimitiveType<"string">} [assignmentStatus]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"integer">} [seatCapacity]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface assignFleetToFlight extends ActionDefinition<assignFleetToFlight.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'assignFleetToFlight';
    description: 'Assign an aircraft type and registration to a flight schedule.';
    displayName: '機材割当';
    modifiedEntities: {
      FleetAssignment: {
        created: true;
        modified: false;
      };
    };
    parameters: assignFleetToFlight.ParamsDefinition;
    rid: 'ri.action.assign-fleet-to-flight';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'assign-fleet-to-flight';

    signatures: assignFleetToFlight.Signatures;
  };
  apiName: 'assignFleetToFlight';
  type: 'action';
  unsanitizedApiName: 'assign-fleet-to-flight';
  osdkMetadata: typeof $osdkMetadata;
}

export const assignFleetToFlight: assignFleetToFlight = {
  apiName: 'assignFleetToFlight',
  type: 'action',
  unsanitizedApiName: 'assign-fleet-to-flight',
  osdkMetadata: $osdkMetadata,
};
