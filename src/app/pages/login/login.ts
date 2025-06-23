import { Component, inject } from '@angular/core';
import { IUserModel, User } from '../../model/user.model';
import { FormsModule } from '@angular/forms';
import { UserService } from '../../services/user';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  imports: [FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  loginObj: User = new User();

  userService = inject(UserService);
  router = inject(Router);
  onLogin() {
    this.userService.loginUser(this.loginObj).subscribe(
      (res: IUserModel) => {
        alert('user found..navigating inside');
        localStorage.setItem('parkUser', JSON.stringify(res));
        this.userService.loggedUserData = res;
        this.router.navigateByUrl('dashboard');
      },
      (error) => {
        alert('wrong credential');
      }
    );
  }
}
