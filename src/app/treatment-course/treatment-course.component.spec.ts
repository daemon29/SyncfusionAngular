import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TreatmentCourseComponent } from './treatment-course.component';

describe('TreatmentCourseComponent', () => {
  let component: TreatmentCourseComponent;
  let fixture: ComponentFixture<TreatmentCourseComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TreatmentCourseComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(TreatmentCourseComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
