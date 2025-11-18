export { config }

import vikeReact from 'vike-react/config'
import { Layout } from './Layout'

const config = {
	title: "New Project",

	description: 'We deliver payload to space',

	// https://vike.dev/Layout
	Layout: Layout,

	// https://vike.dev/extends
	extends: vikeReact,
	prerender: true
}