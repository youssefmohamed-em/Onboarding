import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PepAmlDeclerationComponent } from './pep-aml-decleration.component';

describe('PepAmlDeclerationComponent', () => {
  let component: PepAmlDeclerationComponent;
  let fixture: ComponentFixture<PepAmlDeclerationComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PepAmlDeclerationComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PepAmlDeclerationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
