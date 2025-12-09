import { Component } from '@angular/core';
import { FormGroup, FormControl, ReactiveFormsModule } from '@angular/forms';
import { UserService } from '../../core/services/user.service';

@Component({
  selector: 'app-registration',
  imports: [ReactiveFormsModule],
  templateUrl: './registration.html',
  styleUrl: './registration.css',
})
export class Registration {
          constructor(private _userservice:UserService){}
      ngOnInit(): void {
        
      }
    myForm:FormGroup = new FormGroup({
      name: new FormControl(''),
      phone: new FormControl(''),
      address: new FormControl(''),
      email: new FormControl(''),
      password: new FormControl(''),
    
    })
    
    onFileChange(event:any){
      
      if(event.target.files.length > 0)
      {
        const file = event.target.files[0];
        this.myForm.patchValue({
          img:file
        })
      }
    }
    
  
      onSubmit(){
        console.log(this.myForm.value);
        
        // let regestration = new FormData();
        // regestration.append('name',this.myForm.get('name')?.value);
        // regestration.append('email',this.myForm.get('email')?.value);
        // regestration.append('password',this.myForm.get('password')?.value);
        // regestration.append('address',this.myForm.get('address')?.value);
        // regestration.append('phone',this.myForm.get('phone')?.value);
        this._userservice.addUser(this.myForm.value).subscribe(data=>{
          console.log(data);
          

    })
  }

}
