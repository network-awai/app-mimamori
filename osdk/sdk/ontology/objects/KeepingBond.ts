import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { ActorIdentity } from './ActorIdentity.js';
import type { CoverageReport } from './CoverageReport.js';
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

export namespace KeepingBond {
  export type PropertyKeys =
    | 'bondId'
    | 'consentToken'
    | 'covenantScope'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'identityId'
    | 'isActive'
    | 'originActorId'
    | 'reportId'
    | 'targetActorId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly boundActor: $SingleLinkAccessor<ActorIdentity>;
    readonly originatingActor: $SingleLinkAccessor<ActorIdentity>;
    readonly sourceReport: $SingleLinkAccessor<CoverageReport>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'BondId'
     */
    readonly bondId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ConsentToken'
     */
    readonly consentToken: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CovenantScope'
     */
    readonly covenantScope: $PropType['string'] | undefined;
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
     *   display name: 'IdentityId'
     */
    readonly identityId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsActive'
     */
    readonly isActive: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OriginActorId'
     */
    readonly originActorId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ReportId'
     */
    readonly reportId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TargetActorId'
     */
    readonly targetActorId: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<KeepingBond, KeepingBond.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof KeepingBond.Props = keyof KeepingBond.Props,
  > = $Osdk.Instance<KeepingBond, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof KeepingBond.Props = keyof KeepingBond.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface KeepingBond extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'KeepingBond';
  primaryKeyApiName: 'bondId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: KeepingBond.ObjectSet;
    props: KeepingBond.Props;
    linksType: KeepingBond.Links;
    strictProps: KeepingBond.StrictProps;
    requiredProps: 'bondId';
    apiName: 'KeepingBond';
    description: 'An explicit, consent-bound bond of watchful care between actors, without surveillance or scoring.';
    displayName: 'Keeping Bond';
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
      boundActor: $ObjectMetadata.Link<ActorIdentity, false>;
      originatingActor: $ObjectMetadata.Link<ActorIdentity, false>;
      sourceReport: $ObjectMetadata.Link<CoverageReport, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'bondId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'BondId'
       */
      bondId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ConsentToken'
       */
      consentToken: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CovenantScope'
       */
      covenantScope: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'IdentityId'
       */
      identityId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsActive'
       */
      isActive: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OriginActorId'
       */
      originActorId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ReportId'
       */
      reportId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TargetActorId'
       */
      targetActorId: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.KeepingBond';
    status: 'ACTIVE';
    titleProperty: 'bondId';
    type: 'object';
    visibility: undefined;
  };
}

export const KeepingBond = {
  type: 'object',
  apiName: 'KeepingBond',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'bondId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.KeepingBond',
  },
} satisfies KeepingBond & { internalDoNotUseMetadata: { rid: string } } as KeepingBond;
