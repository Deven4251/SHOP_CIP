mmimport { apiFetch } from '../utils/api';

export const adminLogin = (uname, psw) =>
	apiFetch('/login', {
		method: 'POST',
		body: JSON.stringify({ uname, psw }),
		credentials: 'include',
	});

export const userLogin = (email, password) =>
	apiFetch('/signuplog', {
		method: 'POST',
		body: JSON.stringify({ email, password }),
		credentials: 'include',
	});

export const userSignup = (userData) =>
	apiFetch('/signup', {
		method: 'POST',
		body: JSON.stringify(userData),
	});

export const getAdminProfile = () =>
	apiFetch('/profile', {
		method: 'GET',
		credentials: 'include',
	});
