import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordAssetObservation {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    assetCategory: {
      displayName: 'AssetCategory';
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
    lastObservedAt: {
      displayName: 'LastObservedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    maintenanceRequired: {
      displayName: 'MaintenanceRequired';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    observationState: {
      displayName: 'ObservationState';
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
   * Log a new observation against a refinery asset and advance the asset observation state machine.
   */
  export interface Params {
    readonly assetCategory: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly lastObservedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly maintenanceRequired?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly observationState: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Log a new observation against a refinery asset and advance the asset observation state machine.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordAssetObservation.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordAssetObservation.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Log a new observation against a refinery asset and advance the asset observation state machine.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} assetCategory
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} lastObservedAt
 * @param {ActionParam.PrimitiveType<"boolean">} [maintenanceRequired]
 * @param {ActionParam.PrimitiveType<"string">} observationState
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface recordAssetObservation extends ActionDefinition<recordAssetObservation.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordAssetObservation';
    description: 'Log a new observation against a refinery asset and advance the asset observation state machine.';
    displayName: 'Record Asset Observation';
    modifiedEntities: {
      RefineryAsset: {
        created: true;
        modified: false;
      };
    };
    parameters: recordAssetObservation.ParamsDefinition;
    rid: 'ri.action.record-asset-observation';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-asset-observation';

    signatures: recordAssetObservation.Signatures;
  };
  apiName: 'recordAssetObservation';
  type: 'action';
  unsanitizedApiName: 'record-asset-observation';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordAssetObservation: recordAssetObservation = {
  apiName: 'recordAssetObservation',
  type: 'action',
  unsanitizedApiName: 'record-asset-observation',
  osdkMetadata: $osdkMetadata,
};
