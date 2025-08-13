// export interface NotificationCreate {
//   user_id: string;
//   type: 'email' | 'sms' | 'in_app';
//   title: string;
//   message: string;
//   status?: 'queued' | 'sent' | 'failed';
// }

// export interface NotificationUpdate {
//   title?: string;
//   message?: string;
//   status?: 'queued' | 'sent' | 'failed';
// }

// export interface NotificationOut {
//   id: string;
//   user_id: string;
//   type: 'email' | 'sms' | 'in_app';
//   title: string;
//   message: string;
//   status: 'queued' | 'sent' | 'failed';
//   created_at: string;
//   updated_at: string;
//   is_read: boolean;
// }



export interface NotificationCreate {
  user_id: string;
  type: 'email' | 'sms' | 'in_app';
  title: string;
  message: string;
  status?: 'queued' | 'sent' | 'failed';
  channel_id?: string;
  trigger_event?: string;
  sent_at?: string; // ISO datetime string
}

export interface NotificationUpdate {
  title?: string;
  message?: string;
  status?: 'queued' | 'sent' | 'failed';
  channel_id?: string;
  trigger_event?: string;
  sent_at?: string;
}

export interface NotificationOut {
  id: string;
  user_id: string;
  type: 'email' | 'sms' | 'in_app';
  title: string;
  message: string;
  status: 'queued' | 'sent' | 'failed';
  created_at: string;
  updated_at: string;
  is_read: boolean;
  channel_id?: string;
  trigger_event?: string;
  sent_at?: string;
}

export interface DisputeNotifications{

  // id: string;
  // userId: string; 
  // username: string;
  // notification: {
  //   title: string;
  //   message: string;
  //   type: string;
  //   status: string;
  // };
  // relatedDisputeId: string;
  // createdAt: string; 
  // role: string;

  id: string; // UUID of the notification
  user_id: string; // UUID of the user
  username: string;
  title: string;
  message: string;
  type: 'in_app' | string; // can be made stricter with known values
  status: 'Open' | 'Closed' | string; // adjust as needed
  related_dispute_id: string; // UUID of the related dispute
  created_at: string; // ISO 8601 datetime string
  role: string;
  file: File;


}