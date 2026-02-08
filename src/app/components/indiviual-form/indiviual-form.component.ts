import { Component, OnInit } from '@angular/core';
import { RouterModule , RouterLinkActive, Router  } from "@angular/router";
import { Steps } from '../interfaces/steps';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-indiviual-form',
  imports: [RouterModule, CommonModule],
  templateUrl: './indiviual-form.component.html',
  standalone:true,
  styleUrl: './indiviual-form.component.scss'
})
export class IndiviualFormComponent  implements OnInit{
  constructor(private router:Router ){}
ngOnInit(): void {}
 steps = [
    { number: 1, label: 'Personal Information', path: '/onboarding/business/personal-information' },
    { number: 2, label: 'Address Verification', path: '/onboarding/business/address-verifivation' },
    { number: 3, label: 'Id Document', path: '/onboarding/business/id-document' },
    { number: 4, label: 'Proof Of Address', path: '/onboarding/business/proof-of-address' },
    { number: 5, label: 'Biometric Verification', path: '/onboarding/business/biometric-verifivation' },
    { number: 6, label: 'Employment Information', path: '/onboarding/business/employment-information' },
    { number: 7, label: 'Financial Information', path: '/onboarding/business/financial-information' },
    { number: 8, label: 'Pep & AML Declaration', path: '/onboarding/business/pep-aml-decleration' },
    { number: 9, label: 'Consents Agreements', path: '/onboarding/business/consents-agreements' },
  ];
    isActive(path: string) {
    return this.router.url.startsWith(path);
  }
}
