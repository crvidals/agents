/**
 * Represents the lifecycle state of a merchant within AGIL.
 *
 * It describes the state of the merchant as a commerce entity, which is a
 * different domain concept from the execution status of an agent or workflow.
 */
export enum MerchantStatus {
  /** The merchant is active and operating normally. */
  ACTIVE = 'ACTIVE',

  /** The merchant is not currently operating. */
  INACTIVE = 'INACTIVE',
}

/**
 * Represents a merchant participating in the AGIL onboarding workflow.
 *
 * It holds only the identity and basic business information required to
 * identify a commerce. Catalog data, technical configuration, onboarding
 * rules and workflow results are intentionally modeled by other domain
 * concepts, so this entity stays small by design.
 */
export interface Merchant {
  /**
   * A stable unique identifier of the merchant.
   *
   * It identifies the merchant independently of any workflow execution.
   */
  readonly id: string;

  /** The commercial name of the merchant. */
  readonly name: string;

  /** The legal or business registered name of the merchant. */
  readonly legalName: string;

  /** The current lifecycle state of the merchant within AGIL. */
  readonly status: MerchantStatus;

  /** The moment in time when the merchant entity was created. */
  readonly createdAt: Date;
}