'use client'
import { useState, useEffect } from 'react'
import axios from 'axios'

const API_KEY = 'f1def80d'

interface Movie {
    imdbID: string
    Title: string
    Year: string
    Poster: string
    Type: string
}

interface MovieDetail {
    Title: string
    Year: string
    Rated: string
    Released: string
    Runtime: string
    Genre: string
    Director: string
    Writer: string
    Actors: string
    Plot: string
    Poster: string
    imdbRating: string
    imdbVotes: string
    Type: string
    Language: string
    Country: string
    Awards: string
    BoxOffice: string
    Production: string
}

const cardStyle = {
    background: '#0d1628',
    border: '1px solid #1e3a5f',
    borderRadius: 12,
    overflow: 'hidden' as const,
    cursor: 'pointer',
    transition: 'transform 0.2s, border-color 0.2s, box-shadow 0.2s',
}

export default function SearchMovies() {
    const [query, setQuery] = useState('')
    const [results, setResults] = useState<Movie[]>([])
    const [loading, setLoading] = useState(false)
    const [selectedMovie, setSelectedMovie] = useState<MovieDetail | null>(null)
    const [loadingDetail, setLoadingDetail] = useState(false)
    const [error, setError] = useState('')
    const [searched, setSearched] = useState(false)

    const doSearch = async (term: string) => {
        if (term.trim().length < 2) return
        setLoading(true)
        setError('')
        setSearched(true)
        try {
            const response = await axios.get(
                `https://www.omdbapi.com/?apikey=${API_KEY}&s=${term}`
            )
            if (response.data.Search) {
                setResults(response.data.Search)
            } else {
                setResults([])
                setError('No se encontraron resultados para "' + term + '".')
            }
        } catch {
            setError('Error al buscar. Intenta de nuevo.')
        } finally {
            setLoading(false)
        }
    }

    const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'Enter') doSearch(query)
    }

    const openDetail = async (id: string) => {
        setLoadingDetail(true)
        setSelectedMovie(null)
        try {
            const response = await axios.get(
                `https://www.omdbapi.com/?apikey=${API_KEY}&i=${id}`
            )
            setSelectedMovie(response.data)
        } catch {
            setError('Error al cargar el detalle.')
        } finally {
            setLoadingDetail(false)
        }
    }

    const closeModal = () => setSelectedMovie(null)

    return (
        <div>
            {/* Barra de búsqueda */}
            <div style={{ display: 'flex', gap: 12, marginBottom: 28 }}>
                <div style={{ position: 'relative', flex: 1 }}>
                    <span style={{
                        position: 'absolute', left: 16, top: '50%', transform: 'translateY(-50%)',
                        color: '#475569', fontSize: '1.1rem', pointerEvents: 'none'
                    }}>🔍</span>
                    <input
                        type="text"
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        onKeyDown={handleKeyDown}
                        placeholder="Escribe un título... (ej: Inception, Breaking Bad)"
                        style={{
                            width: '100%',
                            background: '#0d1628',
                            border: '1px solid #1e3a5f',
                            borderRadius: 10,
                            color: '#e0f2fe',
                            fontSize: '0.95rem',
                            padding: '14px 16px 14px 46px',
                            outline: 'none',
                            boxSizing: 'border-box',
                            transition: 'border-color 0.2s',
                        }}
                        onFocus={e => (e.target.style.borderColor = '#38bdf8')}
                        onBlur={e => (e.target.style.borderColor = '#1e3a5f')}
                    />
                </div>
                <button
                    onClick={() => doSearch(query)}
                    disabled={loading}
                    style={{
                        background: loading ? '#1e3a5f' : 'linear-gradient(135deg, #0369a1, #38bdf8)',
                        color: '#fff',
                        border: 'none',
                        borderRadius: 10,
                        padding: '14px 28px',
                        fontSize: '0.9rem',
                        fontWeight: 600,
                        cursor: loading ? 'not-allowed' : 'pointer',
                        letterSpacing: '0.05em',
                        transition: 'opacity 0.2s',
                        whiteSpace: 'nowrap',
                        minWidth: 120,
                    }}
                >
                    {loading ? (
                        <span style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                            <span style={{
                                display: 'inline-block', width: 16, height: 16,
                                border: '2px solid #ffffff44', borderTopColor: '#fff',
                                borderRadius: '50%', animation: 'spin 0.7s linear infinite'
                            }}></span>
                            Buscando
                        </span>
                    ) : 'Buscar'}
                </button>
            </div>

            <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>

            {/* Error */}
            {error && (
                <div style={{
                    background: 'rgba(239,68,68,0.08)', border: '1px solid rgba(239,68,68,0.2)',
                    color: '#fca5a5', borderRadius: 10, padding: '12px 16px',
                    marginBottom: 20, fontSize: '0.85rem'
                }}>
                    {error}
                </div>
            )}

            {/* Resultados */}
            {results.length > 0 && (
                <>
                    <p style={{ color: '#475569', fontSize: '0.8rem', marginBottom: 16, letterSpacing: '0.05em' }}>
                        {results.length} resultado{results.length !== 1 ? 's' : ''} encontrado{results.length !== 1 ? 's' : ''} · Haz clic en una tarjeta para ver el detalle
                    </p>
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                        {results.map((movie) => (
                            <div
                                key={movie.imdbID}
                                style={cardStyle}
                                onClick={() => openDetail(movie.imdbID)}
                                onMouseEnter={e => {
                                    (e.currentTarget as HTMLElement).style.transform = 'translateY(-5px)'
                                        ; (e.currentTarget as HTMLElement).style.borderColor = '#38bdf8'
                                        ; (e.currentTarget as HTMLElement).style.boxShadow = '0 8px 30px rgba(56,189,248,0.15)'
                                }}
                                onMouseLeave={e => {
                                    (e.currentTarget as HTMLElement).style.transform = 'translateY(0)'
                                        ; (e.currentTarget as HTMLElement).style.borderColor = '#1e3a5f'
                                        ; (e.currentTarget as HTMLElement).style.boxShadow = 'none'
                                }}
                            >
                                <img
                                    src={movie.Poster !== 'N/A' ? movie.Poster : 'https://via.placeholder.com/200x280?text=Sin+Poster'}
                                    alt={movie.Title}
                                    style={{ width: '100%', height: 210, objectFit: 'cover' }}
                                />
                                <div style={{ padding: '10px 12px' }}>
                                    <p style={{ color: '#e0f2fe', fontSize: '0.75rem', fontWeight: 600, lineHeight: 1.4, marginBottom: 4 }}
                                        className="line-clamp-2">
                                        {movie.Title}
                                    </p>
                                    <p style={{ color: '#475569', fontSize: '0.7rem' }}>{movie.Year}</p>
                                    <span style={{
                                        display: 'inline-block', marginTop: 6,
                                        background: 'rgba(56,189,248,0.1)', color: '#7dd3fc',
                                        fontSize: '0.65rem', padding: '2px 8px', borderRadius: 999, textTransform: 'capitalize'
                                    }}>
                                        {movie.Type}
                                    </span>
                                </div>
                            </div>
                        ))}
                    </div>
                </>
            )}

            {/* Sin resultados */}
            {searched && !loading && results.length === 0 && !error && (
                <div style={{ textAlign: 'center', padding: '60px 0', color: '#334155' }}>
                    <p style={{ fontSize: '2.5rem' }}>🎬</p>
                    <p style={{ fontSize: '0.9rem', marginTop: 8 }}>No se encontraron resultados</p>
                </div>
            )}

            {/* MODAL */}
            {(selectedMovie || loadingDetail) && (
                <div
                    onClick={closeModal}
                    style={{
                        position: 'fixed', inset: 0,
                        background: 'rgba(5, 10, 20, 0.92)',
                        backdropFilter: 'blur(6px)',
                        zIndex: 50,
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        padding: 20,
                    }}
                >
                    <div
                        onClick={e => e.stopPropagation()}
                        style={{
                            background: '#0d1628',
                            border: '1px solid #1e3a5f',
                            borderRadius: 18,
                            maxWidth: 680,
                            width: '100%',
                            maxHeight: '90vh',
                            overflowY: 'auto',
                            boxShadow: '0 30px 80px rgba(0,0,0,0.7)',
                        }}
                    >
                        {loadingDetail ? (
                            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 80 }}>
                                <div style={{
                                    width: 48, height: 48, borderRadius: '50%',
                                    border: '3px solid #1e3a5f', borderTopColor: '#38bdf8',
                                    animation: 'spin 0.8s linear infinite'
                                }}></div>
                            </div>
                        ) : selectedMovie ? (
                            <>
                                {/* Imagen + overlay */}
                                <div style={{ position: 'relative' }}>
                                    <img
                                        src={selectedMovie.Poster !== 'N/A' ? selectedMovie.Poster : 'https://via.placeholder.com/680x300?text=Sin+Imagen'}
                                        alt={selectedMovie.Title}
                                        style={{ width: '100%', height: 280, objectFit: 'cover', borderRadius: '18px 18px 0 0' }}
                                    />
                                    <div style={{
                                        position: 'absolute', inset: 0,
                                        background: 'linear-gradient(to top, #0d1628 20%, transparent 70%)',
                                        borderRadius: '18px 18px 0 0'
                                    }}></div>

                                    {/* Botón cerrar */}
                                    <button
                                        onClick={closeModal}
                                        style={{
                                            position: 'absolute', top: 14, right: 14,
                                            background: 'rgba(0,0,0,0.6)', border: '1px solid #1e3a5f',
                                            color: '#94a3b8', width: 34, height: 34, borderRadius: '50%',
                                            fontSize: '1rem', cursor: 'pointer', display: 'flex',
                                            alignItems: 'center', justifyContent: 'center',
                                        }}
                                    >✕</button>

                                    {/* Título sobre imagen */}
                                    <div style={{ position: 'absolute', bottom: 20, left: 24, right: 24 }}>
                                        <h2 style={{ color: '#e0f2fe', fontSize: '1.6rem', fontWeight: 700, lineHeight: 1.2, marginBottom: 10 }}>
                                            {selectedMovie.Title}
                                        </h2>
                                        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                                            {selectedMovie.imdbRating !== 'N/A' && (
                                                <span style={{ background: '#854d0e', color: '#fde68a', fontSize: '0.72rem', fontWeight: 700, padding: '3px 10px', borderRadius: 999 }}>
                                                    ⭐ {selectedMovie.imdbRating} / 10
                                                </span>
                                            )}
                                            <span style={{ background: 'rgba(56,189,248,0.15)', color: '#7dd3fc', fontSize: '0.72rem', padding: '3px 10px', borderRadius: 999, border: '1px solid rgba(56,189,248,0.2)' }}>
                                                {selectedMovie.Year}
                                            </span>
                                            <span style={{ background: 'rgba(99,102,241,0.15)', color: '#a5b4fc', fontSize: '0.72rem', padding: '3px 10px', borderRadius: 999, textTransform: 'capitalize' }}>
                                                {selectedMovie.Type}
                                            </span>
                                            {selectedMovie.Runtime !== 'N/A' && (
                                                <span style={{ background: 'rgba(255,255,255,0.05)', color: '#94a3b8', fontSize: '0.72rem', padding: '3px 10px', borderRadius: 999 }}>
                                                    🕐 {selectedMovie.Runtime}
                                                </span>
                                            )}
                                            {selectedMovie.Rated !== 'N/A' && (
                                                <span style={{ background: 'rgba(255,255,255,0.05)', color: '#94a3b8', fontSize: '0.72rem', padding: '3px 10px', borderRadius: 999 }}>
                                                    {selectedMovie.Rated}
                                                </span>
                                            )}
                                        </div>
                                    </div>
                                </div>

                                {/* Contenido */}
                                <div style={{ padding: '20px 24px 28px' }}>

                                    {/* Género */}
                                    {selectedMovie.Genre !== 'N/A' && (
                                        <div style={{ marginBottom: 16, display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                                            {selectedMovie.Genre.split(', ').map(g => (
                                                <span key={g} style={{
                                                    background: 'rgba(16,185,129,0.08)', color: '#6ee7b7',
                                                    border: '1px solid rgba(16,185,129,0.2)',
                                                    fontSize: '0.7rem', padding: '3px 10px', borderRadius: 999
                                                }}>{g}</span>
                                            ))}
                                        </div>
                                    )}

                                    {/* Sinopsis */}
                                    <div style={{
                                        background: 'rgba(56,189,248,0.04)', border: '1px solid rgba(56,189,248,0.1)',
                                        borderRadius: 10, padding: '14px 16px', marginBottom: 20
                                    }}>
                                        <p style={{ color: '#64748b', fontSize: '0.7rem', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 8 }}>
                                            📖 Sinopsis
                                        </p>
                                        <p style={{ color: '#bae6fd', fontSize: '0.88rem', lineHeight: 1.7 }}>
                                            {selectedMovie.Plot !== 'N/A' ? selectedMovie.Plot : 'Sinopsis no disponible.'}
                                        </p>
                                    </div>

                                    {/* Grid de datos */}
                                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                                        {[
                                            { icon: '🎬', label: 'Director', value: selectedMovie.Director },
                                            { icon: '✍️', label: 'Escritor', value: selectedMovie.Writer },
                                            { icon: '🌟', label: 'Actores', value: selectedMovie.Actors },
                                            { icon: '🌍', label: 'País', value: selectedMovie.Country },
                                            { icon: '🗣️', label: 'Idioma', value: selectedMovie.Language },
                                            { icon: '📅', label: 'Estreno', value: selectedMovie.Released },
                                            { icon: '🏆', label: 'Premios', value: selectedMovie.Awards },
                                            { icon: '🗳️', label: 'Votos IMDb', value: selectedMovie.imdbVotes },
                                            ...(selectedMovie.BoxOffice && selectedMovie.BoxOffice !== 'N/A'
                                                ? [{ icon: '💰', label: 'Taquilla', value: selectedMovie.BoxOffice }] : []),
                                        ]
                                            .filter(item => item.value && item.value !== 'N/A')
                                            .map(({ icon, label, value }) => (
                                                <div key={label} style={{
                                                    background: 'rgba(255,255,255,0.03)',
                                                    border: '1px solid #1e3a5f',
                                                    borderRadius: 8, padding: '10px 14px'
                                                }}>
                                                    <p style={{ color: '#334155', fontSize: '0.65rem', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 4 }}>
                                                        {icon} {label}
                                                    </p>
                                                    <p style={{ color: '#94a3b8', fontSize: '0.78rem', lineHeight: 1.4 }}>{value}</p>
                                                </div>
                                            ))}
                                    </div>
                                </div>
                            </>
                        ) : null}
                    </div>
                </div>
            )}
        </div>
    )
}