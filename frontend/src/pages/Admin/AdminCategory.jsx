import { useEffect, useState } from 'react';
import Sidebar, { AdminHeader } from '../../components/layout/Sidebar';
import Modal from '../../components/common/Modal';
import Button from '../../components/common/Button';
import Input from '../../components/common/Input';
import {
	getCategories, createCategory, updateCategory, deleteCategory, getCategoryById,
} from '../../services/productService';

const AdminCategory = () => {
	const [frm, setFrm] = useState({ txtcatname: '', edtcatname: '', editcid: '' });
	const [cdata, setCdata] = useState([]);

	useEffect(() => { loadrecord(); }, []);

	const fun1 = (e) => setFrm({ ...frm, [e.target.id]: e.target.value });

	const loadrecord = async () => {
		const data = await getCategories();
		setCdata(data);
	};

	const saverecord = async () => {
		if (frm.txtcatname.trim() === '') return alert('Please enter category name');
		const data = await createCategory(frm.txtcatname);
		alert(data.msg);
		loadrecord();
	};

	const updaterecord = async () => {
		const data = await updateCategory(frm.editcid, frm.edtcatname);
		alert(data.msg);
		loadrecord();
	};

	const deleterecord = async (id) => {
		if (!window.confirm('Want to Delete')) return;
		const data = await deleteCategory(id);
		alert(data.msg);
		loadrecord();
	};

	const loadsinglerecord = async (id) => {
		const data = await getCategoryById(id);
		setFrm({ ...frm, edtcatname: data.catname, editcid: id });
	};

	return (
		<div className="container-fluid">
			<div className="row">
				<div className="col-md-2 bg-dark text-light"><Sidebar /></div>
				<div className="col-md-10 bg-dark text-light">
					<AdminHeader />
					<div className="text-end">
						<Button className="btn btn-primary mt-3 mb-3" data-bs-toggle="modal" data-bs-target="#addCategoryModal">Add New Category</Button>
					</div>
					<table className="table table-stripped">
						<thead><tr><th>Category Name</th><th>Action</th></tr></thead>
						<tbody>
							{cdata.map((x) => (
								<tr key={x._id}>
									<td>{x.catname}</td>
									<td>
										<Button className="btn btn-warning" onClick={() => loadsinglerecord(x._id)} data-bs-toggle="modal" data-bs-target="#editCategoryModal">Edit</Button>
										&nbsp;
										<Button className="btn btn-danger" onClick={() => deleterecord(x._id)}>Delete</Button>
									</td>
								</tr>
							))}
						</tbody>
					</table>
				</div>
			</div>

			<Modal id="addCategoryModal" title="Add New Category" footer={<Button className="btn btn-danger" onClick={saverecord}>Save</Button>}>
				<Input label="Category Name" id="txtcatname" onChange={fun1} />
			</Modal>

			<Modal id="editCategoryModal" title="Update Category" footer={<Button className="btn btn-danger" onClick={updaterecord}>Update</Button>}>
				<Input label="Category Name" id="edtcatname" value={frm.edtcatname} onChange={fun1} />
			</Modal>
		</div>
	);
};

export default AdminCategory;
