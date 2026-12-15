import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace scheduleStaffShiftProposal {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    effect: {
      displayName: 'Effect';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    isApproved: {
      displayName: 'IsApproved';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    narrative: {
      displayName: 'Narrative';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    proposalType: {
      displayName: 'ProposalType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    submittedAt: {
      displayName: 'SubmittedAt';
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
   * Submit a proposal for a staff shift arrangement subject to governor approval.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly effect: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isApproved?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly narrative?: ActionParam.PrimitiveType<'string'> | null;

    readonly proposalType: ActionParam.PrimitiveType<'string'>;

    readonly submittedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Submit a proposal for a staff shift arrangement subject to governor approval.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: scheduleStaffShiftProposal.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<scheduleStaffShiftProposal.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Submit a proposal for a staff shift arrangement subject to governor approval.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} effect
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isApproved]
 * @param {ActionParam.PrimitiveType<"string">} [narrative]
 * @param {ActionParam.PrimitiveType<"string">} proposalType
 * @param {ActionParam.PrimitiveType<"timestamp">} submittedAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface scheduleStaffShiftProposal extends ActionDefinition<scheduleStaffShiftProposal.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'scheduleStaffShiftProposal';
    description: 'Submit a proposal for a staff shift arrangement subject to governor approval.';
    displayName: 'Schedule Staff Shift Proposal';
    modifiedEntities: {
      CoordinationProposal: {
        created: true;
        modified: false;
      };
    };
    parameters: scheduleStaffShiftProposal.ParamsDefinition;
    rid: 'ri.action.schedule-staff-shift-proposal';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'schedule-staff-shift-proposal';

    signatures: scheduleStaffShiftProposal.Signatures;
  };
  apiName: 'scheduleStaffShiftProposal';
  type: 'action';
  unsanitizedApiName: 'schedule-staff-shift-proposal';
  osdkMetadata: typeof $osdkMetadata;
}

export const scheduleStaffShiftProposal: scheduleStaffShiftProposal = {
  apiName: 'scheduleStaffShiftProposal',
  type: 'action',
  unsanitizedApiName: 'schedule-staff-shift-proposal',
  osdkMetadata: $osdkMetadata,
};
