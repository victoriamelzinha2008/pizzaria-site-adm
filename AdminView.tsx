
import React, { useState } from 'react';
import { Product, Category, ViewState } from './types';
import { 
  Pizza, Plus, Search, 
  Edit, Trash2, X, Home, 
  Package, ChevronRight, Upload, Camera, Image as ImageIcon, Eye, EyeOff
} from 'lucide-react';

interface AdminViewProps {
  products: Product[];
  setProducts: React.Dispatch<React.SetStateAction<Product[]>>;
  setView: (v: ViewState) => void;
}

const AdminView: React.FC<AdminViewProps> = ({ products, setProducts, setView }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [previewImage, setPreviewImage] = useState<string | null>(null);

  const filteredProducts = products.filter(p => 
    p.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreviewImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSaveProduct = (e: React.FormEvent) => {
    e.preventDefault();
    const formData = new FormData(e.target as HTMLFormElement);
    const name = formData.get('name') as string;
    const price = parseFloat(formData.get('price') as string);
    const category = formData.get('category') as Category;
    const description = formData.get('description') as string;
    const image = previewImage || editingProduct?.image || '';

    if (editingProduct) {
      setProducts(prev => prev.map(p => p.id === editingProduct.id ? { ...p, name, price, category, description, image } : p));
    } else {
      const newProduct: Product = {
        id: Math.random().toString(36).substr(2, 9),
        name, price, category, description, image, available: true
      };
      setProducts(prev => [...prev, newProduct]);
    }
    setIsModalOpen(false);
    setEditingProduct(null);
    setPreviewImage(null);
  };

  const openModal = (product: Product | null = null) => {
    setEditingProduct(product);
    setPreviewImage(product?.image || null);
    setIsModalOpen(true);
  };

  return (
    <div className="flex min-h-screen bg-soft-black text-white pt-32">
      {/* Sidebar Focada */}
      <aside className="fixed left-0 top-32 bottom-0 w-72 bg-dark-gray/50 backdrop-blur-xl border-r border-white/5 z-30 hidden lg:flex flex-col">
        <div className="p-8">
          <div className="flex items-center gap-3 mb-12">
            <div className="w-10 h-10 bg-tomato-red rounded-2xl flex items-center justify-center shadow-lg shadow-tomato-red/20">
              <Pizza className="text-white w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-lg font-title text-white">L'Artigiano</h3>
              <p className="text-[10px] text-white/30 uppercase font-black tracking-widest">Painel do Dono</p>
            </div>
          </div>
          
          <nav className="space-y-2">
            <button className="w-full flex items-center justify-between p-4 rounded-2xl bg-tomato-red text-white shadow-xl shadow-tomato-red/20">
              <div className="flex items-center gap-4">
                <Package className="w-5 h-5" />
                <span className="text-sm font-bold">Gerenciar Cardápio</span>
              </div>
            </button>
          </nav>
        </div>
        
        <div className="mt-auto p-8 border-t border-white/5">
          <button 
            onClick={() => setView('home')}
            className="w-full flex items-center justify-center gap-3 p-4 bg-white/5 hover:bg-white/10 rounded-2xl transition-all text-xs font-bold uppercase tracking-widest text-white/40 hover:text-white"
          >
            <Home className="w-4 h-4" /> Sair do Painel
          </button>
        </div>
      </aside>

      {/* Main Content: Inventário Ampliado */}
      <main className="flex-1 lg:ml-72 p-8 lg:p-16">
        <header className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-16">
          <div>
            <h2 className="text-4xl md:text-6xl font-bold font-title text-white flex items-center gap-6">
              Menu Digital
              <div className="w-3 h-3 rounded-full bg-tomato-red animate-pulse shadow-[0_0_15px_rgba(230,57,70,0.5)]"></div>
            </h2>
            <p className="text-white/20 uppercase font-black tracking-[0.4em] text-[10px] mt-4">Gestão de Sabores & Preços</p>
          </div>
          
          <button 
            onClick={() => openModal()}
            className="bg-tomato-red hover:bg-white hover:text-tomato-red text-white px-10 py-5 rounded-2xl font-black text-xs uppercase tracking-widest flex items-center gap-4 transition-all shadow-2xl shadow-tomato-red/20 active:scale-95"
          >
            <Plus className="w-6 h-6" /> ADICIONAR ITEM
          </button>
        </header>

        <div className="space-y-12">
          {/* Busca Premium */}
          <div className="relative group max-w-2xl">
            <Search className="absolute left-8 top-1/2 -translate-y-1/2 text-white/20 w-6 h-6 group-focus-within:text-tomato-red transition-colors" />
            <input 
              type="text" 
              placeholder="Localizar pizza ou bebida no sistema..."
              className="w-full pl-20 pr-10 py-7 bg-dark-gray border border-white/5 rounded-[2.5rem] focus:border-tomato-red/50 outline-none transition-all text-lg placeholder:text-white/10 text-white shadow-2xl"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          {/* Grid de Itens Ampliado */}
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-10">
            {filteredProducts.map(p => (
              <div key={p.id} className="bg-dark-gray p-8 rounded-[3.5rem] border border-white/5 flex flex-col sm:flex-row gap-10 items-center hover:border-tomato-red/30 transition-all group relative overflow-hidden shadow-2xl">
                <div className="absolute top-8 right-8 z-10">
                   <div className={`px-4 py-2 rounded-full text-[10px] font-black uppercase tracking-widest flex items-center gap-2 ${p.available ? 'bg-green-500/10 text-green-400' : 'bg-red-500/10 text-tomato-red'}`}>
                    <div className={`w-1.5 h-1.5 rounded-full ${p.available ? 'bg-green-400 animate-pulse' : 'bg-tomato-red'}`}></div>
                    {p.available ? 'No Ar' : 'Pausado'}
                  </div>
                </div>

                <div className="relative w-full sm:w-56 h-56 rounded-[2.5rem] overflow-hidden shadow-2xl border border-white/5 flex-shrink-0">
                  <img src={p.image} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" alt="" />
                </div>

                <div className="flex-1 text-center sm:text-left">
                  <span className="text-[10px] font-black uppercase tracking-[0.3em] text-white/20 mb-3 block">{p.category}</span>
                  <h4 className="font-bold text-white font-title text-3xl mb-2">{p.name}</h4>
                  <p className="text-tomato-red font-black text-2xl mb-8">R$ {p.price.toFixed(2)}</p>
                  
                  <div className="flex gap-4 justify-center sm:justify-start">
                    <button 
                      onClick={() => openModal(p)}
                      className="px-6 py-4 bg-white/5 hover:bg-tomato-red text-white rounded-2xl transition-all flex items-center gap-3 font-bold text-xs uppercase tracking-widest group/btn"
                    >
                      <Edit className="w-4 h-4 group-hover/btn:rotate-12 transition-transform" /> Editar
                    </button>
                    <button 
                       onClick={() => setProducts(prev => prev.map(prod => prod.id === p.id ? {...prod, available: !prod.available} : prod))}
                      className={`p-4 rounded-2xl transition-all ${p.available ? 'bg-green-500/10 text-green-500' : 'bg-tomato-red/10 text-tomato-red'}`}
                      title={p.available ? "Ocultar do site" : "Mostrar no site"}
                    >
                      {p.available ? <Eye className="w-5 h-5" /> : <EyeOff className="w-5 h-5" />}
                    </button>
                    <button 
                      onClick={() => { if(confirm('Excluir este item do cardápio?')) setProducts(prev => prev.filter(prod => prod.id !== p.id)) }}
                      className="p-4 bg-white/5 hover:bg-red-600 text-white rounded-2xl transition-all"
                      title="Excluir permanentemente"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>

      {/* Modal de Cadastro com UPLOAD */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
          <div className="absolute inset-0 bg-soft-black/95 backdrop-blur-2xl" onClick={() => setIsModalOpen(false)}></div>
          <form onSubmit={handleSaveProduct} className="relative bg-dark-gray w-full max-w-4xl rounded-[4rem] shadow-[0_0_100px_rgba(0,0,0,0.5)] border border-white/5 overflow-hidden animate-in zoom-in-95 duration-300">
            <div className="p-16">
              <div className="flex justify-between items-center mb-12">
                <div>
                  <h3 className="text-4xl font-bold font-title text-white">{editingProduct ? 'Ajustar Produto' : 'Novo Sabor'}</h3>
                  <p className="text-white/20 uppercase font-black text-[10px] tracking-[0.4em] mt-2">Personalização do Cardápio</p>
                </div>
                <button type="button" onClick={() => setIsModalOpen(false)} className="p-5 bg-white/5 hover:bg-tomato-red text-white/20 hover:text-white rounded-full transition-all"><X className="w-6 h-6" /></button>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
                {/* Upload Section */}
                <div className="lg:col-span-5 space-y-6">
                  <label className="text-[10px] font-black text-white/20 uppercase tracking-widest block mb-4 text-center lg:text-left">Imagem do Produto</label>
                  <div className="relative group aspect-square rounded-[3rem] overflow-hidden bg-white/5 border-2 border-dashed border-white/10 hover:border-tomato-red/50 transition-all flex flex-col items-center justify-center cursor-pointer">
                    {previewImage ? (
                      <img src={previewImage} className="w-full h-full object-cover" alt="Preview" />
                    ) : (
                      <div className="text-center p-8">
                        <Camera className="w-12 h-12 text-white/10 mx-auto mb-4" />
                        <p className="text-xs font-bold text-white/30 uppercase tracking-widest leading-relaxed">Clique para subir<br/>uma foto real</p>
                      </div>
                    )}
                    <input 
                      type="file" 
                      accept="image/*" 
                      onChange={handleImageUpload}
                      className="absolute inset-0 opacity-0 cursor-pointer"
                    />
                    <div className="absolute bottom-6 bg-tomato-red text-white px-6 py-3 rounded-2xl text-[10px] font-black uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity shadow-xl">
                      Alterar Foto
                    </div>
                  </div>
                </div>

                {/* Info Section */}
                <div className="lg:col-span-7 space-y-8">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div>
                      <label className="text-[10px] font-black text-white/20 uppercase tracking-widest block mb-3">Nome Comercial</label>
                      <input name="name" defaultValue={editingProduct?.name} required placeholder="Ex: Margherita Royale" className="w-full p-5 bg-white/5 rounded-2xl border border-white/5 outline-none focus:border-tomato-red text-white text-sm" />
                    </div>
                    <div>
                      <label className="text-[10px] font-black text-white/20 uppercase tracking-widest block mb-3">Preço (R$)</label>
                      <input name="price" defaultValue={editingProduct?.price} required type="number" step="0.01" placeholder="00,00" className="w-full p-5 bg-white/5 rounded-2xl border border-white/5 outline-none focus:border-tomato-red text-white text-sm" />
                    </div>
                    <div className="md:col-span-2">
                      <label className="text-[10px] font-black text-white/20 uppercase tracking-widest block mb-3">Categoria</label>
                      <select name="category" defaultValue={editingProduct?.category} className="w-full p-5 bg-white/5 rounded-2xl border border-white/5 outline-none focus:border-tomato-red text-white appearance-none cursor-pointer">
                        <option value="Pizzas">Pizzas</option>
                        <option value="Doces">Doces</option>
                        <option value="Bebidas">Bebidas</option>
                      </select>
                    </div>
                  </div>
                  <div>
                    <label className="text-[10px] font-black text-white/20 uppercase tracking-widest block mb-3">Descrição / Ingredientes</label>
                    <textarea name="description" defaultValue={editingProduct?.description} rows={4} placeholder="Descreva os sabores e sensações desta pizza..." className="w-full p-6 bg-white/5 rounded-2xl border border-white/5 outline-none focus:border-tomato-red text-white text-sm resize-none" />
                  </div>
                </div>
              </div>

              <div className="flex gap-6 mt-16 pt-12 border-t border-white/5">
                <button type="button" onClick={() => setIsModalOpen(false)} className="flex-1 px-10 py-6 rounded-2xl bg-white/5 text-white/40 font-bold hover:bg-white/10 transition-all uppercase text-[10px] tracking-widest">DESCARTAR</button>
                <button type="submit" className="flex-[2] bg-tomato-red hover:bg-white hover:text-tomato-red text-white py-6 rounded-2xl font-black text-xs tracking-[0.2em] uppercase shadow-2xl shadow-tomato-red/20 transition-all">FINALIZAR E PUBLICAR</button>
              </div>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};

export default AdminView;
