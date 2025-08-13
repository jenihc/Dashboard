import { Link } from 'react-router-dom'

export default function Navbar() {
  return (
    <nav style={{
      padding: '15px 20px', 
      backgroundColor: '#111',
      display: 'flex',
      gap: '20px',
      boxShadow: '0 4px 8px rgba(0, 0, 0, 0.3)' 
    }}>
      <Link
        to="/"
        style={{
          color: '#fff',
          textDecoration: 'none',
          fontWeight: 'bold',
          fontSize: '18px' 
        }}
        onMouseOver={(e) => e.target.style.color = '#ccc'}
        onMouseOut={(e) => e.target.style.color = '#fff'}
      >
        Home
      </Link>
      
      <Link
        to="/comodos"
        style={{
          color: '#fff',
          textDecoration: 'none',
          fontWeight: 'bold',
          fontSize: '18px'
        }}
        onMouseOver={(e) => e.target.style.color = '#ccc'}
        onMouseOut={(e) => e.target.style.color = '#fff'}
      >
        Comodos
      </Link>

      <Link
        to="/sala_de_estar"
        style={{
          color: '#fff',
          textDecoration: 'none',
          fontWeight: 'bold',
          fontSize: '18px'
        }}
        onMouseOver={(e) => e.target.style.color = '#ccc'}
        onMouseOut={(e) => e.target.style.color = '#fff'}
      >
        Sala de Estar
      </Link>

      <Link
        to="/cozinha"
        style={{
          color: '#fff',
          textDecoration: 'none',
          fontWeight: 'bold',
          fontSize: '18px'
        }}
        onMouseOver={(e) => e.target.style.color = '#ccc'}
        onMouseOut={(e) => e.target.style.color = '#fff'}
      >
        Cozinha
      </Link>

      <Link
        to="/sala_de_estar"
        style={{
          color: '#fff',
          textDecoration: 'none',
          fontWeight: 'bold',
          fontSize: '18px'
        }}
        onMouseOver={(e) => e.target.style.color = '#ccc'}
        onMouseOut={(e) => e.target.style.color = '#fff'}
      >
        Sala de Estar
      </Link>

      <Link
        to="/quarto_de_casal"
        style={{
          color: '#fff',
          textDecoration: 'none',
          fontWeight: 'bold',
          fontSize: '18px'
        }}
        onMouseOver={(e) => e.target.style.color = '#ccc'}
        onMouseOut={(e) => e.target.style.color = '#fff'}
      >
        Quarto de Casal
      </Link>

      <Link
        to="/banheiro_da_suite"
        style={{
          color: '#fff',
          textDecoration: 'none',
          fontWeight: 'bold',
          fontSize: '18px'
        }}
        onMouseOver={(e) => e.target.style.color = '#ccc'}
        onMouseOut={(e) => e.target.style.color = '#fff'}
      >
        Banheiro da Suíte
      </Link>
    </nav>
  )
}
