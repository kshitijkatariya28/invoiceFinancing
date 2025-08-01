export interface ContractCreate {
  // title: string;
  // description?: string;
  // start_date: string;  // ISO8601 format
  // end_date: string;
  // status: 'draft' | 'active' | 'expired' | 'terminated';
    title?: string,
    name: string,
    start_date?: string;
    end_date?: string;
    description: string,
    address: string,
    contract_type: string,
    chain_id: string,
    abi: string,
    status?: string;
}

export interface ContractUpdate {
  // title?: string;
  // description?: string;
  // start_date?: string;
  // end_date?: string;
  // status?: 'draft' | 'active' | 'expired' | 'terminated';
  id?: string;
  name?: string;
  address?: string;
  chain_id?: string;
  description?: string;
  abi?:string;
  created_by?:string;
  contract_type?: string;
}

export interface ContractRead {
  id: string;
  name: string;
  address: string;
  chain_id: string;
  description?: string;
  abi?:string;
  created_by:string;
  contract_type: string;
}

export interface ContractOut{

  title: string;
  status: string;
  description: string;
  created_at: Date;
  updated_at: Date;
  expiry_date: Date;

}