

export default function Categories({active, setActive}){
    const categories = ["Tous", "Entrée", "Plat", "Dessert"];

    return(
        <div>
            {categories.map((cat) => (
                <button
                    key={cat}
                    onClick={() => setActive(cat)}
                    className={`px-6 py-2 rounded-full font-bold transition-all duration-300 shadow-sm ${
                        active === cat ? "bg-blue-600 text-white shadow-blue-200 shadow-lg scale-105": "bg-white text-gray-600 hover:bg-gray-100 border border-gray-100"
                    }`}
                >
                    {cat}
                </button>
            ))}
        </div>
    )
}