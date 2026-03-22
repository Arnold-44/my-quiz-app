
export default function SearchBar({search, setSearch}){
    return(
        <div className="mb-12 max-w-md mx-auto">
            <input 
                type="text" 
                placeholder="Rechercher une recette"
                className="w-full p-4 rounded-xl border-2 border-gray-100 focus:border-blue-500 focus:outline-none shadow-sm"
                value={search}
                onChange={(e) => setSearch(e.target.value)}//pour mettre a jour l'etat a chaque fois
            />
        </div>
    )
}