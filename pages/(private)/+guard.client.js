
export {guard}

async function guard(pageContext) {
	console.log('guard');
	if (!pageContext.user) {
		// throw redirect("/login")
	}
}