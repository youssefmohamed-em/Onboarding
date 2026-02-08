import { Routes } from '@angular/router';
import { OnboardingComponent } from './components/onboarding/onboarding.component';

export const routes: Routes = [
        {path:'',redirectTo:'onboarding',pathMatch:'full'},
        {path:'onboarding',loadComponent:()=> import('./components/onboarding/onboarding.component').then( (m)=> m.OnboardingComponent)},
        {path:'onboarding/business',loadComponent:()=>import('./components/onboarding/business-form/business-form.component').then ((m)=>m.BusinessFormComponent),children:[
            {path:'',redirectTo:'personal-information',pathMatch:'full'},
            {path:'address-verifivation',loadComponent:()=>import('./components/onboarding/address-verifivation/address-verifivation.component').then((m)=>m.AddressVerifivationComponent )},
            {path:'biometric-verifivation',loadComponent:()=>import('./components/onboarding/biometric-verifivation/biometric-verifivation.component').then((m)=>m.BiometricVerifivationComponent )},
            {path:'id-document',loadComponent:()=> import('./components/onboarding/id-document/id-document.component').then((m)=>m.IdDocumentComponent )},
            {path:'proof-of-address',loadComponent:()=>import('./components/onboarding/proof-of-address/proof-of-address.component').then((m)=>m.ProofOfAddressComponent )},
            {path:'employment-information',loadComponent:()=>import('./components/onboarding/employment-information/employment-information.component').then((m)=>m.EmploymentInformationComponent )},
            {path:'financial-information',loadComponent:()=> import('./components/onboarding/financial-information/financial-information.component').then( (m)=>m.FinancialInformationComponent)},
            {path:'pep-aml-decleration',loadComponent:()=>import('./components/onboarding/pep-aml-decleration/pep-aml-decleration.component').then((m)=>m.PepAmlDeclerationComponent)},
            {path:'consents-agreements',loadComponent:()=>import('./components/onboarding/consents-agreements/consents-agreements.component').then((m)=>m.ConsentsAgreementsComponent)},
            {path:'personal-information',loadComponent:()=>import('./components/onboarding/personal-information/personal-information.component').then((m)=>m.PersonalInformationComponent)},
        ]},
        {path:'onboarding/individual',loadComponent:()=>import('./components/indiviual-form/indiviual-form.component').then( (m)=> m.IndiviualFormComponent), children:[
            {path:'', redirectTo:'personal-information',pathMatch:'full'}
        ]},
        {path:'onboarding/merchant',loadComponent:()=>import ('./components/merchant-form/merchant-form.component').then((m)=> m.MerchantFormComponent) ,
            children:[
                {path:'',redirectTo:'merchant-information',pathMatch:'full'},
                {path:'bank-acount',loadComponent: ()=> import('./components/merchant-form/bank-acount/bank-acount.component').then((m)=>m.BankAcountComponent )},
                {path:'business-consents-agrements',loadComponent:()=> import('./components/merchant-form/business-consents-agrements/business-consents-agrements.component').then((m)=>m.BusinessConsentsAgrementsComponent )},
                {path:'business-licence',loadComponent:()=> import ('./components/merchant-form/business-licence/business-licence.component').then((m)=>m.BusinessLicenceComponent )},
                {path:'merchant-information',loadComponent:()=> import('./components/merchant-form/merchant-information/merchant-information.component').then((m)=>m.MerchantInformationComponent )},
                {path:'owner-identity',loadComponent:()=> import('./components/merchant-form/owner-identity/owner-identity.component').then((m)=>m.OwnerIdentityComponent )},
                {path:'tax-certificate',loadComponent: ()=> import('./components/merchant-form/tax-certificate/tax-certificate.component').then((m)=>m.TaxCertificateComponent )},
            ],
         },
        {path:'onboarding/:type',loadComponent:()=> import('./components/verications-details/verications-details.component').then((m)=> m.VericationsDetailsComponent)},
        
    ]