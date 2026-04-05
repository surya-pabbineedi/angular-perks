import { Component, EventEmitter, Output } from '@angular/core';
import { FormControl } from '@angular/forms';
import { catchError, filter, map, mergeMap, Observable, of, tap } from 'rxjs';
import { UserModel } from '../../models/user.model';
import { UserService } from '../../services/user.service';

@Component({
  selector: 'app-autcomplete-demo',
  template: `
  <mat-form-field class="control" appearance="fill">
  <mat-label>Search Users</mat-label>
  <input
    type="text"
    placeholder="Pick one"
    matInput
    [formControl]="userFormControl"
    [matAutocomplete]="auto"
  />
  <div matSuffix>
  <mat-spinner *ngIf="searchingUsers" [diameter]="25"></mat-spinner>

  <mat-icon *ngIf="noUsersMatched || failedToSearchUsers" [class.error]="failedToSearchUsers">error</mat-icon>
  </div>
  <mat-autocomplete autoActiveFirstOption #auto="matAutocomplete"
  [displayWith]="userDisplayName()"
  (optionSelected)="selectUser($event.option.value)">
    <mat-option *ngFor="let option of filteredUsers$ | async" [value]="option">
    {{ option.login }}
    </mat-option>
  </mat-autocomplete>
</mat-form-field>`,
  styles: [
    `
    .control {padding-top: 1rem; width: 100%}
    .error { color: red; }
  `,
  ],
})
export class AutoCompleteDemoComponent {
  userFormControl = new FormControl();
  filteredUsers$!: Observable<UserModel[]>;
  searchingUsers = false;
  failedToSearchUsers = false;
  noUsersMatched = false;

  @Output() change = new EventEmitter();
  constructor(private readonly userService: UserService) {}

  ngOnInit(): void {
    this.filteredUsers$ = this.userFormControl.valueChanges.pipe(
      filter((value) => value && typeof value === 'string'),
      map((value) => value.trim()),
      tap(() => {
        this.failedToSearchUsers = false;
        this.searchingUsers = true;
      }),
      mergeMap((value) =>
        this.userService.searchUsers(value).pipe(
          filter((response: any) => {
            if (response.message) {
              this.failedToSearchUsers = true;
            }
            return !!response.items;
          }),
          map((response: any) => response.items),
          tap(() => (this.searchingUsers = false)),
          map((users) => {
            if (users.length === 0) {
              this.noUsersMatched = true;
            }

            return users;
          }),
          map((users: UserModel[]) => this._filter(users, value)),
          catchError((error) => {
            this.failedToSearchUsers = true;
            return of({ items: [] });
          })
        )
      )
    ) as any;
  }

  private _filter(users: UserModel[], value: any): UserModel[] {
    const filterValue = value.toLowerCase();

    return users.filter((user) =>
      user.login.toLowerCase().includes(filterValue)
    );
  }

  selectUser(user) {
    this.userFormControl.reset();
  }

  userDisplayName = (user) => (user ? user.login : '');
}
