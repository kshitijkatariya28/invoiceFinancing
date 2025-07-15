// export interface WebhookEventCreate {
//   event_type: string;
//   payload: Record<string, any>;
//   target_url: string;
//   trigger_source?: string;
// }

// export interface WebhookEventOut {
//   id: string;
//   event_type: string;
//   payload: Record<string, any>;
//   target_url: string;
//   status: string;
//   response_code?: number;
//   response_body?: string;
//   created_at: string;
// }


export interface WebhookEventCreate {
  event_type: string;
  target_url: string;
  payload: Record<string, any>;
}

export interface WebhookEventOut {
  id: string;
  event_type: string;
  target_url: string;
  payload: Record<string, any>;
  status: 'Queued' | 'Delivered' | 'Failed';
  response_code: number;
  response_body: string;
  retry_count: number;
  last_attempt_at: string;
  created_at: string;
}
