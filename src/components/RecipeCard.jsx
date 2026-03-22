
export default function RecipeCard({ recipe, isFavorite, onToggleFavorite }) {
   
    return(
        <div className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300">

            <button
                onClick={() => onToggleFavorite(recipe.id)}
                className="absolute top-4 right-4 z-10 p-2 rounded-full bg-white/80 backdrop-blur-sm shadow-sm transition-transform active:scale-125"
            >
                <span className={`text-2xl ${isFavorite ? 'text-red-500' : 'text-gray-300 hover:text-gray-400'}`}>
                    {isFavorite ? '❤️' : '🤍'}
                </span>
            </button> 

            {/** Images */}
            <img src={recipe.image} 
                alt={recipe.title}
                className="w-full h-48 object-cover"
            />

            <div className="p-4">
                <span className="text-xs font-bold text-blue-500 uppercase">{recipe.category}</span>
                <h2 className="text-xl font-bold text-gray-800 mt-1">{recipe.title}</h2>

                <div className="flex justify-between items-center mt-4 text-gray-500 text-sm">
                    <span>{recipe.time}</span>
                    <span className="bg-gray-100 px-2 py-1 rounded">{recipe.difficulty}</span>
                </div>

            </div>

        </div>
    );
}