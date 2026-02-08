import { ComponentFixture, TestBed } from '@angular/core/testing';

import { IdDocumentComponent } from './id-document.component';

describe('IdDocumentComponent', () => {
  let component: IdDocumentComponent;
  let fixture: ComponentFixture<IdDocumentComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IdDocumentComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(IdDocumentComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
