export interface Member {
    id: number;
    name: string;
    email: string;
    phone: string;
    birthDate: string;
    gender: Gender;
    maritalStatus: MaritalStatus;
    address?: string;
    neighborhood?: string;
    city?: string;
    state?: string;
    status: MemberStatus;
    memberType: MemberType;
    baptismDate?: string;
    baptismPlace?: string;
    observations?: string;
    createdAt: string;
    updatedAt: string;
    age?: number;
}

export interface MemberRequest {
    name: string;
    email: string;
    phone: string;
    birthDate: string;
    gender: Gender;
    maritalStatus: MaritalStatus;
    address?: string;
    neighborhood?: string;
    city?: string;
    state?: string;
    status: MemberStatus;
    memberType: MemberType;
    baptismDate?: string;
    baptismPlace?: string;
    observations?: string;
}

export enum Gender {
    MALE = 'MALE',
    FEMALE = 'FEMALE'
}

export enum MaritalStatus {
    SINGLE = 'SINGLE',
    MARRIED = 'MARRIED',
    DIVORCED = 'DIVORCED',
    WIDOWED = 'WIDOWED'
}

export enum MemberStatus {
    ACTIVE = 'ACTIVE',
    INACTIVE = 'INACTIVE',
    TRANSFERRED = 'TRANSFERRED',
    DISMISSED = 'DISMISSED'
}

export enum MemberType {
    MEMBER = 'MEMBER',
    LEADER = 'LEADER',
    DEACON = 'DEACON',
    ELDER = 'ELDER',
    PASTOR = 'PASTOR'
}

// Opções para selects
export const GENDER_OPTIONS = [
    { value: Gender.MALE, label: 'Masculino' },
    { value: Gender.FEMALE, label: 'Feminino' }
];

export const MARITAL_STATUS_OPTIONS = [
    { value: MaritalStatus.SINGLE, label: 'Solteiro(a)' },
    { value: MaritalStatus.MARRIED, label: 'Casado(a)' },
    { value: MaritalStatus.DIVORCED, label: 'Divorciado(a)' },
    { value: MaritalStatus.WIDOWED, label: 'Viúvo(a)' }
];

export const MEMBER_STATUS_OPTIONS = [
    { value: MemberStatus.ACTIVE, label: 'Ativo' },
    { value: MemberStatus.INACTIVE, label: 'Inativo' },
    { value: MemberStatus.TRANSFERRED, label: 'Transferido' },
    { value: MemberStatus.DISMISSED, label: 'Desligado' }
];

export const MEMBER_TYPE_OPTIONS = [
    { value: MemberType.MEMBER, label: 'Membro' },
    { value: MemberType.LEADER, label: 'Líder' },
    { value: MemberType.DEACON, label: 'Diácono' },
    { value: MemberType.ELDER, label: 'Presbítero' },
    { value: MemberType.PASTOR, label: 'Pastor' }
];

export const BRAZILIAN_STATES = [
    'AC', 'AL', 'AP', 'AM', 'BA', 'CE', 'DF', 'ES', 'GO', 'MA',
    'MT', 'MS', 'MG', 'PA', 'PB', 'PR', 'PE', 'PI', 'RJ', 'RN',
    'RS', 'RO', 'RR', 'SC', 'SP', 'SE', 'TO'
];