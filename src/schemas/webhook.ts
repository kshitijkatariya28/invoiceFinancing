export interface WebhookEventCreate {
  event_type: string;
  payload: Record<string, any>;
  target_url: string;
  trigger_source?: string;
}

export interface WebhookEventOut {
  id: string;
  event_type: string;
  payload: Record<string, any>;
  target_url: string;
  status: string;
  response_code?: number;
  response_body?: string;
  created_at: string;
}
