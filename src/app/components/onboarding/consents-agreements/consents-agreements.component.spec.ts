import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ConsentsAgreementsComponent } from './consents-agreements.component';

describe('ConsentsAgreementsComponent', () => {
  let component: ConsentsAgreementsComponent;
  let fixture: ComponentFixture<ConsentsAgreementsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ConsentsAgreementsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ConsentsAgreementsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
