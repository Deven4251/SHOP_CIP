import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Sidebar, { AdminHeader } from '../../components/layout/Sidebar';
import Modal from '../../components/common/Modal';
import { getAdminProfile } from '../../services/authService';
import { getOrders, getOrderDetails } from '../../services/orderService';
import { getImageUrl } from '../../utils/api';
import { useAuth } from '../../context/AuthContext';

const AdminDashboard = () => {
	const [un, setUn] = useState('Admin');
	const [odata, setOdata] = useState([]);
	const [odetails, setOdetails] = useState([]);
	const jump = useNavigate();
	const { isAdminLoggedIn } = useAuth();

	useEffect(() => {
		if (isAdminLoggedIn) {
			getprofile();
			loadorder();
		} else {
			jump('/admin');
		}
	}, [isAdminLoggedIn, jump]);

	const loaddetails = async (orderNo) => {
		const data = await getOrderDetails(orderNo);
		setOdetails(data);
	};

	const loadorder = async () => {
		const data = await getOrders();
		setOdata(data);
	};

	const getprofile = async () => {
		const data = await getAdminProfile();
		if (data[0]) setUn(data[0].username);
	};

	return (
		<div className="container-fluid">
			<div className="row">
				<div className="col-md-2 bg-dark text-light"><Sidebar /></div>
				<div className="col-md-10 bg-light">
					<AdminHeader usname={un} />
					<table className="table table-bordered">
						<thead>
							<tr>
								<th>OrderNo</th><th>Name</th><th>Mobile</th><th>Order Date</th>
								<th>Amount</th><th>Address</th><th>Status</th><th>Action</th>
							</tr>
						</thead>
						<tbody>
							{odata.map((x) => (
								<tr key={x._id}>
									<td>{x.orderno}</td><td>{x.name}</td><td>{x.mobile}</td><td>{x.orderdate}</td>
									<td>{x.amount}</td><td>{x.address}</td><td>{x.orderstatus}</td>
									<td>
										<button className="btn btn-info" onClick={() => loaddetails(x.orderno)} data-bs-toggle="modal" data-bs-target="#orderModal">
											View Details
										</button>
									</td>
								</tr>
							))}
						</tbody>
					</table>
				</div>
			</div>
			<Modal id="orderModal" title="Order Details">
				<table className="table table-stripped">
					<thead>
						<tr><th className="bg-danger">Product Name</th><th>Price</th><th>Qty</th><th>PIC</th></tr>
					</thead>
					<tbody>
						{odetails.map((x) => (
							<tr key={x._id}>
								<td>{x.pname}</td><td>{x.price}</td><td>{x.qty}</td>
								<td><img style={{ width: '70px' }} src={getImageUrl(x.pic)} alt={x.pname} /></td>
							</tr>
						))}
					</tbody>
				</table>
			</Modal>
		</div>
	);
};

export default AdminDashboard;
