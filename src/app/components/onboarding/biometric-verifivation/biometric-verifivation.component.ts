import { Component } from '@angular/core';
import { Router, RouterModule } from "@angular/router";

@Component({
  selector: 'app-biometric-verifivation',
  imports: [RouterModule],
  templateUrl: './biometric-verifivation.component.html',
  styleUrl: './biometric-verifivation.component.scss'
})
export class BiometricVerifivationComponent {
constructor( private router:Router){}

  goback(){
  this.router.navigate(['/onboarding/business/proof-of-address'])
}
continue(){
  this.router.navigate(['/onboarding/business/employment-information'])
}
}
