import { useContext } from "react";
import { Appcontext } from "../context/Appcontext";
function Pagination() {
    // using of the context switch to get the page and totalPages and updatePage function
    const { page, updatePage, totalPages } = useContext(Appcontext);
    return (
        <div className="mt-12 mb-8">
            <div className="flex items-center justify-center gap-4 flex-wrap">
                {page > 1 && (
                    <button
                        onClick={() => updatePage(page - 1)}
                        className="bg-[#5b8f6c] hover:bg-[#446f55] text-white font-semibold py-2 px-6 rounded-lg transition-colors duration-200 shadow-sm hover:shadow-md"
                    >
                        ← Previous
                    </button>
                )}
                <p className="text-[#2d2a26] text-lg font-semibold px-4 py-2 bg-[#f9f6f1] border border-[#d7cfc3] rounded-lg shadow-sm">
                    Page <span className="text-[#5b8f6c]">{page}</span> of <span className="text-[#5b8f6c]">{totalPages}</span>
                </p>
                {page < totalPages && (
                    <button
                        onClick={() => updatePage(page + 1)}
                        className="bg-[#5b8f6c] hover:bg-[#446f55] text-white font-semibold py-2 px-6 rounded-lg transition-colors duration-200 shadow-sm hover:shadow-md"
                    >
                        Next →
                    </button>
                )}
            </div>
        </div>
    );
}
export default Pagination