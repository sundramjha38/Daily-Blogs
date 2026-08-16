import Blogs from "../components/Blogs";
import Pagination from "../components/Pagination";
import Headers from "../components/Headers";
function Home()
{
    return(
        <div className="min-h-screen bg-[#f3efe8]">
            <Headers/>
            <div className="max-w-4xl mx-auto px-6 py-8">
                <Blogs></Blogs>
                <Pagination></Pagination>
            </div>
        </div>
    )
}
export default Home;