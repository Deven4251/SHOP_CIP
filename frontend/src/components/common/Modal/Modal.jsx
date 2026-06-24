const Modal = ({ id, title, children, footer, size = '' }) => (
	<div className="modal" id={id}>
		<div className={`modal-dialog ${size}`}>
			<div className="modal-content">
				<div className="modal-header">
					<h4 className="modal-title text-danger">{title}</h4>
					<button type="button" className="btn-close" data-bs-dismiss="modal"></button>
				</div>
				<div className="modal-body text-dark">{children}</div>
				{footer && <div className="modal-footer">{footer}</div>}
			</div>
		</div>
	</div>
);

export default Modal;
