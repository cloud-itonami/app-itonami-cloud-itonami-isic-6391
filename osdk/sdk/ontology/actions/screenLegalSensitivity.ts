import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace screenLegalSensitivity {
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
    isCleared: {
      displayName: 'IsCleared';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    reviewerId: {
      displayName: 'ReviewerId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    riskCategory: {
      displayName: 'RiskCategory';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    screenedAt: {
      displayName: 'ScreenedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    screeningResult: {
      displayName: 'ScreeningResult';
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
   * Perform or update a legal sensitivity screening on a story.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isCleared?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly reviewerId: ActionParam.PrimitiveType<'string'>;

    readonly riskCategory: ActionParam.PrimitiveType<'string'>;

    readonly screenedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly screeningResult: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Perform or update a legal sensitivity screening on a story.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: screenLegalSensitivity.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<screenLegalSensitivity.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Perform or update a legal sensitivity screening on a story.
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
 * @param {ActionParam.PrimitiveType<"boolean">} [isCleared]
 * @param {ActionParam.PrimitiveType<"string">} reviewerId
 * @param {ActionParam.PrimitiveType<"string">} riskCategory
 * @param {ActionParam.PrimitiveType<"timestamp">} [screenedAt]
 * @param {ActionParam.PrimitiveType<"string">} screeningResult
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface screenLegalSensitivity extends ActionDefinition<screenLegalSensitivity.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'screenLegalSensitivity';
    description: 'Perform or update a legal sensitivity screening on a story.';
    displayName: 'Screen Legal Sensitivity';
    modifiedEntities: {
      LegalSensitivityScreen: {
        created: true;
        modified: false;
      };
    };
    parameters: screenLegalSensitivity.ParamsDefinition;
    rid: 'ri.action.screen-legal-sensitivity';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'screen-legal-sensitivity';

    signatures: screenLegalSensitivity.Signatures;
  };
  apiName: 'screenLegalSensitivity';
  type: 'action';
  unsanitizedApiName: 'screen-legal-sensitivity';
  osdkMetadata: typeof $osdkMetadata;
}

export const screenLegalSensitivity: screenLegalSensitivity = {
  apiName: 'screenLegalSensitivity',
  type: 'action',
  unsanitizedApiName: 'screen-legal-sensitivity',
  osdkMetadata: $osdkMetadata,
};
