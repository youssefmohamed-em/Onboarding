import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterModule } from "@angular/router";
import { MessageService } from 'primeng/api';
import { ToastModule } from 'primeng/toast';
@Component({
  selector: 'app-business-licence',
  imports: [RouterModule, ToastModule, ReactiveFormsModule, CommonModule],
  templateUrl: './business-licence.component.html',
  styleUrl: './business-licence.component.scss',
  providers:[MessageService]
  
})
export class BusinessLicenceComponent {
  constructor(private router:Router , private messageService:MessageService){}
  form:FormGroup= new FormGroup({
    licence: new FormControl('', [Validators.required]),
  });


  handlesubmit(form:FormGroup){
    if (form.valid) {
      this.router.navigate(['//onboarding/merchant/tax-certificate']);
      this.form.reset()
      
    }
    else{
this.messageService.add({ severity: 'warn', summary: 'warn', detail: 'Complete This Form !', life: 3000 });
this.form.markAllAsTouched();
    }
  };
  goback(){
    this.router.navigate(['/onboarding/merchant/merchant-information']);
  }

}
