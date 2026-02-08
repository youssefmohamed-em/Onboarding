import { ComponentFixture, TestBed } from '@angular/core/testing';

import { IndiviualFormComponent } from './indiviual-form.component';

describe('IndiviualFormComponent', () => {
  let component: IndiviualFormComponent;
  let fixture: ComponentFixture<IndiviualFormComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IndiviualFormComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(IndiviualFormComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
