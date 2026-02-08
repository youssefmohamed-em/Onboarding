import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TaxCertificateComponent } from './tax-certificate.component';

describe('TaxCertificateComponent', () => {
  let component: TaxCertificateComponent;
  let fixture: ComponentFixture<TaxCertificateComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TaxCertificateComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TaxCertificateComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
