import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterModule } from "@angular/router";
import { Employment } from '../../interfaces/employment';

@Component({
  selector: 'app-employment-information',
  imports: [RouterModule,CommonModule,ReactiveFormsModule],
  templateUrl: './employment-information.component.html',
  styleUrl: './employment-information.component.scss'
})
export class EmploymentInformationComponent implements OnInit {
  constructor(private router:Router){}
  employment:Employment[]=[]
  form:FormGroup= new FormGroup({
ES: new FormControl('',[Validators.required]),
Occpuation:new FormControl('',[Validators.required]),
Employer:new FormControl('',[Validators.required]),
  })
ngOnInit(): void {
  this.employment=[
    {name:'Employed',id:1},
    {name:'Self-Employed',id:2},
    {name:'Unemployed',id:3},
    {name:'Student',id:4},
    {name:'Retired',id:5},
    {name:'Home Maker',id:6},
  ]
}
goback(){
  this.router.navigate(['/onboarding/business/biometric-verifivation'])
};
continue(form:FormGroup){
this.router.navigate(['/onboarding/business/financial-information'])
}
}
