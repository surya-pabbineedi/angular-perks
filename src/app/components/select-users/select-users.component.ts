import { Component } from '@angular/core';
import { UserModel } from '../models/user.model';

@Component({
  selector: 'app-select-users',
  template: `
  <app-autcomplete-demo (change)="selectedUsers.push($event)"></app-autcomplete-demo>
  <div class="selected-users" *ngIf="selectedUsers.length > 0; else tmplNoUsers">
    <span *ngFor="let user of selectedUsers">
      {{user.login}}
    </span>
  </div>

  <ng-template #tmplNoUsers>
    <i>No users selected</i>
  </ng-template>
  `,
})
export class SelectUsersComponent {
  selectedUsers = new Array<UserModel>();
}
