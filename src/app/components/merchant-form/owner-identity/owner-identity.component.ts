import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterModule } from "@angular/router";
import { Countries } from '../../interfaces/countries';
import { MessageService } from 'primeng/api';
import { Toast } from "primeng/toast";
@Component({
  selector: 'app-owner-identity',
  imports: [RouterModule, ReactiveFormsModule, CommonModule, Toast],
  templateUrl: './owner-identity.component.html',
  styleUrl: './owner-identity.component.scss',
  providers: [MessageService]

})
export class OwnerIdentityComponent  implements OnInit{
  constructor(private router:Router ,private messageService: MessageService ){}
form:FormGroup= new FormGroup({
  ON: new FormControl('',[Validators.required]),
  ODB: new FormControl('',[Validators.required]),
  ONA: new FormControl('',[Validators.required]),
  OID: new FormControl('',[Validators.required]),
})
national:Countries[]=[];
ngOnInit(): void {
  this.national=[
    {name:'egypt', id:1},
    {name:'Morocco',id:2},
    {name:'Algeira',id:3},
    {name:'Tunisia',id:4},
    {name:'Libya',id:5},
    {name:'UAE',id:6},
    {name:'Qatar',id:7},
    {name:'Bahrin',id:8}
  ];
}
handlesubmit(form:FormGroup){
if (form.valid) {
  this.router.navigate(['/onboarding/merchant/business-consents-agrements']);

}
else{
  this.form.markAllAsTouched();
   this.messageService.add({ severity: 'warn', summary: 'warn', detail: 'Complete The Form', life: 2000 });
}
};
goback(){
  this.router.navigate(['/onboarding/merchant/bank-acount']);
  
}
}
