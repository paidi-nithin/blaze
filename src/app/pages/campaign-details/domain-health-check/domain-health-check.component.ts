import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-domain-health-check',
  templateUrl: './domain-health-check.component.html',
  styleUrls: ['./domain-health-check.component.scss']
})
export class DomainHealthCheckComponent {
 @Input() campaignId!: string;
}
