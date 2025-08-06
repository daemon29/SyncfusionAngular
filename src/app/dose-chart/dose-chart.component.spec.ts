import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DoseChartComponent } from './dose-chart.component';

describe('DoseChartComponent', () => {
  let component: DoseChartComponent;
  let fixture: ComponentFixture<DoseChartComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DoseChartComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(DoseChartComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
