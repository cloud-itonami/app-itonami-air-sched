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
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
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
    isAllocated: {
      displayName: 'IsAllocated';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    requestDate: {
      displayName: 'RequestDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    slotDate: {
      displayName: 'SlotDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    slotDirection: {
      displayName: 'SlotDirection';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    slotTime: {
      displayName: 'SlotTime';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
   * Submits a slot request to the airport authority for a specific departure or arrival window.
   */
  export interface Params {
    readonly airportCode: ActionParam.PrimitiveType<'string'>;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isAllocated?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly requestDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly slotDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly slotDirection?: ActionParam.PrimitiveType<'string'> | null;

    readonly slotTime: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Submits a slot request to the airport authority for a specific departure or arrival window.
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
 * Submits a slot request to the airport authority for a specific departure or arrival window.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} airportCode
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isAllocated]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [requestDate]
 * @param {ActionParam.PrimitiveType<"timestamp">} slotDate
 * @param {ActionParam.PrimitiveType<"string">} [slotDirection]
 * @param {ActionParam.PrimitiveType<"timestamp">} slotTime
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface requestAirportSlot extends ActionDefinition<requestAirportSlot.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'requestAirportSlot';
    description: 'Submits a slot request to the airport authority for a specific departure or arrival window.';
    displayName: 'Request Airport Slot';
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
