import { Component } from '@angular/core';
import { AbstractControl, FormControl, FormGroup, ValidatorFn, Validators } from '@angular/forms';

import { AuthService } from '../../core/services/auth-service';
import { IRegister } from '../../core/interfaces/iregister';
import {  NgxSpinnerService } from "ngx-spinner";
import { Router } from '@angular/router';
import { SharedModule } from '../../shared/module/shared/shared-module';

@Component({
  selector: 'app-register',
  imports: [
    SharedModule
  ],
  templateUrl: './register.html',
  styleUrl: './register.scss'
})
export class Register {
  name!:FormControl
  email!:FormControl
  password!:FormControl
  confirmPassword!:FormControl
  registerForm!:FormGroup


  constructor(private _AuthService:AuthService,
    private _ngxSpinner:NgxSpinnerService,
    private router:Router
  ) {
    this.initFormControls();
    this.initFormGroup();
  }


  initFormControls() {
    this.name = new FormControl('',
      [Validators.required,
      Validators.minLength(3),
      Validators.maxLength(20)]);
    this.email = new FormControl('',[Validators.required]);
    this.password = new FormControl('',[Validators.required]);
    this.confirmPassword = new FormControl('',
      [
        this.passwordMatch(this.password)]);
  }

  initFormGroup() {
      this.registerForm = new FormGroup({
        name: this.name,
        email: this.email,
        password: this.password,
        confirmPassword: this.confirmPassword
      });
  }

  passwordMatch(pass:AbstractControl):ValidatorFn{
    return (rePass:AbstractControl):null | {[Key:string]:boolean} => {
      if(pass.value !== rePass.value || rePass.value ==="") {
        return {passNotMatch:true};
      }else{
        return null;
      }
    }
  }

  submit() {
    if(this.registerForm.valid) {
      this.registerApi(this.registerForm.value);
    }else {
      this.registerForm.markAllAsTouched();
      Object.keys(this.registerForm.controls).forEach(field => {
        this.registerForm.controls[field].markAllAsDirty();
      });
    }
  }

  registerApi(data :IRegister):void {
    this._ngxSpinner.show();
    this._AuthService
    .register(this.registerForm.value).subscribe({
      next:(res) =>{
        if(res) {
          this.router.navigate(['/login'])
        }
        this._ngxSpinner.hide();
      },
      error:(err) =>{
        this._ngxSpinner.hide();
        console.log(err.error);
        this.router.navigate(['/login'])
      }
    })
  }
}