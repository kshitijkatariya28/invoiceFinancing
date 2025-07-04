export interface ContractCreate {
  title: string;
  description?: string;
  start_date: string;  // ISO8601 format
  end_date: string;
  status: 'draft' | 'active' | 'expired' | 'terminated';
}

export interface ContractUpdate {
  title?: string;
  description?: string;
  start_date?: string;
  end_date?: string;
  status?: 'draft' | 'active' | 'expired' | 'terminated';
}

export interface ContractRead {
  id: string;
  title: string;
  description?: string;
  start_date: string;
  end_date: string;
  status: 'draft' | 'active' | 'expired' | 'terminated';
  created_at: string;
  updated_at: string;
}
