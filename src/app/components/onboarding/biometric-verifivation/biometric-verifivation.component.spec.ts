import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BiometricVerifivationComponent } from './biometric-verifivation.component';

describe('BiometricVerifivationComponent', () => {
  let component: BiometricVerifivationComponent;
  let fixture: ComponentFixture<BiometricVerifivationComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BiometricVerifivationComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BiometricVerifivationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
