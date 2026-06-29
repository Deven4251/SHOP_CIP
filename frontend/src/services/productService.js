import { API_BASE_URL, apiFetch } from '../utils/api';

export const getCategories = () =>
	apiFetch('/category', { method: 'GET' });

export const getCategoryById = (id) =>
	apiFetch(`/category/${id}`, { method: 'GET' });

export const createCategory = (catname) =>
	apiFetch('/category', {
		method: 'POST',
		body: JSON.stringify({ catname }),
	});

export const updateCategory = (cid, catname) =>
	apiFetch('/category', {
		method: 'PUT',
		body: JSON.stringify({ cid, catname }),
	});

export const deleteCategory = (cid) =>
	apiFetch('/category', {
		method: 'DELETE',
		body: JSON.stringify({ cid }),
	});

export const getProducts = () =>
	apiFetch('/adminproduct', { method: 'GET' });
export const getFilteredProducts = (categoryId, sortName, sortPrice) => {
	return apiFetch(`/products?categoryId=${categoryId}&sortName=${sortName}&sortPrice=${sortPrice}`, {
		method: 'GET'
	});
};
export const getProductsByCategory = (catid) =>
	apiFetch('/productbycat', {
		method: 'POST',
		body: JSON.stringify({ catid }),
	});

export const createProduct = (formData) =>
	fetch(`${API_BASE_URL}/adminproduct`, {
		method: 'POST',
		body: formData,
	}).then((res) => res.json());
