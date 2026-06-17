export interface IUser {
  id: number;
  name: string;
  email: string;
  mobile: string;
  password: string;
  role: string;
}

export interface IBloodRequest {
  recipient?: IUser;
  created_at: string 
  id: number;
  recipient_id: number;
  title: string;
  description: string;
  blood_group: string;
  units_required: number;
  urgency: string;
  address: string;
  contact_phone: string;
  contact_email: string;
  proofs_urls: string[];
  status: string;
}


export interface IDonation {
  id : number;
  donor_id : number;
  blood_request_id : number;
  recipient_id : number;
  units_donated : number;
  status : string;
  created_at : string;
  updated_at : string;


  // Relations
  donor? : IUser;
  blood_request? : IBloodRequest;
  recipient? : IUser;
}