import { useState, useEffect } from "react";
import axios from 'axios';

function Trenda() {
    const [movies, setMovies] = useState([]);
    const [selectedMovie, setSelectedMovie] = useState(null);

    useEffect(() => {
        axios.get('https://api.themoviedb.org/3/movie/popular?api_key=5fc654f3e47d761d45692e7a0320376d')
            .then((response) => {
                const topTen = response.data.results
                    .sort((a, b) => b.vote_average - a.vote_average)
                    .slice(0, 10);
                setMovies(topTen);
            })
            .catch((error) => {
                console.log("Error fetching trending data:", error);
            });
    }, []);

    return (
        <div className="pt-10 pb-4">
            <div className="font-bold text-2xl mb-4">
                Trending Now
            </div>
            <div className='flex gap-30 overflow-x-auto pb-10 pt-5 overflow-y-visible [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]'>
                {movies.map((movie, index) => (
                    <button
                        key={movie.id}
                        onClick={() => setSelectedMovie(movie)}
                        className='relative flex-shrink-0 text-left focus:outline-none hover:scale-105 transition-transform duration-300 ease-out cursor-pointer group z-0'
                    >
                        {movie.poster_path ? (
                            <img
                                className='relative z-10 rounded-2xl w-55 h-90 object-cover shadow-lg group-hover:shadow-2xl'
                                src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                                alt={movie.title}
                            />
                        ) : (
                            <div className="relative z-10 w-40 h-56 rounded-2xl bg-gray-800 flex items-center justify-center text-gray-500 text-xs text-center p-2">
                                {movie.title}
                            </div>
                        )}
                        <div className='text-[10rem] font-black absolute bottom-[-25px] left-[-5px] leading-none text-black [-webkit-text-stroke:4px_rgba(255,255,255,0.8)] select-none z-20'>
                            {index + 1}
                        </div>
                    </button>
                ))}
            </div>

            {selectedMovie && (
                <div
                    className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4 transition-opacity duration-300"
                    onClick={() => setSelectedMovie(null)}
                >
                    <div
                        className="bg-[#181818] w-full max-w-2xl rounded-xl overflow-hidden shadow-2xl relative text-white"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <button
                            className="absolute top-4 right-4 bg-black/60 hover:bg-black/80 text-white rounded-full p-2 z-10 transition-colors"
                            onClick={() => setSelectedMovie(null)}
                        >
                            ✕
                        </button>

                        <div className="relative h-64 md:h-80 w-full">
                            <img
                                className="w-full h-full object-cover"
                                src={`https://image.tmdb.org/t/p/w1280${selectedMovie.backdrop_path || selectedMovie.poster_path}`}
                                alt={selectedMovie.title}
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-[#181818] to-transparent" />
                            <h2 className="absolute bottom-4 left-6 text-2xl md:text-4xl font-black tracking-wide pr-12">
                                {selectedMovie.title}
                            </h2>
                        </div>
                        <div className="p-6 md:p-8 space-y-4">
                            <span className="border border-2-gray p-1 bg-gray-900">
                                {selectedMovie.release_date.split('-')[0]}
                            </span>
                            
                        </div>
                        <div className="p-6 md:p-8 space-y-4">
                            {selectedMovie.overview}
                        </div>
                        <div className="pt-4">
                                <div className="flex items-center p-10">
                                    <button className="bg-red-600  p-5 px-8 font-bold text-2xl rounded hover:bg-red-700 transition">
                                        Get Started
                                    </button>
                                </div>
                            </div>
                    </div>
                </div>
            )}
        </div>
    );
}

export default Trenda;