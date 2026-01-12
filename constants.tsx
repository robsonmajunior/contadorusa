
import React from 'react';
import { CorporateUser, IndividualUser, QuickAction, Folder, RecentActivity, FileItem } from './types';

export const corporateUser: CorporateUser = {
    type: 'corporate',
    name: 'Tech Solutions',
    avatarUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDB_ClBHwMpOd0BK8F1nrePUh2wT2KYa9822cPTltIMFRqGyM1ZXd25lcNPtUTHoSc0IagtBzsCvypuTBqRvQqex5p_1SSdTqAybVkecB8Cgin3rML_VCvmosPQCzfRAeigcJRWL58Scsgri4nJlGWqzQK40M2xB7bbboO7NOIy7yLGy0WsVsVyxTtbVirSXGZqtCgTGOoSX3p4ezVa0K5xBZlQK8JR39RRpmrj1092FJCyU13p4IUd8UCDuOHIezrzwb6zBlFj85c',
    companyName: 'Tech Solutions Ltd.',
    cnpj: '12.345.678/0001-90',
    status: 'Active',
    pendingDocs: 2,
    nextTaxDue: 'May 15',
    clientSince: 2021,
};

export const individualUser: IndividualUser = {
    type: 'individual',
    name: 'Ricardo Miller',
    id: '#8492',
    avatarUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAAFUjyPcz9YliDflkfBFULF4Df2wfrkiBCfegEZwVySHx4Jn3cgO7GyvXsjvxEQzhmKJAOa5jNJySjAScjVL4PyaP8dHykL2cI9huILln2oV_U-QulewOg1JBsJ3Cco1YjpWtkU7fXoMGllVWFzoYZ-THUZuheB78ehsSOCRtyV2_wBJY43YWxFZbyAy_bPLYmlSOfzuMqM806NnilyQHEy13OXub7fnnZ71Htrk_6rXX7SwtWtnwVdicxgkGxY4q9GIvwvZ-vGzY',
    cpf: '***.***.678-90',
    dob: '12/05/1985',
    phone: '(11) 98765-4321',
    address: 'Rua das Flores, 123 - São Paulo, SP',
    email: 'joao.silva@example.com'
};

export const quickActions: QuickAction[] = [
    { icon: 'receipt_long', title: 'Monthly Billing', subtitle: 'Upload invoices', color: 'primary', hoverColor: 'primary' },
    { icon: 'account_balance', title: 'Tax Documents', subtitle: 'DARF & GPS', color: 'orange-600 dark:text-orange-400', hoverColor: 'orange-500' },
    { icon: 'groups', title: 'Payroll Info', subtitle: 'Manage staff', color: 'purple-600 dark:text-purple-400', hoverColor: 'purple-600' },
];

export const companyFolders: Folder[] = [
    { name: 'Fiscal Year 2024', details: 'Updated 2 days ago • 14 files', iconColor: 'yellow' },
    { name: 'Fiscal Year 2023', details: 'Archived • 48 files', iconColor: 'blue' },
    { name: 'Contractual Documents', details: 'Permanent • 3 files', iconColor: 'gray' },
];

export const recentActivities: RecentActivity[] = [
    { icon: 'picture_as_pdf', iconColor: 'red', name: 'Invoice_May_01.pdf', status: 'Upload Successful', time: 'Today' },
    { icon: 'description', iconColor: 'blue', name: 'Tax_Report_Q1.docx', status: 'Processing...', time: 'Yesterday' },
];

export const repositoryFolders: Folder[] = [
    { name: 'Imposto de Renda 2026', details: 'Empty folder', iconColor: 'blue' },
    { name: 'Imposto de Renda 2025', details: 'Updated 2 days ago', iconColor: 'blue' },
    { name: 'Imposto de Renda 2024', details: '5 files', iconColor: 'blue' },
    { name: 'Imposto de Renda 2023', details: '4 files', iconColor: 'blue' },
    { name: 'Imposto de Renda 2022', details: '3 files', iconColor: 'blue' },
    { name: 'Imposto de Renda 2021', details: '3 files', iconColor: 'blue' },
    { name: 'Imposto de Renda 2020', details: 'Archived', iconColor: 'blue' },
];

export const folderFiles: FileItem[] = [
    { icon: 'description', name: 'W-2 Wage Statement', details: 'PDF • 2.4 MB • 2 days ago' },
    { icon: 'receipt_long', name: '1099-NEC Form', details: 'PDF • 1.1 MB • 2 days ago' },
    { icon: 'badge', name: "Driver's License (Front)", details: 'JPG • 4.5 MB • 5 days ago' },
    { icon: 'badge', name: "Driver's License (Back)", details: 'JPG • 4.2 MB • 5 days ago' },
    { icon: 'history_edu', name: 'Tax Return 2024', details: 'PDF • 8.2 MB • 1 week ago' },
];
