const ProductCard = () => {
    return (
        <div className="border-5 border-black w-[300px] flex flex-col items-center gap-10 py-8 px-8 rounded-2xl">
            
            <img src="vite.svg" alt="" className="w-[150px] h-[150px] border-5 border-blue-700 rounded-full" />
            <div className="flex flex-col items-center">
            <h2 className="font-bold text-2xl">productname:himalaya</h2>
            <p className="text-2xl text-blue-600 font-mono">price : 230$ only</p>
            <p className="text-2xl font-serif">offer : 70%</p>
            <p className="text-2xl text-green-600 font-semibold">stock : available!!</p>
            
            </div>
             <button className="bg-blue-400 font-bold py-3 px-3 border-2 rounded-4xl cursor-pointer hover:bg-blue-200">Add to cart</button>
        </div>
    )
}
export default ProductCard