import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../../context/AuthContext';

export const AdminHeader = ({ usname = 'Admin' }) => {
	const { logoutAdmin } = useAuth();
	const jump = useNavigate();

	const handleLogout = () => {
		logoutAdmin();
		jump('/admin');
	};

	return (
		<div className="row bg-dark text-light">
			<div className="col-md-10">Welcome : {usname}</div>
			<div className="col-md-2 text-end">
				<div className="dropdown">
					<button type="button" className="btn btn-primary dropdown-toggle" data-bs-toggle="dropdown">
						Account
					</button>
					<ul className="dropdown-menu">
						<li><a className="dropdown-item" href="#">Change Password</a></li>
						<li><a className="dropdown-item" href="#" onClick={handleLogout}>Logout</a></li>
					</ul>
				</div>
			</div>
		</div>
	);
};

const Sidebar = () => (
	<>
		<h3 className="text-center"><Link to="/admin">Dashboard</Link></h3>
		<h6 className="text-center">E-Shop</h6>
		<hr />
		<div id="accordion">
			<div className="card">
				<div className="card-header">
					<a className="btn text-light" data-bs-toggle="collapse" href="#m1">
						Master Entry
					</a>
				</div>
				<div id="m1" className="collapse show" data-bs-parent="#accordion">
					<div className="card-body">
						<ul>
							<li><Link to="/category">Category</Link></li>
							<li><Link to="/adminproduct">product</Link></li>
						</ul>
					</div>
				</div>
			</div>
			<div className="card">
				<div className="card-header">
					<a className="btn text-light" data-bs-toggle="collapse" href="#m2">
						View Order
					</a>
				</div>
				<div id="m2" className="collapse show" data-bs-parent="#accordion">
					<div className="card-body">
						<Link to="/dashboard">Track order</Link>
					</div>
				</div>
			</div>
		</div>
	</>
);

export default Sidebar;
