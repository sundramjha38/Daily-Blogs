import { useContext, useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Appcontext } from "../context/Appcontext";
import { Url } from "../baseUrl";
import Headers from "../components/Headers";
import BlogDetails from "../components/BlogDetails";

function BlogPage(){
    const [blog,setBlog]=useState(null);
    const[relatedblogs,setRelatedBlogs]=useState([]);
    const location=useLocation();
    const navigate=useNavigate();
    const {setLoading,loading}=useContext(Appcontext);

    const blogId=location.pathname.split("/").at(-1);
    async function fetchRelatedBlogs() {
        setLoading(true);
        let url=`${Url}?blogId=${blogId}`;

        try{
            const result=await fetch(url);
            const data=result.json();
            setBlog(data.blog);
            setRelatedBlogs(data.relatedBlogs);
        }
        catch(error){
            setBlog(null);
            setRelatedBlogs([]);
            console.log("error is there");
        }
        setLoading(false);
    }
    useEffect(()=>{
        if(blogId)
        {
            fetchRelatedBlogs();
        }
    },[location.pathname])
    return(
        <div className="min-h-screen bg-[#f3efe8]">
            <Headers></Headers>
            <div className="max-w-4xl mx-auto px-6 py-8">
                <button onClick={()=>navigate(-1)} className="bg-[#f9f6f1] border border-[#d7cfc3] text-[#2d2a26] font-semibold py-2 px-6 rounded-lg transition-colors duration-200 shadow-sm hover:bg-[#eef5ee] mb-8">
                    ← Back
                </button>

                {
                loading?<div className="text-center py-12"><p className="text-[#2d2a26] text-xl">Loading...</p></div>: blog?
                (<div>
                    <BlogDetails post={blog}/>
                    <h2 className="text-3xl font-bold text-[#2d2a26] mt-12 mb-8">Related Blogs</h2>
                    <div className="space-y-6">
                        {
                            relatedblogs.map((post)=>(
                                <div key={post.id}>
                                    <BlogDetails post={post}/>
                                </div>
                            ))
                        }
                    </div>
                </div>):
                (<p className="text-center text-[#6b625c] text-xl py-12">No Blog Found</p>)
                }
            </div>
        </div>
        
    )
}
export default BlogPage;