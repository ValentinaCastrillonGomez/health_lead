import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { map, Observable } from 'rxjs';

export interface CreateUserRequest {
	nombre: string;
	cedula: string;
	telefono: string;
	correo: string;
}

export interface User {
	nombre: string;
	cedula: string;
	telefono: string;
	correo: string;
}

interface RandomUserResponse {
	results: RandomUserResult[];
}

interface RandomUserResult {
	name: {
		first: string;
		last: string;
	};
	phone: string;
	email: string;
	id: {
		value: string | null;
	};
}

@Injectable()
export class UserService {
	private readonly http = inject(HttpClient);
	private readonly listUrl = 'https://randomuser.me/api/?results=10';
	private readonly createUrl = 'http://localhost:8080/pruebas/user';

	listUsers(): Observable<User[]> {
		return this.http.get<RandomUserResponse>(this.listUrl).pipe(
			map((response) =>
				response.results.map((randomUser) => ({
					nombre: `${randomUser.name.first} ${randomUser.name.last}`,
					cedula: randomUser.id.value ?? 'N/A',
					telefono: randomUser.phone,
					correo: randomUser.email,
				})),
			),
		);
	}

	createUser(payload: CreateUserRequest): Observable<unknown> {
		return this.http.post<unknown>(this.createUrl, payload);
	}
}