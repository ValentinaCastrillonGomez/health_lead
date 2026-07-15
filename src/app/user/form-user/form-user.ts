import { Component, inject } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { UserService, CreateUserRequest } from '../user.service';

@Component({
	selector: 'app-form-user',
	imports: [ReactiveFormsModule, RouterLink],
	providers: [UserService],
	templateUrl: './form-user.html',
	styleUrl: './form-user.css',
})
export class FormUser {
	private readonly formBuilder = inject(FormBuilder);
	private readonly userService = inject(UserService);

	readonly userForm = this.formBuilder.group({
		nombre: ['', [Validators.required, Validators.minLength(2)]],
		cedula: ['', [Validators.required]],
		telefono: ['', [Validators.required]],
		correo: ['', [Validators.required, Validators.email]],
	});

	onSubmit(): void {
		if (this.userForm.invalid) {
			this.userForm.markAllAsTouched();
			return;
		}

		const payload = this.userForm.getRawValue() as CreateUserRequest;
		this.userService.createUser(payload).subscribe({
			next: () => {
				console.log('Usuario creado correctamente');
				this.onReset();
			},
			error: (error: unknown) => {
				console.error('Error al crear usuario', error);
			},
		});
	}

	onReset(): void {
		this.userForm.reset({
			nombre: '',
			cedula: '',
			telefono: '',
			correo: '',
		});
	}
}