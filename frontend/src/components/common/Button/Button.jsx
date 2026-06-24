const Button = ({ children, className = 'btn btn-primary', type = 'button', onClick, ...props }) => (
	<button type={type} className={className} onClick={onClick} {...props}>
		{children}
	</button>
);

export default Button;
