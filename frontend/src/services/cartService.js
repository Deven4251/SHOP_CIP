import { apiFetch } from '../utils/api';

export const getCart = () =>
	apiFetch('/cart', {
		method: 'GET',
		credentials: 'include',
	});

export const addToCart = (item) =>
	apiFetch('/cart', {
		method: 'POST',
		body: JSON.stringify(item),
	});

export const updateCartItem = (cid, opr, qty) =>
	apiFetch('/cart', {
		method: 'PUT',
		body: JSON.stringify({ cid, opr, qty }),
	});
