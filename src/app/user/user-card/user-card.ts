import { Component, input, output } from '@angular/core';
import { User } from '../user.service';
import { UpperCasePipe } from '@angular/common';

@Component({
	selector: 'app-user-card',
	imports: [UpperCasePipe],
	templateUrl: './user-card.html',
	styleUrl: './user-card.css',
})
export class UserCard {
	readonly user = input.required<User>();
	readonly userIdSelected = output<string>();

	emitUserId(): void {
		this.userIdSelected.emit(this.user().cedula);
	}
}