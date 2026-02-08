import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { Countries } from '../interfaces/countries';
import { Cards } from '../interfaces/cards';
import { ActivatedRoute,  RouterLink } from "@angular/router";
import { FormsModule } from '@angular/forms';
import { CardfilterPipe } from '../../pipes/cardfilter.pipe';

@Component({
  selector: 'app-onboarding',
  imports: [CommonModule, RouterLink,FormsModule,CardfilterPipe],
  templateUrl: './onboarding.component.html',
  styleUrl: './onboarding.component.scss'
})
export class OnboardingComponent implements OnInit {
country:Countries[]=[];
cards:Cards[]=[];
type:string      |null= null
selectType:string=''
constructor(private route:ActivatedRoute){
  
}
ngOnInit(): void {
  this.country=[
    {name:'Egypt',id:1},
    {name:'saudia arabia',id:2},
    {name:'UAE',id:3},
    {name:'USA',id:4},
  ],
  this.cards=[
    {id:1,name:'Egypt',description:'Standard kYC Worflow for individual Verication',invadual:9,type:'KYC Individual',img:"https://www.transparentpng.com/thumb/user/gray-user-profile-icon-png-fP8Q1P.png",route:'individual'},
    {id:1,name:'Egypt',description:'standard KYP Workflow for Business Verication',invadual:6,type: 'KYP Business',img:"https://www.transparentpng.com/thumb/user/gray-user-profile-icon-png-fP8Q1P.png",route:'business'},
    {id:2,name:'USA',description:'standard KYC Workflow for Business Verication',invadual:9,type:'KYC Indiividual',img:"https://www.transparentpng.com/thumb/user/gray-user-profile-icon-png-fP8Q1P.png",route:'individual'},
    {id:1,name:'Egypt',description:'Standard KYM Workflow for Business Verication',invadual:6,type:'KYM Merchant',img:"https://www.transparentpng.com/thumb/user/gray-user-profile-icon-png-fP8Q1P.png",route:'merchant'},
  ] ,
  this.route.paramMap.subscribe(params => {
      this.type = params.get('type') as
        | 'Business'
        | 'Merchant'
        | 'Individual';
    });

} 

}
