import { Component, OnInit } from '@angular/core';
import { Router, RouterModule } from "@angular/router";
import { SourceOfFunds } from '../../interfaces/source-of-funds';
import { CommonModule } from '@angular/common';
import { FormGroup, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-financial-information',
  imports: [RouterModule,CommonModule,ReactiveFormsModule],
  templateUrl: './financial-information.component.html',
  styleUrl: './financial-information.component.scss'
})
export class FinancialInformationComponent  implements OnInit{
constructor(private router:Router){}
  source:SourceOfFunds[]=[];
form:FormGroup= new FormGroup({

})
ngOnInit(): void {
  this.source=[
    {name:'Salary/Wiges',id:1},
    {name:'Business Income',id:2},
    {name:'Investment Returns',id:3},
    {name:'Saving',id:4},
    {name:'Inheritence',id:5},
    {name:'Gift',id:6},
    {name:'Pension',id:7},
    {name:'Other',id:8},
  ]
};
goback(){
this.router.navigate(['/onboarding/business/employment-information']);
}
handlesubmit(form:FormGroup){
  if(form.valid){
    this.router.navigate(['/onboarding/business/pep-aml-decleration'])
  }
  else{
    console.log("form is Invalid!");
    
  };
}
}
