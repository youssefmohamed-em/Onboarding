import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterModule } from "@angular/router";
import { BusinessType } from '../../interfaces/business-type';
import { ToastModule } from 'primeng/toast';
import { MessageService } from 'primeng/api';
@Component({
  selector: 'app-merchant-information',
  imports: [RouterModule,CommonModule,ReactiveFormsModule,ToastModule],
  templateUrl: './merchant-information.component.html',
  styleUrl: './merchant-information.component.scss',
   providers: [MessageService]
})
export class MerchantInformationComponent  implements OnInit{
  constructor(private router:Router  , private messageService:MessageService){}
  form:FormGroup= new FormGroup({
    Merchant:new FormControl('',[Validators.required]),
    business: new FormControl('',[Validators.required]),
    Businesstype:new FormControl('',[Validators.required]),

  });
  business:BusinessType[]=[]
ngOnInit(): void {
  this.business=[
    {name:'Sole Propertiesship',id:1},
    {name:'Partenership',id:2},
    {name:'LLC (Limited Liability Company)',id:3},
    {name:'Corporation',id:4},
    {name:'Non-Profit Organization',id:5},
    {name:'Other',id:6},
  ]
};


handlesubmit(form:FormGroup){
  if (form.valid){
    this.messageService.add({severity:'success',summary:'success',detail:'completed Successfully',life:2000});
this.router.navigate(['/onboarding/merchant/business-licence']);
console.log('form Success');

  }
  else{
    this.form.markAllAsTouched();
 this.messageService.add({ severity: 'warn', summary: 'warn', detail: '  please  Complete the Form ', life: 3000 });
 console.log("error");
 
  }
}
}
