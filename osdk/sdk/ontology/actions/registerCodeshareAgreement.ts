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
    agreementEndDate: {
      displayName: 'AgreementEndDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    agreementStartDate: {
      displayName: 'AgreementStartDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    marketingCarrierCode: {
      displayName: 'MarketingCarrierCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    operatingCarrierCode: {
      displayName: 'OperatingCarrierCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    registrationDate: {
      displayName: 'RegistrationDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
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
   * Registers a new codeshare agreement between a marketing and operating carrier.
   */
  export interface Params {
    readonly agreementEndDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly agreementStartDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly marketingCarrierCode: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly operatingCarrierCode: ActionParam.PrimitiveType<'string'>;

    readonly registrationDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Registers a new codeshare agreement between a marketing and operating carrier.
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
 * Registers a new codeshare agreement between a marketing and operating carrier.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [agreementEndDate]
 * @param {ActionParam.PrimitiveType<"timestamp">} agreementStartDate
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isActive]
 * @param {ActionParam.PrimitiveType<"string">} marketingCarrierCode
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} operatingCarrierCode
 * @param {ActionParam.PrimitiveType<"timestamp">} [registrationDate]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerCodeshareAgreement extends ActionDefinition<registerCodeshareAgreement.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerCodeshareAgreement';
    description: 'Registers a new codeshare agreement between a marketing and operating carrier.';
    displayName: 'Register Codeshare Agreement';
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
