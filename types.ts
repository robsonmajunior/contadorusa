
export type Page = 'login' | 'dashboard' | 'profile' | 'repository' | 'folderView' | 'upload' | 'success' | 'instructions';

export type UserType = 'individual' | 'corporate';

export interface User {
    type: UserType;
    name: string;
    avatarUrl: string;
    email?: string;
}

export interface CorporateUser extends User {
    type: 'corporate';
    companyName: string;
    cnpj: string;
    status: 'Active' | 'Inactive';
    pendingDocs: number;
    nextTaxDue: string;
    clientSince: number;
}

export interface IndividualUser extends User {
    type: 'individual';
    id: string;
    cpf: string;
    dob: string;
    phone: string;
    address: string;
}

export interface QuickAction {
    icon: string;
    title: string;
    subtitle: string;
    color: string;
    hoverColor: string;
}

export interface Folder {
    name: string;
    details: string;
    iconColor: string;
}

export interface RecentActivity {
    icon: string;
    iconColor: string;
    name: string;
    status: string;
    time: string;
}

export interface FileItem {
    icon: string;
    name: string;
    details: string;
}
