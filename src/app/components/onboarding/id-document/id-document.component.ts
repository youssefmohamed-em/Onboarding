import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterModule } from "@angular/router";
import { DocumentType } from '../../interfaces/document-type';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-id-document',
  imports: [RouterModule, ReactiveFormsModule,CommonModule],
  templateUrl: './id-document.component.html',
  styleUrl: './id-document.component.scss'
})
export class IdDocumentComponent  implements OnInit{
  constructor (private router:Router){}
  document:DocumentType[]=[]
  idform:FormGroup= new FormGroup({
      IDDT: new FormControl('',[Validators.required]),
      IDDN:new FormControl('',[Validators.required]),
  })
ngOnInit(): void {
  this.document=[
    {name:'National ID',id:1},
    {name:'Passport',id:2},
    {name:'Drivers License',id:3},
  ]

}
goback(){
  this.router.navigate(['/onboarding/business/address-verifivation']);
};
handlesubmit(form:FormGroup){
  if(form.valid){
    this.router.navigate(['/onboarding/business/proof-of-address'])
  }
  else{
    console.log("form is Invalid!");
    
  }
}

}
