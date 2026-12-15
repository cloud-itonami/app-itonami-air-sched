import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerCodeshareAgreement {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    agreementStatus: {
      displayName: 'AgreementStatus';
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
    marketingCarrierCode: {
      displayName: 'MarketingCarrierCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    operatingCarrierCode: {
      displayName: 'OperatingCarrierCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    routeDestination: {
      displayName: 'RouteDestination';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    routeOrigin: {
      displayName: 'RouteOrigin';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    sharedFlightNumber: {
      displayName: 'SharedFlightNumber';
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
   * Register a new codeshare agreement between a marketing and operating carrier.
   */
  export interface Params {
    readonly agreementStatus?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly marketingCarrierCode: ActionParam.PrimitiveType<'string'>;

    readonly operatingCarrierCode: ActionParam.PrimitiveType<'string'>;

    readonly routeDestination?: ActionParam.PrimitiveType<'string'> | null;

    readonly routeOrigin?: ActionParam.PrimitiveType<'string'> | null;

    readonly sharedFlightNumber: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Register a new codeshare agreement between a marketing and operating carrier.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerCodeshareAgreement.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerCodeshareAgreement.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Register a new codeshare agreement between a marketing and operating carrier.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [agreementStatus]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} marketingCarrierCode
 * @param {ActionParam.PrimitiveType<"string">} operatingCarrierCode
 * @param {ActionParam.PrimitiveType<"string">} [routeDestination]
 * @param {ActionParam.PrimitiveType<"string">} [routeOrigin]
 * @param {ActionParam.PrimitiveType<"string">} sharedFlightNumber
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerCodeshareAgreement extends ActionDefinition<registerCodeshareAgreement.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerCodeshareAgreement';
    description: 'Register a new codeshare agreement between a marketing and operating carrier.';
    displayName: 'コードシェア登録';
    modifiedEntities: {
      CodeshareAgreement: {
        created: true;
        modified: false;
      };
    };
    parameters: registerCodeshareAgreement.ParamsDefinition;
    rid: 'ri.action.register-codeshare-agreement';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-codeshare-agreement';

    signatures: registerCodeshareAgreement.Signatures;
  };
  apiName: 'registerCodeshareAgreement';
  type: 'action';
  unsanitizedApiName: 'register-codeshare-agreement';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerCodeshareAgreement: registerCodeshareAgreement = {
  apiName: 'registerCodeshareAgreement',
  type: 'action',
  unsanitizedApiName: 'register-codeshare-agreement',
  osdkMetadata: $osdkMetadata,
};
