import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BusinessConsentsAgrementsComponent } from './business-consents-agrements.component';

describe('BusinessConsentsAgrementsComponent', () => {
  let component: BusinessConsentsAgrementsComponent;
  let fixture: ComponentFixture<BusinessConsentsAgrementsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BusinessConsentsAgrementsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BusinessConsentsAgrementsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
