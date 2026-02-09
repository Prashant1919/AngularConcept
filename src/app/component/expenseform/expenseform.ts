import { Component } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { ExpenseService } from '../../services/expense';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-expenseform',
  imports: [ReactiveFormsModule,CommonModule,FormsModule],
  templateUrl: './expenseform.html',
  styleUrl: './expenseform.css',
})
export class Expenseform {
  form!:FormGroup
constructor(
private fb: FormBuilder,
private service: ExpenseService,
private route:Router
) {
  this.form = this.fb.group({
title: ['', Validators.required],
amount: ['', Validators.required],
date: ['', Validators.required]
});
}

submit() {
const exp = {
id: Date.now(),
...this.form.value
} as any;
this.service.addExpense(exp);
this.form.reset();
this.route.navigate(['/expense']);

}
}
