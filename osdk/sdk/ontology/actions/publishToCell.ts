import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace publishToCell {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    authorActorId: {
      displayName: 'AuthorActorId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    cellId: {
      displayName: 'CellId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    contentHash: {
      displayName: 'ContentHash';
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    publicationId: {
      displayName: 'PublicationId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    publishedAt: {
      displayName: 'PublishedAt';
      multiplicity: false;
      nullable: true;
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
    visibilityLevel: {
      displayName: 'VisibilityLevel';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
  };

  /**
   * Publish a new artifact into a social cell, subject to covenant and visibility rules.
   */
  export interface Params {
    readonly authorActorId: ActionParam.PrimitiveType<'string'>;

    readonly cellId: ActionParam.PrimitiveType<'string'>;

    readonly contentHash: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly publicationId: ActionParam.PrimitiveType<'string'>;

    readonly publishedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly visibilityLevel?: ActionParam.PrimitiveType<'string'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Publish a new artifact into a social cell, subject to covenant and visibility rules.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: publishToCell.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<publishToCell.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Publish a new artifact into a social cell, subject to covenant and visibility rules.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} authorActorId
 * @param {ActionParam.PrimitiveType<"string">} cellId
 * @param {ActionParam.PrimitiveType<"string">} contentHash
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} publicationId
 * @param {ActionParam.PrimitiveType<"timestamp">} [publishedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} [visibilityLevel]
 */
export interface publishToCell extends ActionDefinition<publishToCell.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'publishToCell';
    description: 'Publish a new artifact into a social cell, subject to covenant and visibility rules.';
    displayName: 'Publish to Cell';
    modifiedEntities: {
      SocialPublication: {
        created: true;
        modified: false;
      };
    };
    parameters: publishToCell.ParamsDefinition;
    rid: 'ri.action.publish-to-cell';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'publish-to-cell';

    signatures: publishToCell.Signatures;
  };
  apiName: 'publishToCell';
  type: 'action';
  unsanitizedApiName: 'publish-to-cell';
  osdkMetadata: typeof $osdkMetadata;
}

export const publishToCell: publishToCell = {
  apiName: 'publishToCell',
  type: 'action',
  unsanitizedApiName: 'publish-to-cell',
  osdkMetadata: $osdkMetadata,
};
