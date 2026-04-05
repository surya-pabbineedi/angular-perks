import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { map, Subject } from 'rxjs';

type ResponseModel<T> = { items: T[] };

@Injectable({
  providedIn: 'root',
})
export class UserService {
  hasPermissionsToAccessJarvisCode$ = new Subject();
  constructor(private readonly http: HttpClient) {}

  searchUsers(searchTerm: string) {
    return this.http.get<ResponseModel<any>>(
      `https://api.github.com/search/users?q=${searchTerm}`
    );
  }

  getDummyUser() {
    return this.http.get(`https://jsonplaceholder.typicode.com/users/2`);
  }
}
