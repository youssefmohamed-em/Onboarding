import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { StepsModule } from 'primeng/steps';
import { RouterLink, RouterModule, RouterOutlet } from "@angular/router";


@Component({
  selector: 'app-business-form',
  imports: [ReactiveFormsModule, FormsModule, StepsModule, RouterLink, RouterOutlet,RouterModule],
  templateUrl: './business-form.component.html',
  styleUrl: './business-form.component.scss'
})
export class BusinessFormComponent implements OnInit {
formgroup:FormGroup= new FormGroup({
  firstname:new FormControl('',[Validators.required,Validators.minLength(3),Validators.maxLength(20)]),
midname: new FormControl('',[Validators.required,Validators.minLength(3),Validators.maxLength(20)]),
lastname: new FormControl('',[Validators.required,Validators.minLength(3),Validators.maxLength(20)]),
  dateofbirth: new FormControl('',[Validators.required]),
  placeofbirth: new FormControl('',[Validators.required]),
  countryofbirth:new FormControl('',[Validators.required]),
  national: new FormControl('', [Validators.required]),
  phonenumber: new FormControl('',[Validators.required,Validators.pattern(/^ {11}$/)]),

})

ngOnInit(): void {
}

}
