import { z } from 'zod';

// --------------------------
// 🧩 Zod Schema
// --------------------------
// export const fxFeeLedgerSchema = z.object({
//   user_id: z.string().uuid(),
//   conversion_type: z.string().min(1, 'Conversion type is required'),
//   base_amount: z.number().positive(),
//   quote_amount: z.number().positive(),
//   base_currency: z.string().min(1),
//   quote_currency: z.string().min(1),
//   fee_percentage: z.number().min(0),
//   fee_amount: z.number().min(0),
//   notes: z.string().optional(),
// });

export const fxFeeLedgerSchema = z.object({
  user_id: z.string(),
  conversion_type: z.string(),
  base_amount: z.number(),
  quote_amount: z.number(),
  base_currency: z.string(),
  quote_currency: z.string(),
  fee_percentage: z.number(),
  fee_amount: z.number(),
  notes: z.string().optional(),
});

// --------------------------
// ✅ TypeScript Inference
// --------------------------
export type FxFeeLedgerCreate = z.infer<typeof fxFeeLedgerSchema>;
export type FxFeeLedgerUpdate = Partial<FxFeeLedgerCreate>;

export interface FxFeeLedgerOut extends FxFeeLedgerCreate {
  id: string;
  created_at: string;
  updated_at: string;
}
