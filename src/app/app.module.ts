import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

import { AppComponent } from './app.component';
import { KitchenSinkModule } from './material';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { AutoCompleteDemoComponent } from './components/select-users/autocomplete-demo.component';
import { HttpClientModule } from '@angular/common/http';
import { SelectUsersComponent } from './components/select-users/select-users.component';
import { AddEditUserComponent } from './components/add-edit-user/add-edit-user.component';
import { RouterModule } from '@angular/router';
import { JarvisModule } from './jarvis/jarvis.module';
import { UserVisualComponent } from './components/user-visual/user-visual.component';

@NgModule({
  imports: [
    KitchenSinkModule,
    BrowserAnimationsModule,
    BrowserModule,
    FormsModule,
    ReactiveFormsModule,
    HttpClientModule,
    JarvisModule,
    RouterModule.forRoot([
      {
        path: '',
        component: UserVisualComponent,
      },
    ]),
  ],
  declarations: [
    AppComponent,
    UserVisualComponent,
    AutoCompleteDemoComponent,
    SelectUsersComponent,
    AddEditUserComponent,
  ],
  bootstrap: [AppComponent],
})
export class AppModule {}
