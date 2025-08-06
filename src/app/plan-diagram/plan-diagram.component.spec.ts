import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PlanDiagramComponent } from './plan-diagram.component';

describe('PlanDiagramComponent', () => {
  let component: PlanDiagramComponent;
  let fixture: ComponentFixture<PlanDiagramComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PlanDiagramComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(PlanDiagramComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
