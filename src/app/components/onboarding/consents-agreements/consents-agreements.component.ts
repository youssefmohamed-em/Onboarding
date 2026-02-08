import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterModule } from "@angular/router";
import { MessageService } from 'primeng/api';
import { ToastModule } from 'primeng/toast';
 @Component({
  selector: 'app-consents-agreements',
  imports: [RouterModule ,ReactiveFormsModule , ToastModule],
  templateUrl: './consents-agreements.component.html',
  styleUrl: './consents-agreements.component.scss',
  providers:[MessageService]
})
export class ConsentsAgreementsComponent {
constructor( private router:Router, private messageService:MessageService){}

  form:FormGroup= new FormGroup ({
    terms:new FormControl(false,[Validators.requiredTrue]),
    privacy: new FormControl(false,[Validators.requiredTrue]),
    AMl: new FormControl(false,[Validators.requiredTrue]),
    Biometric: new FormControl(false,[Validators.requiredTrue]),
    Marketing:new FormControl(false,[Validators.requiredTrue]),
  })


  goback(){
this.router.navigate(['/onboarding/business/pep-aml-decleration']);
  }
  Submit(form:FormGroup){
if (form.valid) {
    this.messageService.add({ severity: 'success', summary: 'success', detail: 'Submited Successfully ', life: 3000 });
    form.reset()
      setTimeout(() => {
      this.router.navigate(['/']); // "/" = الصفحة الرئيسية
    }, 2000);
}else{
  this.messageService.add({severity:'error',summary:'error',detail:'Please Check The Form ',life:3000});
}
  }
}
