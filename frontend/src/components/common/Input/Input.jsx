const Input = ({ label, id, type = 'text', value, onChange, className = 'form-control', placeholder, ...props }) => (
	<div className="form-group">
		{label && <label htmlFor={id}>{label}</label>}
		<input
			type={type}
			id={id}
			value={value}
			onChange={onChange}
			className={className}
			placeholder={placeholder}
			{...props}
		/>
	</div>
);

export default Input;
