import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterModule } from "@angular/router";
import { MessageService } from 'primeng/api';
import { Toast } from "primeng/toast";
@Component({
  selector: 'app-tax-certificate',
  imports: [RouterModule, ReactiveFormsModule, CommonModule, Toast],
  templateUrl: './tax-certificate.component.html',
  styleUrl: './tax-certificate.component.scss',
   providers: [MessageService]
})
export class TaxCertificateComponent {
constructor(private router:Router , private messageService: MessageService){}

form:FormGroup= new FormGroup({
  tax: new FormControl('',[Validators.required]),
  number:new FormControl('', [Validators.required]),
});


goback(){
  this.router.navigate(['/onboarding/merchant/business-licence']);
}

handlesubmit(form:FormGroup){
  if (form.valid) {
    this.router.navigate(['/onboarding/merchant/bank-acount']);

  }
  else{
  this.messageService.add({ severity: 'warn', summary: 'warn', detail: 'Complete The Form !!', life: 2000 });
  this.form.markAllAsTouched();
  }
}
}
