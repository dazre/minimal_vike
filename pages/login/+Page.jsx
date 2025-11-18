export {Page}

function Page() {

	function handleSubmit(e) {
		e.preventDefault();
		const formData = new FormData(e.target);

		if (e.target.checkValidity()) {

		}
		e.target.classList.add('was-validated');
	}

	return (
		<>

			<h1>Login</h1>
			<form className="row g-3 needs-validation" noValidate onSubmit={handleSubmit}>
				<div className="mb-3">
					<label htmlFor="id_email" className="form-label">Email</label>
					<input type="email" name="email" className="form-control" id="id_email" aria-describedby="emailHelp" required />
					<div className="invalid-feedback">
						Incorrect email address
					</div>
				</div>
				<div className="mb-3">
					<label htmlFor="id_password" className="form-label">Password</label>
					<input type="password" name="password" className="form-control" id="id_password" minLength="8" maxLength="32" pattern="[0-9a-zA-Z\-_!@#$%&:;\.,]{8,32}" required />
					<div className="invalid-feedback">
						Password length should be from 8 to 32 letters: 0-9 a-z A-Z - _ ! @ # $ % & : ; . ,
					</div>
				</div>
				<div className="mb-3 form-check">
					<input className="form-check-input" type="checkbox" name="remember_me" id="id_remember_me" />
					<label className="form-check-label" htmlFor="id_remember_me">
						Remember me
					</label>
				</div>
				<button type="submit" className="btn btn-primary">Submit form</button>
			</form>
		</>
	)
}
