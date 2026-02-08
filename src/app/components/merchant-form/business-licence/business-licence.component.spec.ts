import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BusinessLicenceComponent } from './business-licence.component';

describe('BusinessLicenceComponent', () => {
  let component: BusinessLicenceComponent;
  let fixture: ComponentFixture<BusinessLicenceComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BusinessLicenceComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BusinessLicenceComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
