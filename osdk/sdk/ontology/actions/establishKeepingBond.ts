import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace establishKeepingBond {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    bondId: {
      displayName: 'BondId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    consentToken: {
      displayName: 'ConsentToken';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    covenantScope: {
      displayName: 'CovenantScope';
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
    identityId: {
      displayName: 'IdentityId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    originActorId: {
      displayName: 'OriginActorId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    reportId: {
      displayName: 'ReportId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    targetActorId: {
      displayName: 'TargetActorId';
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
   * Create a new consent-bound keeping bond between two actors, requiring explicit consent token.
   */
  export interface Params {
    readonly bondId: ActionParam.PrimitiveType<'string'>;

    readonly consentToken: ActionParam.PrimitiveType<'string'>;

    readonly covenantScope?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly identityId?: ActionParam.PrimitiveType<'string'> | null;

    readonly isActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly originActorId: ActionParam.PrimitiveType<'string'>;

    readonly reportId?: ActionParam.PrimitiveType<'string'> | null;

    readonly targetActorId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Create a new consent-bound keeping bond between two actors, requiring explicit consent token.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: establishKeepingBond.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<establishKeepingBond.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Create a new consent-bound keeping bond between two actors, requiring explicit consent token.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} bondId
 * @param {ActionParam.PrimitiveType<"string">} consentToken
 * @param {ActionParam.PrimitiveType<"string">} [covenantScope]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [identityId]
 * @param {ActionParam.PrimitiveType<"boolean">} [isActive]
 * @param {ActionParam.PrimitiveType<"string">} originActorId
 * @param {ActionParam.PrimitiveType<"string">} [reportId]
 * @param {ActionParam.PrimitiveType<"string">} targetActorId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface establishKeepingBond extends ActionDefinition<establishKeepingBond.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'establishKeepingBond';
    description: 'Create a new consent-bound keeping bond between two actors, requiring explicit consent token.';
    displayName: 'Establish Keeping Bond';
    modifiedEntities: {
      KeepingBond: {
        created: true;
        modified: false;
      };
    };
    parameters: establishKeepingBond.ParamsDefinition;
    rid: 'ri.action.establish-keeping-bond';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'establish-keeping-bond';

    signatures: establishKeepingBond.Signatures;
  };
  apiName: 'establishKeepingBond';
  type: 'action';
  unsanitizedApiName: 'establish-keeping-bond';
  osdkMetadata: typeof $osdkMetadata;
}

export const establishKeepingBond: establishKeepingBond = {
  apiName: 'establishKeepingBond',
  type: 'action',
  unsanitizedApiName: 'establish-keeping-bond',
  osdkMetadata: $osdkMetadata,
};
