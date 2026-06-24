import { apiFetch } from '../utils/api';

export const getOrders = () =>
	apiFetch('/proorder', { method: 'GET' });

export const getOrderDetails = (orderNo) =>
	apiFetch(`/orderdetails/${orderNo}`, { method: 'GET' });

export const placeOrder = (orderData) =>
	apiFetch('/proorder', {
		method: 'POST',
		body: JSON.stringify(orderData),
		credentials: 'include',
	});

export { getImageUrl } from '../utils/api';
