import { Component } from '@angular/core';
import { FormGroup, FormControl, ReactiveFormsModule } from '@angular/forms';
// import { Authanticateservice } from '../../core/services/authanticateservice';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
}
// loginForm: FormGroup = new FormGroup({
//   email: new FormControl(''),
//   password:new FormControl('')
// })
// constructor(private _authService:Authanticateservice){}
// login(){
//   console.log(this.loginForm.value);
// this._authService.login(this.loginForm.value).subscribe(
//   {
//     next: (data)=>{


//     },
//     error: (err)=> {
//       console.log(err);
      
//     },
//   }
// );
  
// }}
