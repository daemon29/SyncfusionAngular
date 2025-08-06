import { Component, ViewChild } from '@angular/core';
import { DiagramComponent, DiagramModule } from '@syncfusion/ej2-angular-diagrams';

@Component({
  selector: 'app-plan-diagram',
  standalone: true,
  imports: [DiagramModule],
  templateUrl: './plan-diagram.component.html',
  styleUrl: './plan-diagram.component.css',
})
export class PlanDiagramComponent {
  @ViewChild('diagram') public diagram!: DiagramComponent;
}
