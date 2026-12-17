import type { State } from "../types/entites.types.js";

export const emptyState: State = {
    initialized: false,
    salaryDate: '',
    budgets: [],
    savings: [],
    securitySavingId: null,
    movements: [],
}