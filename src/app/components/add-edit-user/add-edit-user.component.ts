import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';
import { first } from 'rxjs';
import { UserService } from '../../services/user.service';

@Component({
  selector: 'app-add-edit-user',
  templateUrl: './add-edit-user.component.html',
  styleUrls: ['./add-edit-user.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AddEditUserComponent implements OnInit {
  userFormGroup = new FormGroup({
    name: new FormControl(''),
    username: new FormControl(''),
    hobbies: new FormControl(''),
    address: new FormControl(''),
  });

  constructor(private readonly userService: UserService) {}

  ngOnInit() {}

  getUser() {
    this.userService
      .getDummyUser()
      .pipe(first())
      .subscribe((user: any) => {
        this.userFormGroup.setValue({
          name: user.name,
          username: user.username,
        });
      });
  }

  handleSave() {}
}
