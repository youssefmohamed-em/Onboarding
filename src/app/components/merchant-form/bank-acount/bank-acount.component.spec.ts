import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BankAcountComponent } from './bank-acount.component';

describe('BankAcountComponent', () => {
  let component: BankAcountComponent;
  let fixture: ComponentFixture<BankAcountComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BankAcountComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BankAcountComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
