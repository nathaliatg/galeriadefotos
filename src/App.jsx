import React, { useState, useEffect } from 'react';
import { Search, X, Maximize2 } from 'lucide-react';

const App = () => {
  const [busca, setBusca] = useState('');
  const [fotos, setFotos] = useState([]);
  const [fotoSelecionada, setFotoSelecionada] = useState(null);

  useEffect(() => {
    const dadosIniciais = [
      { id: 1, nome: 'Pico da Neblina', url: 'https://images.pexels.com/photos/417074/pexels-photo-417074.jpeg?auto=compress&cs=tinysrgb&w=800' },
      { id: 2, nome: 'Reflexo no Lago', url: 'https://images.pexels.com/photos/709552/pexels-photo-709552.jpeg?auto=compress&cs=tinysrgb&w=800' },
      { id: 3, nome: 'Vibe Tropical', url: 'https://images.pexels.com/photos/457882/pexels-photo-457882.jpeg?auto=compress&cs=tinysrgb&w=800' },
      { id: 4, nome: 'Metrópole Noturna', url: 'https://images.pexels.com/photos/1034662/pexels-photo-1034662.jpeg?auto=compress&cs=tinysrgb&w=800' },
      { id: 5, nome: 'Caminho das Árvores', url: 'https://images.pexels.com/photos/443446/pexels-photo-443446.jpeg?auto=compress&cs=tinysrgb&w=800' },
      { id: 6, nome: 'Queda d’Água', url: 'https://images.pexels.com/photos/358457/pexels-photo-358457.jpeg?auto=compress&cs=tinysrgb&w=800' },
      { id: 7, nome: 'Horizonte Infinito', url: 'https://images.pexels.com/photos/36717/amazing-animal-beautiful-beautifull.jpg?auto=compress&cs=tinysrgb&w=800' },
      { id: 8, nome: 'Outono na Estrada', url: 'https://images.pexels.com/photos/1563356/pexels-photo-1563356.jpeg?auto=compress&cs=tinysrgb&w=800' },
      { id: 9, nome: 'Geometria Urbana', url: 'https://images.pexels.com/photos/186077/pexels-photo-186077.jpeg?auto=compress&cs=tinysrgb&w=800' },
      { id: 10, nome: 'Lavanda em Flor', url: 'https://images.pexels.com/photos/1166209/pexels-photo-1166209.jpeg?auto=compress&cs=tinysrgb&w=800' },
      ];
    setFotos(dadosIniciais);
  }, []);

  const fotosFiltradas = fotos.filter(foto =>
    foto.nome.toLowerCase().includes(busca.toLowerCase())
  );

  return (
    <div className="min-h-screen flex flex-col bg-[#f3f4f6] text-slate-900 font-sans">
      
      {/* HEADER IMPACTANTE */}
      <header className="pt-20 pb-12 px-6">
        <div className="max-w-6xl mx-auto text-center">
          <h1 className="text-6xl md:text-8xl font-black uppercase tracking-tighter leading-none mb-4">
            Galeria de <br /> Fotos
          </h1>
          <p className="text-gray-500 uppercase tracking-[0.2em] text-sm">simples • visual • intuitivo</p>
        </div>
      </header>

      <main className="flex-grow container mx-auto px-6 max-w-6xl">
        
        {/* BARRA DE BUSCA MINIMALISTA */}
        <div className="flex justify-center mb-16">
          <div className="relative w-full max-w-2xl group">
            <input
              type="text"
              placeholder="Encontre sua inspiração..."
              className="w-full px-8 py-5 bg-white shadow-xl rounded-2xl focus:ring-4 focus:ring-gray-200 outline-none transition-all text-lg"
              value={busca}
              onChange={(e) => setBusca(e.target.value)}
            />
            <Search className="absolute right-6 top-1/2 -translate-y-1/2 text-gray-300 group-focus-within:text-black transition-colors" />
          </div>
        </div>

        {/* GRID ASSIMÉTRICO (Estilo Masonry via Colunas) */}
        {fotosFiltradas.length > 0 ? (
          <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6 mb-20">
            {fotosFiltradas.map((foto) => (
              <div 
                key={foto.id} 
                className="relative break-inside-avoid group cursor-pointer"
                onClick={() => setFotoSelecionada(foto)}
              >
                <div className="overflow-hidden rounded-2xl bg-gray-200">
                  <img
                    src={foto.url}
                    alt={foto.nome}
                    className="w-full h-auto object-cover transition-all duration-700 group-hover:scale-110 group-hover:brightness-75"
                  />
                  {/* Overlay com Ícone */}
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="bg-white/20 backdrop-blur-md p-4 rounded-full text-white">
                      <Maximize2 size={32} />
                    </div>
                  </div>
                </div>
                <div className="mt-3 px-2 text-center">
                  <p className="text-sm font-bold uppercase tracking-widest text-gray-400 group-hover:text-black transition-colors">
                    {foto.nome}
                  </p>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-32">
            <p className="text-2xl text-gray-500 font-light">Nenhuma foto encontrada para sua busca.</p>
          </div>
        )}
      </main>

      {/* FOOTER CLEAN */}
      <footer className="py-12 border-t border-gray-200 bg-white/50 backdrop-blur-sm text-center">
        <p className="text-xs uppercase tracking-[0.3em] text-gray-400 font-bold">
        © 2026 Galeria de Fotos. Todos os direitos reservados.
          <br />
        Desenvolvido por Nathalia Gonçalves.
        </p>
      </footer>

      {/* MODAL DE TELA CHEIA */}
      {fotoSelecionada && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/95 backdrop-blur-sm animate-in fade-in duration-300"
          onClick={() => setFotoSelecionada(null)}
        >
          <button className="absolute top-8 right-8 text-white hover:rotate-90 transition-transform duration-300">
            <X size={40} />
          </button>
          
          <div className="max-w-5xl w-full flex flex-col items-center animate-in zoom-in-95 duration-300">
            <img 
              src={fotoSelecionada.url} 
              alt={fotoSelecionada.nome}
              className="max-h-[80vh] w-auto rounded-lg shadow-2xl"
            />
            <h2 className="mt-6 text-white text-3xl font-black uppercase tracking-tighter">
              {fotoSelecionada.nome}
            </h2>
          </div>
        </div>
      )}
    </div>
  );
};

export default App;