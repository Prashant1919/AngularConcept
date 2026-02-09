import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/Authservice';
@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  loginform!:FormGroup;
constructor(
  private authservice:AuthService,
  private fb:FormBuilder,
  private router:Router
)
{
  this.loginform=this.fb.group({
    email:['',[Validators.email,Validators.required]],
    password:['',[Validators.required,Validators.minLength(6)]]
  });
}
submit(){
  const{email,password}=this.loginform.value;
  if(this.authservice.login(email!,password!)){
    this.router.navigate(['/expense']);
  }
  else{
    alert('Inavlid Login');
  }
}

}
