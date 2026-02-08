import { Component } from '@angular/core';
import { Router, RouterModule } from "@angular/router";

@Component({
  selector: 'app-pep-aml-decleration',
  imports: [RouterModule],
  templateUrl: './pep-aml-decleration.component.html',
  styleUrl: './pep-aml-decleration.component.scss'
})
export class PepAmlDeclerationComponent {
constructor(private router:Router){}
  
  
  
  goback(){
    this.router.navigate(['/onboarding/business/financial-information']);
  }
continue(){
  this.router.navigate(['/onboarding/business/consents-agreements']);
}



}