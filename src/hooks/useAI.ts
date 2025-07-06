import { useMutation, useQueryClient } from '@tanstack/react-query';
import { AIService, OCRLogCreate, OCRLogUpdate, RiskScoreCreate, RiskScoreUpdate } from '@/services/ai.service';
import { toast } from '@/components/ui/use-toast'; // Optional for toast notifications

export function useCreateOCRLog() {
  // const { toast } = useToast();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: OCRLogCreate) => AIService.createOCRLog(payload),
    onSuccess: (data: any) => {
      toast({ title: 'OCR Log Created', description: `ID: ${data.id}`, variant: 'success' });
      queryClient.invalidateQueries({ queryKey: ['ocr-logs'] });
    },
    onError: (error: any) => {
      toast({ title: 'Error', description: error.message || 'Failed to create OCR log', variant: 'destructive' });
    },
  });
}

export function useUpdateOCRLog() {
  // const { toast } = useToast();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, payload }: { id: string; payload: OCRLogUpdate }) =>
      AIService.updateOCRLog(id, payload),
    onSuccess: (data) => {
      toast({ title: 'OCR Log Updated', description: `ID: ${data.id}`, variant: 'success' });
      queryClient.invalidateQueries({ queryKey: ['ocr-logs'] });
    },
    onError: (error: any) => {
      toast({ title: 'Error', description: error.message || 'Failed to update OCR log', variant: 'destructive' });
    },
  });
}

export function useCreateRiskScore() {
  // const { toast } = useToast();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: RiskScoreCreate) => AIService.createRiskScore(payload),
    onSuccess: (data) => {
      toast({ title: 'Risk Score Created', description: `ID: ${data.id}`, variant: 'success' });
      queryClient.invalidateQueries({ queryKey: ['risk-scores'] });
    },
    onError: (error: any) => {
      toast({ title: 'Error', description: error.message || 'Failed to create risk score', variant: 'destructive' });
    },
  });
}

export function useUpdateRiskScore() {
  // const { toast } = useToast();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, payload }: { id: string; payload: RiskScoreUpdate }) =>
      AIService.updateRiskScore(id, payload),
    onSuccess: (data) => {
      toast({ title: 'Risk Score Updated', description: `ID: ${data.id}`, variant: 'success' });
      queryClient.invalidateQueries({ queryKey: ['risk-scores'] });
    },
    onError: (error: any) => {
      toast({ title: 'Error', description: error.message || 'Failed to update risk score', variant: 'destructive' });
    },
  });
}
