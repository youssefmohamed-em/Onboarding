import { ComponentFixture, TestBed } from '@angular/core/testing';

import { VericationsDetailsComponent } from './verications-details.component';

describe('VericationsDetailsComponent', () => {
  let component: VericationsDetailsComponent;
  let fixture: ComponentFixture<VericationsDetailsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [VericationsDetailsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(VericationsDetailsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
