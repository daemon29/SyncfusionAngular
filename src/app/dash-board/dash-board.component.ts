import { Component, ViewChild } from '@angular/core';
import { DashboardLayoutComponent, DashboardLayoutModule } from "@syncfusion/ej2-angular-layouts";

@Component({
  selector: 'app-dash-board',
  standalone: true,
  imports: [DashboardLayoutModule],
  templateUrl: './dash-board.component.html',
  styleUrl: './dash-board.component.css'
})
export class DashBoardComponent {
  @ViewChild('predefine_dashboard', { static: true}) dashboard!: DashboardLayoutComponent;
  constructor(){
    
  }
}
