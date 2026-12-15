import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace initiateSynthesisRun {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    d3Compliant: {
      displayName: 'D3Compliant';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
    feedstockMassTonnes: {
      displayName: 'FeedstockMassTonnes';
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
    netCarbonEmissions: {
      displayName: 'NetCarbonEmissions';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    productMassTonnes: {
      displayName: 'ProductMassTonnes';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    runTimestamp: {
      displayName: 'RunTimestamp';
      multiplicity: false;
      nullable: false;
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
  };

  /**
   * Create a new synthesis run record and bind it to a refinery unit and feedstock provenance.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly d3Compliant?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly feedstockMassTonnes: ActionParam.PrimitiveType<'double'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly netCarbonEmissions?: ActionParam.PrimitiveType<'double'> | null;

    readonly productMassTonnes: ActionParam.PrimitiveType<'double'>;

    readonly runTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Create a new synthesis run record and bind it to a refinery unit and feedstock provenance.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: initiateSynthesisRun.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<initiateSynthesisRun.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Create a new synthesis run record and bind it to a refinery unit and feedstock provenance.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} [d3Compliant]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"double">} feedstockMassTonnes
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"double">} [netCarbonEmissions]
 * @param {ActionParam.PrimitiveType<"double">} productMassTonnes
 * @param {ActionParam.PrimitiveType<"timestamp">} runTimestamp
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface initiateSynthesisRun extends ActionDefinition<initiateSynthesisRun.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'initiateSynthesisRun';
    description: 'Create a new synthesis run record and bind it to a refinery unit and feedstock provenance.';
    displayName: 'Initiate Synthesis Run';
    modifiedEntities: {
      SynthesisRun: {
        created: true;
        modified: false;
      };
    };
    parameters: initiateSynthesisRun.ParamsDefinition;
    rid: 'ri.action.initiate-synthesis-run';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'initiate-synthesis-run';

    signatures: initiateSynthesisRun.Signatures;
  };
  apiName: 'initiateSynthesisRun';
  type: 'action';
  unsanitizedApiName: 'initiate-synthesis-run';
  osdkMetadata: typeof $osdkMetadata;
}

export const initiateSynthesisRun: initiateSynthesisRun = {
  apiName: 'initiateSynthesisRun',
  type: 'action',
  unsanitizedApiName: 'initiate-synthesis-run',
  osdkMetadata: $osdkMetadata,
};
