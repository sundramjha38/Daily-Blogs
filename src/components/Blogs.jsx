import { useContext } from "react";
import { Appcontext } from "../context/Appcontext";
import Spinner from "./Spinner";
import BlogDetails from "./BlogDetails";
function Blogs() {
    const { posts, loading } = useContext(Appcontext);
    return (
        <div className="space-y-6 bg-gray-900 p-8 rounded-lg">
            {loading ? (
                <Spinner />
            ) : posts?.length === 0 ? (
                <div className="text-center py-12">
                    <p className="text-2xl text-gray-400">No posts found</p>
                </div>
            ) : (
                posts?.map((blog, index) => (
                    <BlogDetails key={blog.id} blog={blog}/>
                ))
            )}
        </div>
    );
}
export default Blogs