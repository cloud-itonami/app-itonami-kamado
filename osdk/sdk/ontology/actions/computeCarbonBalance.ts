import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace computeCarbonBalance {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    computedAt: {
      displayName: 'ComputedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
    fateEmissions: {
      displayName: 'FateEmissions';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    netEmissions: {
      displayName: 'NetEmissions';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    originEmissions: {
      displayName: 'OriginEmissions';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    processEmissions: {
      displayName: 'ProcessEmissions';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
   * Calculate origin, process, and fate emissions for a synthesis run and produce a carbon balance record.
   */
  export interface Params {
    readonly computedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly fateEmissions: ActionParam.PrimitiveType<'double'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly netEmissions?: ActionParam.PrimitiveType<'double'> | null;

    readonly originEmissions: ActionParam.PrimitiveType<'double'>;

    readonly processEmissions: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Calculate origin, process, and fate emissions for a synthesis run and produce a carbon balance record.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: computeCarbonBalance.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<computeCarbonBalance.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Calculate origin, process, and fate emissions for a synthesis run and produce a carbon balance record.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [computedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"double">} fateEmissions
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"double">} [netEmissions]
 * @param {ActionParam.PrimitiveType<"double">} originEmissions
 * @param {ActionParam.PrimitiveType<"double">} processEmissions
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface computeCarbonBalance extends ActionDefinition<computeCarbonBalance.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'computeCarbonBalance';
    description: 'Calculate origin, process, and fate emissions for a synthesis run and produce a carbon balance record.';
    displayName: 'Compute Carbon Balance';
    modifiedEntities: {
      CarbonBalance: {
        created: true;
        modified: false;
      };
    };
    parameters: computeCarbonBalance.ParamsDefinition;
    rid: 'ri.action.compute-carbon-balance';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'compute-carbon-balance';

    signatures: computeCarbonBalance.Signatures;
  };
  apiName: 'computeCarbonBalance';
  type: 'action';
  unsanitizedApiName: 'compute-carbon-balance';
  osdkMetadata: typeof $osdkMetadata;
}

export const computeCarbonBalance: computeCarbonBalance = {
  apiName: 'computeCarbonBalance',
  type: 'action',
  unsanitizedApiName: 'compute-carbon-balance',
  osdkMetadata: $osdkMetadata,
};
