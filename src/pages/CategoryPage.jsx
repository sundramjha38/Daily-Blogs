import { useLocation, useNavigate } from "react-router-dom";
import Headers from "../components/Headers";
import Blogs from "../components/Blogs";
import Pagination from "../components/Pagination";

function CategoryPage(){
    const navigate=useNavigate();
    const location=useLocation();
    const category = decodeURIComponent(location.pathname.split("/").at(-1).replaceAll("-"," "));
    return(
        <div className="min-h-screen bg-[#f3efe8]">
            <Headers></Headers>
            <div className="max-w-4xl mx-auto px-6 py-8">
                <div className="flex items-center gap-4 mb-8">
                    <button onClick={()=>navigate(-1)} className="bg-[#f9f6f1] border border-[#d7cfc3] text-[#2d2a26] font-semibold py-2 px-6 rounded-lg transition-colors duration-200 shadow-sm hover:bg-[#eef5ee]">
                        ← Back
                    </button>
                    <h2 className="text-3xl font-bold text-[#2d2a26]">Blogs on <span className="text-[#5b8f6c]">{category}</span></h2>
                </div>
                <Blogs></Blogs>
                <Pagination></Pagination>
            </div>
        </div>
    )
}
export default CategoryPage;