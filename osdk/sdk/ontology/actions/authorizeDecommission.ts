import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace authorizeDecommission {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    plannedCompletionDate: {
      displayName: 'PlannedCompletionDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    plannedStartDate: {
      displayName: 'PlannedStartDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    roboticDecommissionEnabled: {
      displayName: 'RoboticDecommissionEnabled';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    transitionBridgeActive: {
      displayName: 'TransitionBridgeActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
   * Create and activate a decommission plan for a refinery unit, optionally enabling robotic decommissioning.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly plannedCompletionDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly plannedStartDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly roboticDecommissionEnabled: ActionParam.PrimitiveType<'boolean'>;

    readonly transitionBridgeActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Create and activate a decommission plan for a refinery unit, optionally enabling robotic decommissioning.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: authorizeDecommission.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<authorizeDecommission.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Create and activate a decommission plan for a refinery unit, optionally enabling robotic decommissioning.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} plannedCompletionDate
 * @param {ActionParam.PrimitiveType<"timestamp">} plannedStartDate
 * @param {ActionParam.PrimitiveType<"boolean">} roboticDecommissionEnabled
 * @param {ActionParam.PrimitiveType<"boolean">} [transitionBridgeActive]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface authorizeDecommission extends ActionDefinition<authorizeDecommission.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'authorizeDecommission';
    description: 'Create and activate a decommission plan for a refinery unit, optionally enabling robotic decommissioning.';
    displayName: 'Authorize Decommission';
    modifiedEntities: {
      DecommissionPlan: {
        created: true;
        modified: false;
      };
    };
    parameters: authorizeDecommission.ParamsDefinition;
    rid: 'ri.action.authorize-decommission';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'authorize-decommission';

    signatures: authorizeDecommission.Signatures;
  };
  apiName: 'authorizeDecommission';
  type: 'action';
  unsanitizedApiName: 'authorize-decommission';
  osdkMetadata: typeof $osdkMetadata;
}

export const authorizeDecommission: authorizeDecommission = {
  apiName: 'authorizeDecommission',
  type: 'action',
  unsanitizedApiName: 'authorize-decommission',
  osdkMetadata: $osdkMetadata,
};
