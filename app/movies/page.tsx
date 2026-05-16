import axios from 'axios'
import SearchMovies from './SearchMovies'

const API_KEY = 'f1def80d'

interface Movie {
    imdbID: string
    Title: string
    Year: string
    Poster: string
    Type: string
}

async function getPopularMovies(): Promise<Movie[]> {
    const searches = ['marvel', 'batman', 'harry potter']
    const results: Movie[] = []

    for (const term of searches) {
        const response = await axios.get(
            `https://www.omdbapi.com/?apikey=${API_KEY}&s=${term}`
        )
        if (response.data.Search) {
            results.push(...response.data.Search.slice(0, 4))
        }
    }

    return results
}

export default async function MoviesPage() {
    const popularMovies = await getPopularMovies()

    return (
        <div className="min-h-screen" style={{ background: '#0a0f1e' }}>

            {/* Estilos globales para hover */}
            <style>{`
        .movie-card {
          background: #0d1628;
          border: 1px solid #1e3a5f;
          border-radius: 12px;
          overflow: hidden;
          transition: transform 0.2s, border-color 0.2s, box-shadow 0.2s;
        }
        .movie-card:hover {
          transform: translateY(-5px);
          border-color: #38bdf8;
          box-shadow: 0 8px 30px rgba(56,189,248,0.15);
        }
      `}</style>

            {/* Header */}
            <div style={{ borderBottom: '1px solid #1e3a5f' }} className="px-8 py-8 text-center">
                <div className="flex items-center justify-center gap-3 mb-2">
                    <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#38bdf8', boxShadow: '0 0 10px #38bdf8' }}></div>
                    <h1 style={{ fontFamily: 'Georgia, serif', fontSize: '2.2rem', color: '#e0f2fe', letterSpacing: '0.05em', fontWeight: 300 }}>
                        Galería de Películas y Series
                    </h1>
                    <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#38bdf8', boxShadow: '0 0 10px #38bdf8' }}></div>
                </div>
                <p style={{ color: '#64748b', fontSize: '0.85rem', letterSpacing: '0.15em', textTransform: 'uppercase' }}>
                    Explora · Descubre · Busca
                </p>
            </div>

            <div className="max-w-7xl mx-auto px-6 py-10">

                {/* Badge SSR */}
                <div className="flex items-center gap-3 mb-6">
                    <span style={{
                        background: 'rgba(16, 185, 129, 0.08)',
                        border: '1px solid rgba(16, 185, 129, 0.3)',
                        color: '#34d399',
                        fontSize: '0.7rem',
                        padding: '4px 12px',
                        borderRadius: 999,
                        letterSpacing: '0.12em',
                        textTransform: 'uppercase'
                    }}>
                        ● SSR — Servidor
                    </span>
                    <h2 style={{ color: '#bae6fd', fontSize: '1.1rem', fontWeight: 500 }}>
                        Películas Populares
                    </h2>
                </div>

                {/* Grid de populares */}
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4 mb-16">
                    {popularMovies.map((movie) => (
                        <div key={movie.imdbID} className="movie-card">
                            <img
                                src={movie.Poster !== 'N/A' ? movie.Poster : 'https://via.placeholder.com/200x280?text=Sin+Poster'}
                                alt={movie.Title}
                                style={{ width: '100%', height: 200, objectFit: 'cover' }}
                            />
                            <div style={{ padding: '10px 12px' }}>
                                <p
                                    className="line-clamp-2"
                                    style={{ color: '#e0f2fe', fontSize: '0.75rem', fontWeight: 600, lineHeight: 1.4, marginBottom: 4 }}
                                >
                                    {movie.Title}
                                </p>
                                <p style={{ color: '#475569', fontSize: '0.7rem' }}>{movie.Year}</p>
                                <span style={{
                                    display: 'inline-block',
                                    marginTop: 6,
                                    background: 'rgba(56, 189, 248, 0.1)',
                                    color: '#7dd3fc',
                                    fontSize: '0.65rem',
                                    padding: '2px 8px',
                                    borderRadius: 999,
                                    textTransform: 'capitalize'
                                }}>
                                    {movie.Type}
                                </span>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Divider */}
                <div style={{ borderTop: '1px solid #1e3a5f', marginBottom: 40 }}></div>

                {/* Badge CSR */}
                <div className="flex items-center gap-3 mb-6">
                    <span style={{
                        background: 'rgba(56, 189, 248, 0.08)',
                        border: '1px solid rgba(56, 189, 248, 0.3)',
                        color: '#38bdf8',
                        fontSize: '0.7rem',
                        padding: '4px 12px',
                        borderRadius: 999,
                        letterSpacing: '0.12em',
                        textTransform: 'uppercase'
                    }}>
                        ● CSR — Cliente
                    </span>
                    <h2 style={{ color: '#bae6fd', fontSize: '1.1rem', fontWeight: 500 }}>
                        Buscar Película o Serie
                    </h2>
                </div>

                <SearchMovies />
            </div>
        </div>
    )
}