
export enum AuditStatus {
  PENDING = 'pending',
  APPROVED = 'approved',
  REJECTED = 'rejected',
  RETURNED = 'returned',
}

export enum AuditMethod {
  AUTO = 'Auto',
  MANUAL = 'Manual',
}

export enum Platform {
  MT4 = 'MT4',
  MT5 = 'MT5',
}

export enum AuditProgress {
  QUESTIONNAIRE = 'questionnaire',
  OPENING = 'opening',
  KYC = 'kyc',
}

export enum ProgressStatus {
  PENDING = 'pending',
  APPROVED = 'approved',
  REJECTED = 'rejected',
  NOT_STARTED = 'not_started'
}

export interface AuditProgressDetails {
  personalInfo: ProgressStatus;
  riskAssessment: ProgressStatus;
  tradingPreference: ProgressStatus;
  kyc: ProgressStatus;
}

export interface User {
  id: string; // e.g., U002
  name: string;
  email: string;
  phone: string;
  country: string;
  region: string;
  avatar?: string;
  role: string;
  registrationDate: string;
  totalAccounts: number;
  riskLevel: 'Low' | 'Medium' | 'High';
  lastIp: string;
}

export interface BindingRequest {
  id: string; // Request ID
  user: User;
  platform: Platform;
  accountNumber: string;
  serverName: string;
  brokerName: string;
  leverage: string;
  currency: string;
  submitTime: string;
  status: AuditStatus;
  auditMethod?: AuditMethod;
  auditTime?: string;
  auditor?: string;
  assignedTo?: string; // New field for assigned personnel
  proofImageUrl?: string; // URL for screenshot of the account
  rejectReason?: string;
}

export interface TradingAccount {
  id: string;
  accountNumber: string;
  platform: Platform;
  serverName: string;
  brokerName: string;
  accountType: string; // New: e.g. Standard, ECN
  leverage: string;    // New: e.g. 1:100
  currency: string;
  balance: number;
  equity: number;
  status: 'Active' | 'Disabled';
  createTime: string;
}

export interface AccountAuditRequest {
  id: string;
  user: User;
  salesName: string;
  salesCode: string;
  status: AuditStatus;
  auditMethod?: AuditMethod;
  progressDetails: AuditProgressDetails;
  assignedTo?: string;
  auditor?: string;
  submitTime: string;
  auditTime?: string;
}

export interface QuestionnaireAuditRequest {
  id: string;
  user: User;
  salesName: string;
  salesCode: string;
  status: AuditStatus;
  auditMethod?: AuditMethod;
  assignedTo?: string;
  auditor?: string;
  submitTime: string;
  auditTime?: string;
}

export interface LeverageAuditRequest {
  id: string;
  requestId: string; // e.g., REQ-20241122-001
  user: User;
  accountNumber: string;
  oldLeverage: string;
  newLeverage: string;
  applyTime: string;
  status: AuditStatus;
  auditMethod?: AuditMethod;
}

export interface AgentAuditRequest {
  id: string;
  user: User;
  tradingAccount: string;
  applyLevel: string; // e.g. '一级代理', '二级代理'
  parentAgent?: {
      name: string;
      id: string;
  };
  status: AuditStatus;
  auditMethod?: AuditMethod;
  applyTime: string;
}

export interface PaymentAuditRequest {
  id: string;
  user: User;
  type: 'Bank Card' | 'Crypto Wallet';
  paymentInfo: {
    bankName?: string;
    accountName?: string;
    accountNumber?: string;
    branch?: string;
    swiftCode?: string;
    walletAddress?: string;
    network?: string; // e.g., TRC20, ERC20
    currency?: string; // e.g., USDT
  };
  proofImageUrl?: string;
  status: AuditStatus;
  auditMethod?: AuditMethod;
  submitTime: string;
  assignedTo?: string;
  auditor?: string;
}