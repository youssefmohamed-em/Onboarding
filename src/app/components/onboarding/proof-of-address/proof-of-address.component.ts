import { Component } from '@angular/core';
import { Router, RouterModule } from "@angular/router";

@Component({
  selector: 'app-proof-of-address',
  imports: [RouterModule],
  templateUrl: './proof-of-address.component.html',
  styleUrl: './proof-of-address.component.scss'
})
export class ProofOfAddressComponent {
constructor(private router:Router){}


goback(){
  this.router.navigate(['/onboarding/business/id-document'])
}
continue(){
  this.router.navigate(['/onboarding/business/biometric-verifivation'])
}
}
