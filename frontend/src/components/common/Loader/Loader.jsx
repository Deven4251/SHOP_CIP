const Loader = ({ message = 'Loading...' }) => (
	<div className="text-center p-4">
		<div className="spinner-border text-primary" role="status">
			<span className="visually-hidden">{message}</span>
		</div>
	</div>
);

export default Loader;
