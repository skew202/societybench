import { render } from 'preact'
import './index.css'
import { App } from './app.tsx'
import './i18n' // Import i18n configuration

render(<App />, document.getElementById('app')!)
