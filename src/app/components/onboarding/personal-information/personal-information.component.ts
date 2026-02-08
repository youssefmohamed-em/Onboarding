import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { Router, RouterModule } from "@angular/router";
import { FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { FluidModule } from 'primeng/fluid';
import { InputTextModule } from 'primeng/inputtext';
import { CardModule } from 'primeng/card';
import { Countries } from '../../interfaces/countries';
import { Gender } from '../../interfaces/gender';

@Component({
  selector: 'app-personal-information',
  imports: [RouterModule,CommonModule,FluidModule,FormsModule,InputTextModule,CardModule,ReactiveFormsModule],
  templateUrl: './personal-information.component.html',
  styleUrl: './personal-information.component.scss'
})
export class PersonalInformationComponent implements OnInit{
  constructor(private router:Router){}
  date1: Date | undefined;
value:string='';
country:Countries[]=[];
gender:Gender[]=[]
form:FormGroup= new FormGroup({
  firstN: new FormControl ('',[Validators.required, Validators.minLength(3),Validators.maxLength(20)]),
  midN: new FormControl ('',[Validators.required, Validators.minLength(3),Validators.maxLength(20)]),
  lastN: new FormControl ('',[Validators.required, Validators.minLength(3),Validators.maxLength(20)]),
  DOB: new FormControl ('',[Validators.required]),
  placeOfBirth: new FormControl('',[Validators.required, ]),
  COB: new FormControl('',[Validators.required]),
  nationality: new FormControl('',[Validators.required]),
  gender: new FormControl('',[Validators.required]),
  phone:new FormControl('',[Validators.required,Validators.pattern(/^\+[1-9][0-9]{7,14}$/)]),
  email: new FormControl('',[Validators.required,Validators.email]),

})
ngOnInit(): void {
  this.country=[
    {name:'Egypt',id:1},
    {name:'saudia arabia',id:2},
    {name:'UAE',id:3},
    {name:'USA',id:4},
    {name:'Ukranie',id:5},
    {name:'Unitde Kingdom',id:6},
  ],
  this.gender=[
    {type:'Male',id:1},
    {type:'Female',id:2},
    {type:'Other',id:3},
    {type:'Prefer Not To Say',id:4},
  ]
}
handlesubmit(form:FormGroup){
  if (form.valid){
console.log('Form Submited:',this.form.valid);
this.router.navigate(['/onboarding/business/address-verifivation']);
  }else{
    console.log("form is Invalid !!");
    
    
  }
}
}

