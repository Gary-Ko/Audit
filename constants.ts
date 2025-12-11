

import { AuditStatus, BindingRequest, Platform, TradingAccount, AccountAuditRequest, AuditProgress, ProgressStatus, LeverageAuditRequest, AgentAuditRequest, QuestionnaireAuditRequest, AuditMethod, PaymentAuditRequest } from './types';

export const MOCK_REQUESTS: BindingRequest[] = [
  {
    id: 'REQ-2024001',
    user: {
      id: 'U002',
      name: 'John Smith',
      email: 'john.smith@example.com',
      phone: '+1 555****1234',
      country: '美国',
      region: '美洲',
      role: '普通客户',
      registrationDate: '2024/11/01',
      totalAccounts: 2,
      riskLevel: 'Low',
      lastIp: '192.168.1.100'
    },
    platform: Platform.MT4,
    accountNumber: '888001',
    serverName: 'Standard_USD',
    brokerName: 'Standard', // Removed _USD
    leverage: '1:100',
    currency: 'USD',
    submitTime: '2024/11/21 22:20:00',
    status: AuditStatus.PENDING,
    auditMethod: AuditMethod.MANUAL,
    assignedTo: 'Alex.W'
  },
  {
    id: 'REQ-2024002',
    user: {
      id: 'U001',
      name: '张三',
      email: 'zhangsan@example.com',
      phone: '+86 138****8888',
      country: '中国',
      region: '亚洲',
      role: 'IB代理',
      registrationDate: '2024/10/15',
      totalAccounts: 5,
      riskLevel: 'Medium',
      lastIp: '202.106.0.1'
    },
    platform: Platform.MT5,
    accountNumber: '666888',
    serverName: 'ECN_Live',
    brokerName: 'Standard',
    leverage: '1:500',
    currency: 'USD',
    submitTime: '2024/11/22 09:15:00',
    status: AuditStatus.PENDING,
    auditMethod: AuditMethod.MANUAL, // Changed from AUTO to MANUAL because status is PENDING
    assignedTo: 'Sarah.L'
  },
  {
    id: 'REQ-2024003',
    user: {
      id: 'U003',
      name: '李四',
      email: 'lisi@example.com',
      phone: '+86 139****9999',
      country: '中国',
      region: '亚洲',
      role: '普通客户',
      registrationDate: '2024/11/20',
      totalAccounts: 1,
      riskLevel: 'High',
      lastIp: '183.14.22.1'
    },
    platform: Platform.MT4,
    accountNumber: '999001',
    serverName: 'Standard_EUR',
    brokerName: 'Standard',
    leverage: '1:200',
    currency: 'EUR',
    submitTime: '2024/11/22 19:00:00',
    status: AuditStatus.PENDING,
    auditMethod: AuditMethod.MANUAL,
    assignedTo: 'Alex.W'
  }
];

export const MOCK_USER_TRADING_ACCOUNTS: Record<string, TradingAccount[]> = {
  'U002': [
    {
      id: 'TA-001',
      accountNumber: '888001',
      platform: Platform.MT4,
      serverName: 'Standard_USD',
      brokerName: 'Standard',
      accountType: 'Standard',
      leverage: '1:100',
      currency: 'USD',
      balance: 10500.50,
      equity: 10500.50,
      status: 'Active',
      createTime: '2024-11-01 10:00:00'
    },
    {
      id: 'TA-002',
      accountNumber: '888005',
      platform: Platform.MT5,
      serverName: 'ECN_USD',
      brokerName: 'Standard',
      accountType: 'ECN',
      leverage: '1:500',
      currency: 'USD',
      balance: 0.00,
      equity: 0.00,
      status: 'Disabled',
      createTime: '2024-11-10 14:30:00'
    }
  ],
  'U001': [
      {
      id: 'TA-003',
      accountNumber: '666888',
      platform: Platform.MT5,
      serverName: 'ECN_Live',
      brokerName: 'Standard',
      accountType: 'ECN',
      leverage: '1:500',
      currency: 'USD',
      balance: 50000.00,
      equity: 48500.20,
      status: 'Active',
      createTime: '2024-10-15 09:00:00'
    }
  ],
  'U1005': [
     {
      id: 'TA-004',
      accountNumber: '88800105',
      platform: Platform.MT4,
      serverName: 'Standard_Live',
      brokerName: 'Standard',
      accountType: 'Standard',
      leverage: '1:100',
      currency: 'USD',
      balance: 12500.00,
      equity: 11200.00,
      status: 'Active',
      createTime: '2024-01-01 10:00:00'
    }
  ],
   'U1008': [
     {
      id: 'TA-005',
      accountNumber: '88800233',
      platform: Platform.MT5,
      serverName: 'ECN_Live',
      brokerName: 'Standard',
      accountType: 'Standard',
      leverage: '1:30',
      currency: 'USD',
      balance: 500.00,
      equity: 480.00,
      status: 'Active',
      createTime: '2024-01-01 10:00:00'
    }
  ],
  'U2001': [
      {
      id: 'TA-006',
      accountNumber: '90001',
      platform: Platform.MT4,
      serverName: 'Standard_Live',
      brokerName: 'Standard',
      accountType: 'Standard',
      leverage: '1:100',
      currency: 'USD',
      balance: 5000.00,
      equity: 5000.00,
      status: 'Active',
      createTime: '2024-05-01 10:00:00'
    }
  ],
  'U2002': [
       {
      id: 'TA-007',
      accountNumber: '90002',
      platform: Platform.MT5,
      serverName: 'Standard_Live',
      brokerName: 'Standard',
      accountType: 'Standard',
      leverage: '1:100',
      currency: 'USD',
      balance: 2000.00,
      equity: 2000.00,
      status: 'Active',
      createTime: '2024-06-01 10:00:00'
    }
  ],
  'U3001': [],
  'U3002': [],
  'U4001': [],
  'U4002': [],
};

// Enhanced Mock Data to show specific node status combinations
export const MOCK_ACCOUNT_AUDITS: AccountAuditRequest[] = [
    // Scenario 1: Personal, Risk, Trading all PENDING; KYC NOT_STARTED
    {
        id: 'AUD-001',
        user: {
            id: 'U1001',
            name: 'Alice Pending',
            email: 'alice.p@example.com',
            phone: '+1 202 555 0101',
            country: '美国',
            region: '美洲',
            role: '个人客户',
            registrationDate: '2024/11/27',
            totalAccounts: 0,
            riskLevel: 'Low',
            lastIp: '45.1.2.3'
        },
        salesName: 'David Wilson',
        salesCode: 'S005',
        status: AuditStatus.PENDING,
        auditMethod: AuditMethod.MANUAL,
        progressDetails: {
            personalInfo: ProgressStatus.PENDING,
            riskAssessment: ProgressStatus.PENDING,
            tradingPreference: ProgressStatus.PENDING,
            kyc: ProgressStatus.NOT_STARTED
        },
        assignedTo: 'Alex.W',
        submitTime: '2024/11/27 09:30:00'
    },
    
    // Scenario 2: Personal, Risk, Trading APPROVED; KYC PENDING
    {
        id: 'AUD-002',
        user: {
            id: 'U1002',
            name: 'Bob Almost-Done',
            email: 'bob.a@example.com',
            phone: '+44 7911 123456',
            country: '英国',
            region: '欧洲',
            role: '个人客户',
            registrationDate: '2024/11/26',
            totalAccounts: 0,
            riskLevel: 'Low',
            lastIp: '82.5.5.5'
        },
        salesName: 'Sarah Lee',
        salesCode: 'S008',
        status: AuditStatus.PENDING, // Still pending because KYC is pending
        auditMethod: AuditMethod.MANUAL, // Changed from AUTO to MANUAL
        progressDetails: {
            personalInfo: ProgressStatus.APPROVED,
            riskAssessment: ProgressStatus.APPROVED,
            tradingPreference: ProgressStatus.APPROVED,
            kyc: ProgressStatus.PENDING
        },
        assignedTo: 'Sarah.L',
        submitTime: '2024/11/26 14:15:00'
    },

    // Scenario 3: Personal APPROVED; Risk REJECTED; Trading REJECTED; KYC NOT_STARTED
    {
        id: 'AUD-003',
        user: {
            id: 'U1003',
            name: 'Charlie Rejected',
            email: 'charlie.r@example.com',
            phone: '+86 138 0000 8888',
            country: '中国',
            region: '亚洲',
            role: '机构客户',
            registrationDate: '2024/11/25',
            totalAccounts: 0,
            riskLevel: 'Medium',
            lastIp: '114.114.114.114'
        },
        salesName: 'Li Ming',
        salesCode: 'S010',
        status: AuditStatus.REJECTED, // Main status is rejected
        auditMethod: AuditMethod.MANUAL, // Changed from AUTO to MANUAL
        progressDetails: {
            personalInfo: ProgressStatus.APPROVED,
            riskAssessment: ProgressStatus.REJECTED,
            tradingPreference: ProgressStatus.REJECTED,
            kyc: ProgressStatus.NOT_STARTED
        },
        assignedTo: 'Alex.W',
        submitTime: '2024/11/25 10:00:00',
        auditor: 'Admin'
    },

    // Scenario 4: All APPROVED
    {
        id: 'AUD-004',
        user: {
            id: 'U1004',
            name: 'Diana Success',
            email: 'diana.s@example.com',
            phone: '+61 412 345 678',
            country: '澳大利亚',
            region: '澳洲',
            role: '个人客户',
            registrationDate: '2024/11/24',
            totalAccounts: 1,
            riskLevel: 'High',
            lastIp: '1.2.3.4'
        },
        salesName: 'James Bond',
        salesCode: 'S007',
        status: AuditStatus.APPROVED, // All clear
        auditMethod: AuditMethod.MANUAL,
        progressDetails: {
            personalInfo: ProgressStatus.APPROVED,
            riskAssessment: ProgressStatus.APPROVED,
            tradingPreference: ProgressStatus.APPROVED,
            kyc: ProgressStatus.APPROVED
        },
        assignedTo: 'Alex.W',
        submitTime: '2024/11/24 16:45:00',
        auditor: 'Admin'
    },
    
    // Scenario 5: KYC Rejected
    {
        id: 'AUD-005',
        user: {
            id: 'U1005',
            name: 'Evan KYC-Fail',
            email: 'evan.k@example.com',
            phone: '+33 1 23 45 67 89',
            country: '法国',
            region: '欧洲',
            role: '个人客户',
            registrationDate: '2024/11/28',
            totalAccounts: 0,
            riskLevel: 'High',
            lastIp: '92.1.2.3'
        },
        salesName: 'Marie Curie',
        salesCode: 'S020',
        status: AuditStatus.REJECTED,
        auditMethod: AuditMethod.MANUAL, // Changed from AUTO to MANUAL
        progressDetails: {
            personalInfo: ProgressStatus.APPROVED,
            riskAssessment: ProgressStatus.APPROVED,
            tradingPreference: ProgressStatus.APPROVED,
            kyc: ProgressStatus.REJECTED
        },
        assignedTo: 'Alex.W',
        submitTime: '2024/11/28 11:00:00',
        auditor: 'Alex.W'
    },
    // Scenario 6: Returned
    {
        id: 'AUD-006',
        user: {
            id: 'U1006',
            name: 'Frank Return',
            email: 'frank.r@example.com',
            phone: '+49 123 456 789',
            country: '德国',
            region: '欧洲',
            role: '个人客户',
            registrationDate: '2024/11/29',
            totalAccounts: 0,
            riskLevel: 'Low',
            lastIp: '5.6.7.8'
        },
        salesName: 'Hans Gruber',
        salesCode: 'S030',
        status: AuditStatus.RETURNED,
        auditMethod: AuditMethod.MANUAL,
        progressDetails: {
            personalInfo: ProgressStatus.APPROVED,
            riskAssessment: ProgressStatus.APPROVED,
            tradingPreference: ProgressStatus.APPROVED,
            kyc: ProgressStatus.PENDING
        },
        assignedTo: 'Alex.W',
        submitTime: '2024/11/29 10:00:00',
        auditor: 'Alex.W'
    }
];

export const MOCK_LEVERAGE_AUDITS: LeverageAuditRequest[] = [
    {
        id: '1',
        requestId: 'REQ-20241122-001',
        accountNumber: '88800105',
        user: {
            id: 'U1005',
            name: 'Alice Wong',
            email: 'alice.w@example.com',
            phone: '+86 13800138000',
            country: 'China',
            region: 'Asia',
            role: '用户',
            registrationDate: '2024-01-01',
            totalAccounts: 1,
            riskLevel: 'Low',
            lastIp: '192.168.1.1'
        },
        oldLeverage: '1:100',
        newLeverage: '1:500',
        applyTime: '2024/11/22 14:30:00',
        status: AuditStatus.PENDING,
        auditMethod: AuditMethod.MANUAL
    },
    {
        id: '2',
        requestId: 'REQ-20241122-002',
        accountNumber: '88800233',
        user: {
            id: 'U1008',
            name: 'Bob Miller',
            email: 'bob.m@example.com',
            phone: '+1 202 555 0199',
            country: 'USA',
            region: 'America',
            role: '用户',
            registrationDate: '2024-01-01',
            totalAccounts: 1,
            riskLevel: 'Low',
            lastIp: '45.45.45.45'
        },
        oldLeverage: '1:30',
        newLeverage: '1:100',
        applyTime: '2024/11/22 15:15:00',
        status: AuditStatus.PENDING,
        auditMethod: AuditMethod.MANUAL // Changed from AUTO to MANUAL
    }
];

export const MOCK_LEVERAGE_HISTORY = [
    { id: 1, time: '2024-11-20 10:00:00', type: '系统审核', auditor: 'System', result: 'Passed', remark: 'Account eligibility check passed' },
    { id: 2, time: '2024-11-22 14:35:00', type: '人工审核', auditor: 'Alex.W', result: 'Pending', remark: 'Reviewing account equity' }
];

// Specific mock details for the Risk Assessment UI
export const MOCK_RISK_ASSESSMENT_DETAILS = {
    warning: '用户已达到最大重做次数 (3/3)。该用户多次尝试试问卷均未通过，现已锁定。请审核其作答情况，并决定是否给予额外的重做机会。',
    submitTime: '2024/11/22 18:30',
    score: 55,
    result: '未通过',
    answerHistory: [
         { id: 1, submitTime: '2024/11/20 14:00', score: 45, result: '未通过' },
         { id: 2, submitTime: '2024/11/21 16:30', score: 48, result: '未通过' }
    ],
    modules: [
        {
            id: 1,
            title: '模块 1: 财务状况',
            count: 2,
            expanded: false
        },
        {
            id: 2,
            title: '模块 2: 投资经验',
            count: 3,
            expanded: true,
            questions: [
                { id: 1, text: '您的投资经验是多少年?', type: '单选', answer: '无经验', isCorrect: false, score: 0 },
                { id: 2, text: '您是否了解衍生品交易风险?', type: '单选', answer: '不了解', isCorrect: false, score: 0 },
                { id: 3, text: '您过去一年交易频率如何?', type: '单选', answer: '从不交易', isCorrect: true, score: 10 }
            ]
        }
    ]
};

// Mock data for Questionnaire Audit Detail
export const MOCK_QUESTIONNAIRE_FULL_DETAILS = {
    title: '风险承受能力评估问卷',
    version: 'V2.0',
    totalScore: 45,
    passingScore: 60,
    result: '未通过',
    modules: [
        {
            id: 1,
            title: '第一部分：财务状况',
            questions: [
                { id: 101, text: '您的家庭年收入是多少？', answer: '50-100万', score: 5 },
                { id: 102, text: '您可用于投资的资产比例是多少？', answer: '10%-30%', score: 5 }
            ]
        },
        {
            id: 2,
            title: '第二部分：投资目标',
            questions: [
                { id: 201, text: '您的主要投资目标是什么？', answer: '资产增值', score: 8 },
                { id: 202, text: '您计划投资的期限是多久？', answer: '1-3年', score: 5 }
            ]
        },
        {
             id: 3,
             title: '第三部分：风险偏好',
             questions: [
                 { id: 301, text: '当投资出现20%亏损时，您会怎么做？', answer: '止损离场', score: 2 },
                 { id: 302, text: '您是否有衍生品交易经验？', answer: '无', score: 0 }
             ]
        }
    ],
    history: [
         { id: 1, time: '2024-11-20 10:00:00', type: '系统审核', auditor: 'System', result: 'High Risk', remark: 'Score below threshold' },
         { id: 2, time: '2024-11-20 14:00:00', type: '人工审核', auditor: 'Alex.W', result: 'Rejected', remark: 'Risk tolerance too low for ECN account' }
    ],
    submissionHistory: [
        { id: 1, submitTime: '2024/11/15 09:00', score: 40, result: '未通过' },
        { id: 2, submitTime: '2024/11/18 10:30', score: 42, result: '未通过' }
    ]
};

// Specific mock details for Trading Preference UI
export const MOCK_TRADING_PREFERENCE_DETAILS = {
    openingInfo: {
        platform: 'MT4',
        server: 'Live-Server-01',
        accountAttribute: '真实账户',
        accountType: '标准账户',
        leverage: '1:100',
        currency: 'USD',
        applyTime: '2024/11/25 10:00:00'
    },
    existingAccounts: [
        { id: '1', account: '88001122', platform: 'MT4', type: '标准账户', currency: 'USD', balance: '1,020.50', status: '正常', leverage: '1:100', server: 'Live-Server-01', accountAttribute: '真实账户' },
        { id: '2', account: '66003344', platform: 'MT5', type: 'ECN账户', currency: 'USD', balance: '0.00', status: '不可用', leverage: '1:500', server: 'Live-Server-02', accountAttribute: '真实账户' }
    ],
    history: [
        { id: 1, time: '2023/05/10 14:00', account: '88001122', action: '开户申请', status: '成功' },
        { id: 2, time: '2023/12/01 09:30', account: '66003344', action: '追加账户', status: '成功' }
    ]
};

// Mock data for Opening Audit Detail (Aggregated)
export const MOCK_OPENING_DETAILS = {
  personalInfo: {
    name: 'Alice Pending',
    country: '美国',
    dob: '1990-05-15',
    email: 'alice.p@example.com'
  },
  riskAssessment: MOCK_RISK_ASSESSMENT_DETAILS, // Reuse risk details
  tradingPreference: MOCK_TRADING_PREFERENCE_DETAILS // Reuse trading details
};

// Specific mock details for KYC UI (Refactored to support Auto and Supplementary)
export const MOCK_KYC_DETAILS = {
    autoAudit: {
        documents: [
            { id: 1, type: '身份证明 (正面)', url: 'https://via.placeholder.com/600x400?text=ID+Front+(Auto)', name: 'id_front.jpg', ocrStatus: '一致', faceMatch: '99.8%' },
            { id: 2, type: '身份证明 (背面)', url: 'https://via.placeholder.com/600x400?text=ID+Back+(Auto)', name: 'id_back.jpg', ocrStatus: '一致' },
            { id: 3, type: '人脸识别', url: 'https://via.placeholder.com/600x400?text=Face+Scan', name: 'face_scan.jpg', ocrStatus: '通过' }
        ]
    },
    supplementary: {
        documents: [
            { id: 4, type: '地址证明', url: 'https://via.placeholder.com/600x400?text=Utility+Bill+(Supp)', name: 'utility_bill.pdf' },
            { id: 5, type: '银行流水', url: 'https://via.placeholder.com/600x400?text=Bank+Statement+(Supp)', name: 'statement.pdf' }
        ]
    },
    history: [
        {
            id: 1,
            time: '2023/10/01 09:00',
            result: '未通过',
            remark: 'Document blurred',
            documents: [
                 { type: '身份证明 (正面)', name: 'blur_id.jpg', url: 'https://via.placeholder.com/600x400?text=Blurred+ID+(History)' }
            ]
        }
    ]
};

// Updated Mock history data matching the screenshot requirements
export const MOCK_NODE_HISTORY = [
    { id: 1, node: 'personalInfo', time: '2024-11-25 10:05:00', auditType: '系统审核', auditor: 'System', result: 'Passed', remark: 'Identity verified against database' },
    { id: 2, node: 'riskAssessment', time: '2024-11-25 10:06:00', auditType: '系统审核', auditor: 'System', result: 'High Risk', remark: 'Score > 80' },
    { id: 3, node: 'riskAssessment', time: '2024-11-25 11:30:00', auditType: '人工审核', auditor: 'Alex.W', result: 'Rejected', remark: 'Inconsistent answers' },
    { id: 4, node: 'kyc', time: '2024-11-27 11:30:00', auditType: '人工审核', auditor: 'Alex.W', result: 'Passed', remark: 'KYC verified' }
];

export const MOCK_AGENT_AUDITS: AgentAuditRequest[] = [
    {
        id: '1',
        user: {
            id: 'U2001',
            name: 'Kevin Agent',
            email: 'kevin.a@example.com',
            phone: '+1 555 000 1111',
            country: 'USA',
            region: 'North America',
            role: '用户',
            registrationDate: '2024-05-01',
            totalAccounts: 1,
            riskLevel: 'Low',
            lastIp: '1.2.3.4'
        },
        tradingAccount: '90001',
        applyLevel: '一级代理',
        parentAgent: undefined,
        status: AuditStatus.PENDING,
        auditMethod: AuditMethod.MANUAL,
        applyTime: '2024-11-29 10:00:00'
    },
    {
        id: '2',
        user: {
            id: 'U2002',
            name: 'Laura Sub',
            email: 'laura.s@example.com',
            phone: '+86 139 1111 2222',
            country: 'China',
            region: 'Asia',
            role: '用户',
            registrationDate: '2024-06-01',
            totalAccounts: 1,
            riskLevel: 'Low',
            lastIp: '5.6.7.8'
        },
        tradingAccount: '90002',
        applyLevel: '二级代理',
        parentAgent: {
            name: 'Kevin Agent',
            id: 'U2001'
        },
        status: AuditStatus.APPROVED,
        auditMethod: AuditMethod.AUTO,
        applyTime: '2024-11-28 15:30:00'
    }
];

export const MOCK_QUESTIONNAIRE_AUDITS: QuestionnaireAuditRequest[] = [
    {
        id: 'QA-001',
        user: {
            id: 'U3001',
            name: 'Quincy Quest',
            email: 'quincy.q@example.com',
            phone: '+1 555 999 0000',
            country: 'Canada',
            region: 'North America',
            role: '用户',
            registrationDate: '2024-11-01',
            totalAccounts: 0,
            riskLevel: 'High',
            lastIp: '10.0.0.1'
        },
        salesName: 'David Wilson',
        salesCode: 'S005',
        status: AuditStatus.PENDING,
        auditMethod: AuditMethod.MANUAL, // Changed from AUTO to MANUAL
        assignedTo: 'Alex.W',
        submitTime: '2024/11/30 10:00:00'
    },
    {
        id: 'QA-002',
        user: {
            id: 'U3002',
            name: 'Rachel Risk',
            email: 'rachel.r@example.com',
            phone: '+44 777 888 999',
            country: 'UK',
            region: 'Europe',
            role: '用户',
            registrationDate: '2024-11-05',
            totalAccounts: 1,
            riskLevel: 'Medium',
            lastIp: '10.0.0.2'
        },
        salesName: 'Sarah Lee',
        salesCode: 'S008',
        status: AuditStatus.REJECTED,
        auditMethod: AuditMethod.MANUAL,
        assignedTo: 'Sarah.L',
        submitTime: '2024/11/29 15:30:00',
        auditor: 'Admin'
    }
];

export const MOCK_PAYMENT_AUDITS: PaymentAuditRequest[] = [
    {
        id: 'PA-001',
        user: {
            id: 'U4001',
            name: 'Michael Pay',
            email: 'michael.p@example.com',
            phone: '+1 666 777 8888',
            country: 'USA',
            region: 'North America',
            role: '用户',
            registrationDate: '2024-09-01',
            totalAccounts: 2,
            riskLevel: 'Low',
            lastIp: '11.22.33.44'
        },
        type: 'Bank Card',
        paymentInfo: {
            bankName: 'Chase Bank',
            accountName: 'Michael Pay',
            accountNumber: '****1234',
            branch: 'New York Branch',
            swiftCode: 'CHASUS33'
        },
        proofImageUrl: 'https://via.placeholder.com/600x400?text=Bank+Statement',
        status: AuditStatus.PENDING,
        auditMethod: AuditMethod.MANUAL,
        assignedTo: 'Alex.W',
        submitTime: '2024/12/01 14:00:00'
    },
    {
        id: 'PA-002',
        user: {
            id: 'U4002',
            name: 'Nina Crypto',
            email: 'nina.c@example.com',
            phone: '+86 139 0000 1111',
            country: 'China',
            region: 'Asia',
            role: '用户',
            registrationDate: '2024-10-01',
            totalAccounts: 1,
            riskLevel: 'Medium',
            lastIp: '55.66.77.88'
        },
        type: 'Crypto Wallet',
        paymentInfo: {
            network: 'TRC20',
            currency: 'USDT',
            walletAddress: 'T9yxxxxxxxxxxxxxxxxxxxxxx'
        },
        proofImageUrl: 'https://via.placeholder.com/600x400?text=Wallet+Screenshot',
        status: AuditStatus.APPROVED,
        auditMethod: AuditMethod.AUTO,
        submitTime: '2024/11/30 09:30:00',
        auditor: 'System'
    }
];