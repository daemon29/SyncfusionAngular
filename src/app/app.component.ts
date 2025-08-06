import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ToastModule } from '@syncfusion/ej2-angular-notifications';
import { TextBoxModule } from '@syncfusion/ej2-angular-inputs';
import { CheckBoxModule, ButtonModule } from '@syncfusion/ej2-angular-buttons';
import { DashBoardComponent } from './dash-board/dash-board.component';
import { DashboardLayoutModule } from '@syncfusion/ej2-angular-layouts';
import { DoseChartComponent } from './dose-chart/dose-chart.component';
import { TreatmentCourseComponent } from './treatment-course/treatment-course.component';
@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    RouterOutlet,
    CheckBoxModule,
    ButtonModule,
    TextBoxModule,
    ToastModule,
    DashBoardComponent,
    DashboardLayoutModule,
    DoseChartComponent,
    TreatmentCourseComponent,
  ],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class AppComponent {
  title = 'SyncfusionAngularTest';
}
