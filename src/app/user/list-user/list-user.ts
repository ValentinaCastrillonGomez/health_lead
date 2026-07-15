import { Component, OnInit, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { UserService, User } from '../user.service';
import { UserCard } from '../user-card/user-card';

@Component({
  selector: 'app-list-user',
  imports: [RouterLink, UserCard],
  providers: [UserService],
  templateUrl: './list-user.html',
  styleUrl: './list-user.css',
})
export class ListUser implements OnInit {
  private readonly userService = inject(UserService);

  readonly users = signal<User[]>([]);
  readonly isLoading = signal(true);
  readonly errorMessage = signal('');
  readonly selectedUserId = signal('');

  ngOnInit(): void {
    this.userService.listUsers().subscribe({
      next: (users) => {
        this.users.set(users);
        this.isLoading.set(false);
      },
      error: () => {
        this.errorMessage.set('No se pudieron cargar los usuarios.');
        this.isLoading.set(false);
      },
    });
  }

  onUserIdSelected(userId: string): void {
    this.selectedUserId.set(userId);
  }
}
