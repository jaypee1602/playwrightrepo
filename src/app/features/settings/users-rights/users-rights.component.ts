import {Component, OnInit} from '@angular/core';

@Component({
  selector: 'do-users',
  templateUrl: './users-rights.component.html',
  styleUrls: ['./users-rights.component.scss']
})
export class UsersRightsComponent implements OnInit {

  users = [
    {id: 1, name: 'Lisa', categoryIds: [1, 2, 3, 4, 5, 6], processIds: [1]},
    {id: 2, name: 'Melanie', categoryIds: [1, 2, 3, 4, 5, 6], processIds: [2, 8]},
    {id: 3, name: 'Peter', categoryIds: [1, 2, 3, 4], processIds: [3]},
    {id: 4, name: 'Alexander', categoryIds: [1, 2, 3, 4], processIds: [4]},
    {id: 5, name: 'Max', categoryIds: [1, 2, 3, 4], processIds: [5, 7]},
    {id: 6, name: 'Thomas', categoryIds: [1, 2, 3, 4], processIds: [6]}
  ];

  categories = [
    {id: 1, name: 'Alles', user: null, stufigId: 2},
    {id: 2, name: 'Eingangs-RE', user: null, stufigId: 2},
    {id: 3, name: 'Ausgangs-RE', user: null, stufigId: 3},
    {id: 4, name: 'Verträge', user: 'Peter', stufigId: 1},
    {id: 5, name: 'Versicherungen', user: null, stufigId: 2},
    {id: 6, name: 'Kasse', user: null, stufigId: 2},
  ];

  stufigs = [
    {id: 1, name: 'One man', categoryIds: [4]},
    {id: 2, name: '2-stufig', categoryIds: [1, 2, 5, 6]},
    {id: 3, name: '1-stufig', categoryIds: [3]},
  ];

  process = [
    {id: 8, name: 'Lesezugriff'},
    {id: 1, name: 'Vorerfassung'},
    {id: 2, name: 'Detailerfassung'},
    {id: 3, name: 'RE-Prüfung'},
    {id: 4, name: 'Freigabe'},
    {id: 5, name: 'Zahlung'},
    {id: 6, name: 'Auswertung'},
    {id: 7, name: 'BuHa-Review'},
  ];

  constructor() {
  }

  ngOnInit() {
  }

  getUser(processId, categoryId) {
    return this.users.find(user => user.categoryIds.includes(categoryId) && user.processIds.includes(processId));
  }

}
