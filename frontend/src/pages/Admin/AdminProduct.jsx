import { useEffect, useState } from 'react';
import Sidebar, { AdminHeader } from '../../components/layout/Sidebar';
import Modal from '../../components/common/Modal';
import Button from '../../components/common/Button';
import { getCategories, getProducts, createProduct } from '../../services/productService';
import { getImageUrl } from '../../utils/api';

const AdminProduct = () => {
	const [fileData, setFiledata] = useState();
	const [frm, setFrm] = useState({ selcatname: '', txtpname: '', txtprice: '', txtofferprice: '', txtdesc: '' });
	const [cdata, setCdata] = useState([]);
	const [catdata, setCatdata] = useState([]);

	useEffect(() => {
		loadrecord();
		loadcategory();
	}, []);

	const fun1 = (e) => setFrm({ ...frm, [e.target.id]: e.target.value });
	const fun2 = (e) => setFiledata(e.target.files[0]);

	const loadcategory = async () => {
		const data = await getCategories();
		setCatdata(data);
	};

	const loadrecord = async () => {
		const data = await getProducts();
		setCdata(data);
	};

	const saverecord = async () => {
		if (frm.selcatname === '' || frm.selcatname === 'select') return alert('Please select category');
		if (frm.txtpname === '') return alert('Please enter product name');
		if (frm.txtprice === '') return alert('Please enter price');
		if (frm.txtofferprice === '') return alert('Please enter offer price');

		const fdata = new FormData();
		fdata.append('catid', frm.selcatname);
		fdata.append('pname', frm.txtpname);
		fdata.append('price', frm.txtprice);
		fdata.append('offerprice', frm.txtofferprice);
		fdata.append('description', frm.txtdesc);
		fdata.append('pro_pic', fileData);

		const data = await createProduct(fdata);
		alert(data.msg);
		loadrecord();
	};

	return (
		<div className="container-fluid">
			<div className="row">
				<div className="col-md-2 bg-dark text-light"><Sidebar /></div>
				<div className="col-md-10 bg-light">
					<AdminHeader />
					<div className="text-end">
						<Button className="btn btn-primary mt-3 mb-3" data-bs-toggle="modal" data-bs-target="#addProductModal">Add New Product</Button>
					</div>
					<table className="table table-stripped">
						<thead>
							<tr><th>PIC</th><th>Product Name</th><th>Price</th><th>Offer Price</th><th>Description</th></tr>
						</thead>
						<tbody>
							{cdata.map((x) => (
								<tr key={x._id}>
									<td><img src={getImageUrl(x.pic)} style={{ width: '70px' }} alt={x.pname} /></td>
									<td>{x.pname}</td><td>{x.price}</td><td>{x.offerprice}</td><td>{x.description}</td>
								</tr>
							))}
						</tbody>
					</table>
				</div>
			</div>

			<Modal id="addProductModal" title="Add New Product" footer={<Button className="btn btn-danger" onClick={saverecord}>Save</Button>}>
				<div className="form-group">
					<label>Category Name</label>
					<select id="selcatname" onChange={fun1} className="form-control">
						<option value="select">-Select Category-</option>
						{catdata.map((m) => (
							<option key={m._id} value={m._id}>{m.catname}</option>
						))}
					</select>
				</div>
				<div className="form-group"><label>Product Name</label><input type="text" id="txtpname" onChange={fun1} className="form-control" /></div>
				<div className="form-group"><label>Price</label><input type="text" id="txtprice" onChange={fun1} className="form-control" /></div>
				<div className="form-group"><label>Offer Price</label><input type="text" id="txtofferprice" onChange={fun1} className="form-control" /></div>
				<div className="form-group"><label>Pic</label><input type="file" id="txtpic" onChange={fun2} className="form-control" /></div>
				<div className="form-group"><label>Description</label><input type="text" id="txtdesc" onChange={fun1} className="form-control" /></div>
			</Modal>
		</div>
	);
};

export default AdminProduct;
