import {Link} from "../components/Link.jsx";
export { Layout }
import "./main.css"
import React from 'react'

function Layout({ children }) {
	return (
		<PageLayout>
			<NavBar />
			<Content>{children}</Content>
		</PageLayout>
	)
}

function PageLayout({ children }) {
	return (
		<div>
			{children}
		</div>
	)
}

function Content({ children }) {
	return (
		<div className="container-lg">
			{children}
		</div>
	)
}


const pages = {
	main: [
		{name: "Home", href: "/"},
		{name: "Profile", href: "/profile"}
	]
}


function NavLinks() {

	const main = pages.main.map(page =>
		<Link href={page.href} className="nav-link" key={page.name}>{page.name}</Link>
	)


	return (
		<>
			<div className="navbar-nav col-4 justify-content-center">
				{main}
			</div>
			<div className="navbar-nav col-4 justify-content-end">
				<Link href="/login" className="nav-link">Login</Link>
			</div>
		</>
	)
}

function NavBar() {
	return (
		<nav className="navbar sticky-top navbar-expand-lg" style={{backgroundColor: "#e3f2fd"}} data-bs-theme="light">
			<div className="container-fluid row">
				<div className="col-4">
					<a className="navbar-brand" href="#">New Project</a>
				</div>

				<button className="navbar-toggler" type="button" data-bs-toggle="collapse"
						data-bs-target="#navbarNavAltMarkup" aria-controls="navbarNavAltMarkup"
						aria-expanded="false" aria-label="Toggle navigation">
					<span className="navbar-toggler-icon"></span>
				</button>

				<div className="collapse navbar-collapse" id="navbarNavAltMarkup">
					<NavLinks />
				</div>
			</div>
		</nav>
	)
}