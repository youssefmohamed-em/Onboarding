import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Route, Router, RouterModule } from "@angular/router";
import { Countries } from '../../interfaces/countries';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-address-verifivation',
  imports: [RouterModule, ReactiveFormsModule,CommonModule],
  templateUrl: './address-verifivation.component.html',
  styleUrl: './address-verifivation.component.scss'
})
export class AddressVerifivationComponent implements OnInit{
  constructor(private router :Router){}
  form:FormGroup = new FormGroup({
    address1:new FormControl('',[Validators.required]),
    address2:new FormControl('',[Validators.required]),
    city: new FormControl('',[Validators.required]),
    state:new FormControl('',[Validators.required]),
    postalcode:new FormControl('',[Validators.required]),
    country:new FormControl('',[Validators.required]),
    
  });
  country:Countries[]=[];
  ngOnInit(): void {
    this.country=[
      {name:'Egypt',id:1},
      {name:'Morocco',id:2},
      {name:'Algeira',id:3},
      {name:'Tunisia',id:4},
      {name:'Libya',id:5},
      {name:'Qatar',id:6},
      {name:'Kwait',id:7},
      {name:'UAE',id:8},
      {name:'Saudia Arabia',id:9},
      {name:'USA',id:10},
      {name:'United Kingdom',id:11},
    ]
  }
  
  
handlesubmit(form:FormGroup){
  if(form.valid ){
    this.router.navigate(['/onboarding/business/id-document']);

  }else{
    console.log('form Is in valid');
    
  }
}
goback(){
  this.router.navigate(['/onboarding/business/personal-information'])
}
}
