export interface JurisdictionRuleCreate {
  country: string;
  state?: string;
  rule_type: string;
  description: string;
  is_active?: boolean;
}

export interface JurisdictionRuleUpdate {
  country?: string;
  state?: string;
  rule_type?: string;
  description?: string;
  is_active?: boolean;
}

export interface JurisdictionRuleOut {
  id: string;
  country: string;
  state?: string;
  rule_type: string;
  description: string;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}
