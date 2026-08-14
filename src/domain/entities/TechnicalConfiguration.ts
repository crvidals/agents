/**
 * Represents the technical setup of a merchant.
 *
 * It contains only the information required by the Technical Configuration
 * Agent: whether the payment integration and webhook are enabled and whether
 * the API credentials are present. It is a pure data contract with no business
 * logic.
 */
export interface TechnicalConfiguration {
  /** The stable identifier of the merchant this configuration belongs to. */
  readonly merchantId: string;

  /** Whether the merchant's payment integration is enabled. */
  readonly paymentIntegrationEnabled: boolean;

  /** Whether the merchant's webhook is enabled. */
  readonly webhookEnabled: boolean;

  /** Whether the merchant's API credentials are configured. */
  readonly apiCredentialsConfigured: boolean;
}