import RecipeCard from './components/RecipeCard'
import { recipes } from './datas/recipes'
import './App.css'
import { useState } from 'react'
import SearchBar from './components/SearchBar'; // On va l'utiliser !
import Categories from './components/Categories';

function App() {

  const [favorites, setFavorites] = useState([]);
  const toggleFavorite = (id) => {
    if(favorites.includes(id)){
      setFavorites(favorites.filter(fId => fId !== id));
    }else{
      //ajoute au tableau de favori
      setFavorites([...favorites, id]);
    }
  }

  const [searchTerm, setSearchTerm] = useState("");
  const [categoryActive, setCategoryActive] = useState("Tous");

  const filterRecipes = recipes.filter((r) => {
    const titleLower = r.title.toLowerCase();
    const searchLower = searchTerm.toLowerCase();

    const inputSearch = titleLower.includes(searchLower);
    const inputCategory = categoryActive === "Tous" || r.category === categoryActive;
  
    return inputSearch && inputCategory;
  })

  return (
    <div className="max-w-6xl mx-auto p-6">
      <h1 className="text-4xl font-black text-center mb-8">Chef React 👨‍🍳</h1>

      {/* 1. On place la barre de recherche ICI (toujours visible) */}
      {/* On utilise le composant importé et on lui passe les bonnes variables */}
      <SearchBar search={searchTerm} setSearch={setSearchTerm} />

      <Categories active={categoryActive} setActive={setCategoryActive}/>

      {/* 2. Affichage conditionnel des résultats */}
      {filterRecipes.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filterRecipes.map((i) => (
            <RecipeCard 
              key={i.id} 
              recipe={i} 
              isFavorite={favorites.includes(i.id)}
              onToggleFavorite={toggleFavorite}
            />
          ))}
        </div>
      ) : (
        <div className="text-center py-20 bg-white rounded-3xl shadow-inner border-2 border-dashed border-gray-200">
          <div className="text-6xl mb-4">🔍</div>
          <h3 className="text-xl font-bold text-gray-800">Aucune recette trouvée</h3>
          <p className="text-gray-500 mt-2">
            Désolé, nous n'avons rien trouvé pour "<span className="font-semibold text-blue-600">{searchTerm}</span>".
          </p>
          <button 
            onClick={() => setSearchTerm("")} 
            className="mt-6 text-blue-500 font-bold hover:underline"
          >
            Effacer la recherche
          </button>
        </div>
      )}
    </div>
  )
}

export default App