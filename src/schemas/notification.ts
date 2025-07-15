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
