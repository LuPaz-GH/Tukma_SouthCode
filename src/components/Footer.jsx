import { Container } from 'react-bootstrap'
import { useIdioma } from '../idioma.jsx'

export default function Footer() {
  const { t } = useIdioma()
  return (
    <footer className="tk-footer py-4">
      <Container className="d-flex flex-column flex-md-row justify-content-between align-items-center gap-2">
        <span><span className="tk-brand text-lima">TUKMA_</span> <span className="tk-brand text-violeta">{'{south code}'}</span> © {new Date().getFullYear()}</span>
        <span className="small tk-code">{t.footer}</span>
      </Container>
    </footer>
  )
}
