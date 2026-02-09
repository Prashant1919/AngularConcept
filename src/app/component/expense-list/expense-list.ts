import { Component, Signal } from '@angular/core';
import { Expense, ExpenseService } from '../../services/expense';
import { computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
@Component({
  selector: 'app-expense-list',
  imports: [CommonModule,FormsModule],
  templateUrl: './expense-list.html',
  styleUrl: './expense-list.css',
})
export class ExpenseList {
  expenses!: Signal<Expense[]>;
  total!: Signal<number>;


  constructor(public expenseService: ExpenseService, private router:Router) {
    this.expenses = this.expenseService.getExpenses();
    this.total = computed(() =>
      this.expenses().reduce((sum, e) => sum + e.amount, 0)
    );
  }
  delete(id: number) {
    this.expenseService.deleteExpense(id);
  }
  TaskAdd(){
    this.router.navigate(['/expenseform']);
    
  }
}
