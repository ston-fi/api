export type RouterInfoResponse = {
  address: string;
  major_version: number;
  minor_version: number;
  pton_master_address: string;
  pton_version: string;
  pton_wallet_address: string;
  router_type: string;
  pool_creation_enabled: boolean;
  is_locked: boolean;
  liquidity_provision_disabled?: boolean;
};
