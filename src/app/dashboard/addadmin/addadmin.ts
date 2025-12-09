import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { UserService } from '../../core/services/user.service';

@Component({
  selector: 'appadd-admin',
  imports: [ReactiveFormsModule],
  templateUrl: './addadmin.html',
  styleUrl: './addadmin.css',
})
export class AddAdmin {
        constructor(private _userservice:UserService){}
    ngOnInit(): void {
      
    }
  myForm:FormGroup = new FormGroup({
    name: new FormControl(''),
    phone: new FormControl(''),
    address: new FormControl(''),
    email: new FormControl(''),
    password: new FormControl(''),
    role: new FormControl(''),
  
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
      let addAdmin = new FormData();
      addAdmin.append('name',this.myForm.get('name')?.value);
      addAdmin.append('email',this.myForm.get('email')?.value);
      addAdmin.append('password',this.myForm.get('password')?.value);
      addAdmin.append('address',this.myForm.get('address')?.value);
      addAdmin.append('phone',this.myForm.get('phone')?.value);
      addAdmin.append('role',this.myForm.get('role')?.value);
      // this._userservice.addAdmin(addAdmin).subscribe(data=>{
      
    
  // })

}
}