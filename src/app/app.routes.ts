import { Routes } from '@angular/router';

export const routes: Routes = [
	{
		path: '',
		loadComponent: () =>
			import('./user/list-user/list-user').then((m) => m.ListUser),
	},
	{
		path: 'form-user',
		loadComponent: () =>
			import('./user/form-user/form-user').then((m) => m.FormUser),
	},
];
