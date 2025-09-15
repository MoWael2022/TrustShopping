import { Component, OnInit } from '@angular/core';
import { BadgeModule } from 'primeng/badge';
import { AvatarModule } from 'primeng/avatar';
import { InputTextModule } from 'primeng/inputtext';
import { CommonModule } from '@angular/common';
import { Menubar } from 'primeng/menubar';
import { MenuItem, MessageService } from 'primeng/api';
import { ToastModule } from 'primeng/toast';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { RouterModule } from '@angular/router';


@Component({
  selector: 'app-auth-nav',
  imports: [RouterModule,Menubar, BadgeModule, AvatarModule, InputTextModule, CommonModule, ToastModule, RouterLink,RouterLinkActive],
  templateUrl: './auth-nav.html',
  styleUrl: './auth-nav.scss',
  providers: [MessageService] // <-- Add this line
})
export class AuthNav implements OnInit {
  items: MenuItem[] | undefined;

      ngOnInit() {
        this.items = [
            {
                label: 'Login',
                icon: 'pi pi-sign-in',
                routerLink: '/login'
            },
            {
                label: 'Register',
                icon: 'pi pi-user-plus',
                routerLink: '/register'
            },
        ];

    }
}
