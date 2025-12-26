import { Component, OnInit, ViewEncapsulation } from '@angular/core';
import { PoMenuItem } from '@po-ui/ng-components';

@Component({
    selector: 'app-main',
    templateUrl: './main.component.html',
    styleUrls: ['./main.component.css'],
    encapsulation: ViewEncapsulation.None,
    standalone: false
})
export class MainComponent implements OnInit {

  readonly menus: Array<PoMenuItem> = [
    { label: 'Pacientes',icon: 'an an-users-three',link: '/pacientes' },
    { label: 'Anamnese', icon: 'an an-book-open-user', link: '/anamneses' }
  ];

  constructor() { }

  ngOnInit() {
  }

}
