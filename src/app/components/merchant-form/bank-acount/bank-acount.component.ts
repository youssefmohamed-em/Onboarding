import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterModule } from "@angular/router";
import { MessageService } from 'primeng/api';
import { ToastModule } from 'primeng/toast';

@Component({
  selector: 'app-bank-acount',
  imports: [RouterModule, ReactiveFormsModule,CommonModule,ToastModule],
  templateUrl: './bank-acount.component.html',
  styleUrl: './bank-acount.component.scss',
  providers: [MessageService]
})
export class BankAcountComponent {
  constructor(private router:Router ,private messageService: MessageService){}
  form:FormGroup= new FormGroup({
      BA: new FormControl('',[Validators.required]),
      BN :new FormControl('', [Validators.required]),
      BB: new FormControl('',[ Validators.required]),
      Account: new FormControl('',[Validators.required]),
  })
goback(){

};
handlesubmit(form:FormGroup){
if(form.valid){
this.router.navigate(['/onboarding/merchant/owner-identity']);
}
else{ 
this.messageService.add({ severity: 'warn', summary: 'warn', detail: 'Complete The Form', life: 2000 });
this.form.markAllAsTouched();
}
}
}
