import { Component, ViewChild } from '@angular/core';
import { DashboardLayoutComponent, DashboardLayoutModule } from "@syncfusion/ej2-angular-layouts";
import { DoseChartComponent } from '../dose-chart/dose-chart.component';
import { PlanDiagramComponent } from '../plan-diagram/plan-diagram.component';
import { TreatmentCourseComponent } from '../treatment-course/treatment-course.component';

@Component({
  selector: 'app-dash-board',
  standalone: true,
  imports: [DashboardLayoutModule, DoseChartComponent, PlanDiagramComponent, TreatmentCourseComponent],
  templateUrl: './dash-board.component.html',
  styleUrl: './dash-board.component.css'
})
export class DashBoardComponent {
  @ViewChild('predefine_dashboard', { static: true}) dashboard!: DashboardLayoutComponent;
  constructor(){
    
  }
}
