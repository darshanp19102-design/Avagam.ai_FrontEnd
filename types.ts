
export type ViewState = 'AUTH' | 'DASHBOARD' | 'EVALUATIONS' | 'NEW_EVALUATION' | 'USE_CASE_DISCOVERY' | 'VIEW_EVALUATION';

export type AuthMode = 'SIGN_IN' | 'SIGN_UP';

export type UseCaseDiscoveryMode = 'DOMAIN' | 'COMPANY';

export interface Evaluation {
  id: string;
  name: string;
  createdOn: string;
  automationScore: number | null;
  feasibilityScore: number | null;
  fitmentType: string;
  llmType: string;
  status: 'Completed' | 'Draft';
}

export interface UseCase {
  id: string;
  title: string;
  domain: string;
  rating: number;
  details: string;
}
