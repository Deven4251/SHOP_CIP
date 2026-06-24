import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { adminLogin } from '../../services/authService';
import '../../styles/style.css';

const AdminLogin = () => {
	const [frm, setFrm] = useState({ txtuname: '', txtpsw: '' });
	const jump = useNavigate();

	const fun1 = (e) => setFrm({ ...frm, [e.target.id]: e.target.value });

	const validate = async () => {
		const data = await adminLogin(frm.txtuname, frm.txtpsw);
		if (data.msg === 'Valid Users') {
			jump('/dashboard');
		} else {
			alert(data.msg);
		}
	};

	return (
		<div className="container padd">
			<div className="row mt-5 ms-5">
				<div className="col-md-4 bg-dark text-light text-center">
					<h1><a href="/" className="anchr">E-Shop</a></h1>
					<h4>Login Panel</h4>
				</div>
				<div className="col-md-4" style={{ boxShadow: '5px 5px 5px black' }}>
					<div className="form-group">
						<label>User Name</label>
						<input type="text" id="txtuname" onChange={fun1} className="form-control" />
					</div>
					<div className="form-group">
						<label>Password</label>
						<input type="password" id="txtpsw" onChange={fun1} className="form-control" />
					</div>
					<div className="form-group"><br />
						<button type="button" onClick={validate} className="btn btn-dark text-light mb-2">Login</button>
					</div>
				</div>
			</div>
		</div>
	);
};

export default AdminLogin;
