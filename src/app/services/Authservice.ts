import {  Injectable } from "@angular/core";
import { signal } from "@angular/core";

@Injectable({
    providedIn:'root'
})
export class AuthService{
    private isLoggedIn=signal(false);
    // Login 
    login(email:string, password:string){
        if(email=="test@gmail.com" && password=="1234"){
            localStorage.setItem('token',email);
            this.isLoggedIn.set(true);
            return true;
        }
        return false;

    }
    logout(){
        localStorage.removeItem('token');
        this.isLoggedIn.set(false);
    }
    getToken(){
        return localStorage.getItem('token');
    }
    isLogin(){
        return  !! this.getToken();
    }

}