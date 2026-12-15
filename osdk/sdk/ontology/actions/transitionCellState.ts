import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace transitionCellState {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    artifactId: {
      displayName: 'ArtifactId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    cellId: {
      displayName: 'CellId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    cellState: {
      displayName: 'CellState';
      multiplicity: false;
      nullable: false;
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
    governanceMode: {
      displayName: 'GovernanceMode';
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
    isPublic: {
      displayName: 'IsPublic';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastTransition: {
      displayName: 'LastTransition';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    memberCount: {
      displayName: 'MemberCount';
      multiplicity: false;
      nullable: false;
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
   * Advance or revert the state machine of a social cell according to governance rules.
   */
  export interface Params {
    readonly artifactId?: ActionParam.PrimitiveType<'string'> | null;

    readonly cellId: ActionParam.PrimitiveType<'string'>;

    readonly cellState: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isPublic?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastTransition?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly memberCount: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Advance or revert the state machine of a social cell according to governance rules.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: transitionCellState.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<transitionCellState.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Advance or revert the state machine of a social cell according to governance rules.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [artifactId]
 * @param {ActionParam.PrimitiveType<"string">} cellId
 * @param {ActionParam.PrimitiveType<"string">} cellState
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isPublic]
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastTransition]
 * @param {ActionParam.PrimitiveType<"integer">} memberCount
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface transitionCellState extends ActionDefinition<transitionCellState.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'transitionCellState';
    description: 'Advance or revert the state machine of a social cell according to governance rules.';
    displayName: 'Transition Cell State';
    modifiedEntities: {
      SocialCell: {
        created: true;
        modified: false;
      };
    };
    parameters: transitionCellState.ParamsDefinition;
    rid: 'ri.action.transition-cell-state';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'transition-cell-state';

    signatures: transitionCellState.Signatures;
  };
  apiName: 'transitionCellState';
  type: 'action';
  unsanitizedApiName: 'transition-cell-state';
  osdkMetadata: typeof $osdkMetadata;
}

export const transitionCellState: transitionCellState = {
  apiName: 'transitionCellState',
  type: 'action',
  unsanitizedApiName: 'transition-cell-state',
  osdkMetadata: $osdkMetadata,
};
