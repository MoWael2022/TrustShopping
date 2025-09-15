import { Component } from '@angular/core';
import { Toolbar } from 'primeng/toolbar';
import { AvatarModule } from 'primeng/avatar';
import { SharedModule } from 'primeng/api';
import { ButtonModule } from 'primeng/button';


@Component({
  selector: 'app-user-nav',
  imports: [Toolbar, AvatarModule, ButtonModule],
  templateUrl: './user-nav.html',
  styleUrl: './user-nav.scss'
})
export class UserNav {

}
