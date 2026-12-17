export interface Account {
    _id: string;
    name: string;
}

export interface Session {
    _id: string;
    userId: string;
    expiresAt: Date;
}

export type BudgetType = 'fixe' | 'variable' | 'epargne';

export type MovementType = 'depense' | 'bascule' | 'epargne' | 'retrait' | 'apport';

export interface BudgetInput {
    id: string;
    name: string;
    type: BudgetType;
    base: number;
}

export interface Budget extends BudgetInput {
    balance: number;
}

export interface Saving {
    id: string;
    name: string;
    balance: number;
}

export interface MovementInput {
    type: MovementType;
    amount: number;
    description: string;
    budgetId: string;
    targetId?: string;
    provenance?: string;
}

export interface Movement extends MovementInput {
    id: string;
    createdAt: string;
    budgetName: string;
    targetName?: string;
}

export interface State {
    initialized: boolean;
    salaryDate: string;
    budgets: Budget[];
    savings: Saving[];
    securitySavingId: string | null;
    movements: Movement[];
}

export interface AccountState {
    _id: string;
    version: number;
    state: State;
}
