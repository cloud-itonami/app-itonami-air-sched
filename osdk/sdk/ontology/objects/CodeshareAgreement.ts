import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { FlightSchedule } from './FlightSchedule.js';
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

export namespace CodeshareAgreement {
  export type PropertyKeys =
    | 'agreementStatus'
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'marketingCarrierCode'
    | 'operatingCarrierCode'
    | 'routeDestination'
    | 'routeOrigin'
    | 'sharedFlightNumber'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly coveredFlights: FlightSchedule.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AgreementStatus'
     */
    readonly agreementStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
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
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MarketingCarrierCode'
     */
    readonly marketingCarrierCode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OperatingCarrierCode'
     */
    readonly operatingCarrierCode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RouteDestination'
     */
    readonly routeDestination: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RouteOrigin'
     */
    readonly routeOrigin: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SharedFlightNumber'
     */
    readonly sharedFlightNumber: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<CodeshareAgreement, CodeshareAgreement.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CodeshareAgreement.Props = keyof CodeshareAgreement.Props,
  > = $Osdk.Instance<CodeshareAgreement, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CodeshareAgreement.Props = keyof CodeshareAgreement.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface CodeshareAgreement extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'CodeshareAgreement';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: CodeshareAgreement.ObjectSet;
    props: CodeshareAgreement.Props;
    linksType: CodeshareAgreement.Links;
    strictProps: CodeshareAgreement.StrictProps;
    requiredProps: 'entityId';
    apiName: 'CodeshareAgreement';
    description: 'A codeshare registration linking a marketing carrier to an operating carrier for a shared flight route.';
    displayName: 'コードシェア契約';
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
      coveredFlights: $ObjectMetadata.Link<FlightSchedule, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AgreementStatus'
       */
      agreementStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MarketingCarrierCode'
       */
      marketingCarrierCode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OperatingCarrierCode'
       */
      operatingCarrierCode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RouteDestination'
       */
      routeDestination: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RouteOrigin'
       */
      routeOrigin: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SharedFlightNumber'
       */
      sharedFlightNumber: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.CodeshareAgreement';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const CodeshareAgreement = {
  type: 'object',
  apiName: 'CodeshareAgreement',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.CodeshareAgreement',
  },
} satisfies CodeshareAgreement & { internalDoNotUseMetadata: { rid: string } } as CodeshareAgreement;
