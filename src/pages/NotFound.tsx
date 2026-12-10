import { Link } from 'react-router-dom'
import Seo from '../components/Seo'
export default function NotFound() { return <section className="container section small"><Seo title="Página no encontrada" description="La página solicitada no existe en Ritmo Andino." /><h1>Página no encontrada</h1><p>Revisa la dirección o vuelve al inicio.</p><Link to="/" className="button">Volver al inicio</Link></section> }
