/// <reference types="vite/client" />

// Variables d'environnement
interface ImportMetaEnv {
  readonly VITE_API_BASE_URL: string;
  readonly VITE_WS_URL: string;
  readonly VITE_APP_NAME: string;
  readonly VITE_APP_VERSION: string;
  readonly VITE_GOOGLE_CLIENT_ID?: string;
  readonly VITE_FACEBOOK_APP_ID?: string;
  readonly VITE_ENABLE_2FA: string;
  readonly VITE_ENABLE_CHATBOT: string;
  readonly VITE_ENABLE_ANALYTICS: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}

// Types pour les utilisateurs
export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  phone?: string;
  avatar?: string;
  role: 'user' | 'admin' | 'premium';
  createdAt: string;
  twoFactorEnabled: boolean;
}

// Types pour l'authentification
export interface AuthTokens {
  token: string;
  refreshToken: string;
  expiresIn: number;
}

export interface LoginCredentials {
  email: string;
  password: string;
  rememberMe?: boolean;
}

export interface RegisterData {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  phone?: string;
}

// Types pour les comptes bancaires
export interface BankAccount {
  id: string;
  name: string;
  type: 'checking' | 'savings' | 'investment';
  balance: number;
  currency: string;
  iban?: string;
  createdAt: string;
  color?: string;
}

// Types pour les transactions
export interface Transaction {
  id: string;
  accountId: string;
  type: 'credit' | 'debit';
  amount: number;
  currency: string;
  category: string;
  description: string;
  date: string;
  status: 'pending' | 'completed' | 'failed';
  merchant?: string;
}

// Types pour le chatbot
export interface ChatMessage {
  id: string;
  type: 'user' | 'ai';
  content: string;
  timestamp: string;
  suggestions?: ChatSuggestion[];
}

export interface ChatSuggestion {
  text: string;
  savings?: string;
  action?: string;
}

export interface Conversation {
  id: string;
  title: string;
  preview: string;
  updatedAt: string;
  messages: ChatMessage[];
}

// Types pour l'analyse de crédit
export interface CreditRequest {
  amount: number;
  duration: number;
  type: 'personal' | 'auto' | 'home';
  purpose?: string;
}

export interface CreditScore {
  score: number;
  maxScore: number;
  level: 'excellent' | 'good' | 'fair' | 'poor';
  factors: CreditFactor[];
}

export interface CreditFactor {
  name: string;
  value: string;
  impact: 'positive' | 'negative' | 'neutral';
}

export interface CreditRecommendation {
  title: string;
  description: string;
  type: 'amount' | 'optimization' | 'alternative';
}

// Types pour les notifications
export interface Notification {
  id: string;
  type: 'info' | 'success' | 'warning' | 'error';
  title: string;
  message: string;
  read: boolean;
  createdAt: string;
  action?: {
    label: string;
    url: string;
  };
}

// Types pour les alertes IA
export interface AIAlert {
  id: string;
  type: 'warning' | 'success' | 'info';
  message: string;
  time: string;
  severity: 'low' | 'medium' | 'high';
}

// Types API Response
export interface ApiResponse<T> {
  data: T;
  message?: string;
  success: boolean;
}

export interface ApiError {
  message: string;
  code: string;
  details?: Record<string, unknown>;
}

// Types pour Redux
export interface RootState {
  auth: AuthState;
  accounts: AccountsState;
  transactions: TransactionsState;
  chatbot: ChatbotState;
  credit: CreditState;
  notifications: NotificationsState;
}

export interface AuthState {
  user: User | null;
  token: string | null;
  refreshToken: string | null;
  isAuthenticated: boolean;
  loading: boolean;
  error: string | null;
  twoFactorRequired: boolean;
}

export interface AccountsState {
  accounts: BankAccount[];
  selectedAccount: BankAccount | null;
  loading: boolean;
  error: string | null;
}

export interface TransactionsState {
  transactions: Transaction[];
  loading: boolean;
  error: string | null;
  filters: {
    startDate?: string;
    endDate?: string;
    category?: string;
    type?: 'credit' | 'debit';
  };
}

export interface ChatbotState {
  conversations: Conversation[];
  activeConversation: string | null;
  loading: boolean;
  error: string | null;
  isTyping: boolean;
}

export interface CreditState {
  score: CreditScore | null;
  recommendations: CreditRecommendation[];
  loading: boolean;
  error: string | null;
  lastAnalysis: string | null;
}

export interface NotificationsState {
  notifications: Notification[];
  unreadCount: number;
  loading: boolean;
  error: string | null;
}

// Types pour les composants
export interface ButtonProps {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'danger' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  loading?: boolean;
  disabled?: boolean;
  onClick?: () => void;
  type?: 'button' | 'submit' | 'reset';
  className?: string;
}

export interface InputProps {
  name: string;
  label?: string;
  type?: 'text' | 'email' | 'password' | 'number' | 'tel';
  placeholder?: string;
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  error?: string;
  disabled?: boolean;
  required?: boolean;
  className?: string;
}

export interface CardProps {
  children: React.ReactNode;
  title?: string;
  subtitle?: string;
  className?: string;
  onClick?: () => void;
}

// Types pour les graphiques
export interface ChartData {
  name: string;
  value: number;
  color?: string;
}

export interface ExpenseData {
  category: string;
  amount: number;
  percentage: number;
  color: string;
}

// Utility Types
export type Nullable<T> = T | null;
export type Optional<T> = T | undefined;
export type AsyncState<T> = {
  data: T | null;
  loading: boolean;
  error: string | null;
};