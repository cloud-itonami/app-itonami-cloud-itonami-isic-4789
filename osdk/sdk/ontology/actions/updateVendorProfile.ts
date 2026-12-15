import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace updateVendorProfile {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    annualRevenueEstimate: {
      displayName: 'AnnualRevenueEstimate';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    businessName: {
      displayName: 'BusinessName';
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
    isFormalized: {
      displayName: 'IsFormalized';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    registrationDate: {
      displayName: 'RegistrationDate';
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
    vendorId: {
      displayName: 'VendorId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Update vendor registration details, formalization status, or revenue estimates.
   */
  export interface Params {
    readonly annualRevenueEstimate?: ActionParam.PrimitiveType<'double'> | null;

    readonly businessName: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isFormalized?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly registrationDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly vendorId: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Update vendor registration details, formalization status, or revenue estimates.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: updateVendorProfile.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<updateVendorProfile.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Update vendor registration details, formalization status, or revenue estimates.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} [annualRevenueEstimate]
 * @param {ActionParam.PrimitiveType<"string">} businessName
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isFormalized]
 * @param {ActionParam.PrimitiveType<"timestamp">} registrationDate
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} vendorId
 */
export interface updateVendorProfile extends ActionDefinition<updateVendorProfile.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'updateVendorProfile';
    description: 'Update vendor registration details, formalization status, or revenue estimates.';
    displayName: 'Update Vendor Profile';
    modifiedEntities: {
      VendorProfile: {
        created: true;
        modified: false;
      };
    };
    parameters: updateVendorProfile.ParamsDefinition;
    rid: 'ri.action.update-vendor-profile';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'update-vendor-profile';

    signatures: updateVendorProfile.Signatures;
  };
  apiName: 'updateVendorProfile';
  type: 'action';
  unsanitizedApiName: 'update-vendor-profile';
  osdkMetadata: typeof $osdkMetadata;
}

export const updateVendorProfile: updateVendorProfile = {
  apiName: 'updateVendorProfile',
  type: 'action',
  unsanitizedApiName: 'update-vendor-profile',
  osdkMetadata: $osdkMetadata,
};
