  import { Component, OnInit } from '@angular/core';
  import { Countries } from './countries';
  import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
 
  @Component({
    selector: 'app-root',
    imports: [CommonModule, FormsModule,RouterModule ],
    templateUrl: './app.component.html',
    standalone:true,
    styleUrls: ['./app.component.scss']
  })
  export class AppComponent  implements OnInit{
    title = 'onboarding';
  country:Countries[]=[];
    selectedid:number=0;

constructor(){}
    ngOnInit(): void {
    this.country=[
      {id:1,name:'Egypt',individual:'9 steps'},
      {id:2,name:'United States',individual:'9 steps'},
      {id:3,name:'Kwait',individual:'9 steps'},
      {id:4,name:'UAE',individual:'9 steps'},
      {id:5,name:'Qatar',individual:'9 steps'},
    ] 
   
    }


  }
