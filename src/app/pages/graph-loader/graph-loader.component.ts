import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-graph-loader',
  templateUrl: './graph-loader.component.html',
  styleUrls: ['./graph-loader.component.scss']
})
export class GraphLoaderComponent {
   @Input() sectionTittle!: string;

}
