import { Component } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';

import { AuthService } from '../../core/services/auth-service';

import { NgxSpinnerModule, NgxSpinnerService } from "ngx-spinner";
import { Router } from '@angular/router';
import { ILogin } from '../../core/interfaces/ilogin';
import { SharedModule } from '../../shared/module/shared/shared-module';

@Component({
  selector: 'app-login',
    imports: [
  SharedModule
  ],
  templateUrl: './login.html',
  styleUrl: './login.scss'
})
export class Login {
  email!:FormControl
  password!:FormControl
  loginForm!:FormGroup


    constructor(private _AuthService:AuthService,
    private _ngxSpinner:NgxSpinnerService,
    private router:Router
  ) {
    this.initFormControls();
    this.initFormGroup();
  }


    initFormControls() {
    this.email = new FormControl('',[Validators.required]);
    this.password = new FormControl('',[Validators.required]);
  
  }

    initFormGroup() {
      this.loginForm = new FormGroup({
        email: this.email,
        password: this.password,
      });
  }

    submit() {
      if (typeof window !== 'undefined') {
        localStorage.setItem('token', 'yes');
      }
      if(this.loginForm.valid) {
        this.loginApi(this.loginForm.value);
      }else {
        this.loginForm.markAllAsTouched();
        Object.keys(this.loginForm.controls).forEach(field => {
          this.loginForm.controls[field].markAllAsDirty();
        });
      }
  }

    loginApi(data :ILogin):void {
    this._ngxSpinner.show();
    this._AuthService
    .login(this.loginForm.value).subscribe({
      next:(res) =>{
        if(res) {
          this.router.navigate(['/user'])
        }
        this._ngxSpinner.hide();
      },
      error:(err) =>{
        this._ngxSpinner.hide();
        console.log(err.error);
        this.router.navigate(['/user'])
      }
    })
  }
}
