export interface OrganisationCreate {
  name: string;
  description?: string;
  country?: string;
  registration_number?: string;
  is_active?: boolean;
}

export interface OrganisationUpdate {
  name?: string;
  description?: string;
  country?: string;
  registration_number?: string;
  is_active?: boolean;
}

export interface OrganisationOut {
  id: string;
  name: string;
  description?: string;
  country?: string;
  registration_number?: string;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}
