import { NavLink } from "react-router-dom";

function BlogDetails({blog}) {
    return(
        <div className="bg-[#f9f6f1] border border-[#e5ddd2] rounded-xl p-6 hover:border-[#c7b9a8] transition-colors duration-200 shadow-sm hover:shadow-md">
            <NavLink to={`/blog/${blog.id}`}><span className="text-2xl font-bold text-[#2d2a26] hover:text-[#5b8f6c] transition-colors">
                {blog.title}</span></NavLink>
            <p className="text-[#554f4a] mt-3">
                By 
                <span className="text-[#2d2a26] font-semibold">{blog.author}</span>
                on {" "}
                <NavLink to={`/categories/${blog.category.replaceAll(" ","-")}`}>
                    <span className="text-[#5b8f6c] hover:text-[#446f55] transition-colors">{blog.category}</span>
                </NavLink>
            </p>    
            <p className="text-[#7a7067] text-sm mt-2">
                Posted on <span className="text-[#4e4944]">{blog.date}</span>
            </p>    
            <p className="text-[#4f4a46] mt-3 leading-relaxed"><span>{blog.content}</span></p>
            <div className="flex flex-wrap gap-2 mt-4">
                {blog.tags.map((tag,index)=>(
                    <NavLink key={index} to={`/tags/${tag.replaceAll(" ","-")}`}>
                        <span className="inline-block bg-[#edf4ee] text-[#406d52] px-3 py-1 rounded-full text-sm hover:bg-[#ddeee1] transition-colors">{`#${tag}`}</span>
                    </NavLink>
                ))}
            </div>
        </div>
    )
}
export default BlogDetails;