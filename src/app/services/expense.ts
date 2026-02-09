import { Injectable, signal } from '@angular/core';
export interface Expense {
    id: number;
    title: string;
    amount: number;
    date: string;
}
@Injectable({ providedIn: 'root' })
export class ExpenseService {
    private expenses = signal<Expense[]>([]);
    getExpenses() {
        return this.expenses;
    }
    addExpense(exp: Expense) {
        this.expenses.update(list => [...list, exp]);
    }
    deleteExpense(id: number) {
        this.expenses.update(list => list.filter(e => e.id !== id));
    }
}