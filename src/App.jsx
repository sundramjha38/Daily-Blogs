import React, { useContext, useEffect } from 'react'
import { Appcontext } from './context/Appcontext'
import Headers from './components/Headers'
import Blogs from './components/Blogs'
import Pagination from './components/Pagination'
import Home from './pages/Home'
import BlogPage from './pages/BlogPage'
import TagPage from './pages/TagPage'
import CategoryPage from './pages/CategoryPage'
import { Route, Routes, useLocation, useSearchParams } from 'react-router-dom'

const App = () => {
  // using of the context switch to get the fetchBlogPosts function
  const { fetchBlogPosts } = useContext(Appcontext);
  const [searchParams , setSearchParams]=useSearchParams();
  const location=useLocation();

  useEffect(() => {
     const page = searchParams.get("page") ?? 1;

     if (location.pathname.includes("/tags/")) {
      const tag = decodeURIComponent(location.pathname.split("/").at(-1).replaceAll("-", " "));
      fetchBlogPosts(Number(page), tag);
     }
     else if (location.pathname.includes("/categories/")) {
      const category = decodeURIComponent(location.pathname.split("/").at(-1).replaceAll("-", " "));
      fetchBlogPosts(Number(page), null, category);
     }
     else {
      fetchBlogPosts(Number(page));
     }
  }, [location.pathname , location.search]);

  return (
   <div className="bg-[#f3efe8] min-h-screen">
    <Routes>
      <Route path="/" element={<Home/>}/>
      <Route path="/blogs/:blogId" element={<BlogPage/>}/>
      <Route path="/tags/:tag" element={<TagPage/>}/>
      <Route path="/categories/:category" element={<CategoryPage/>}/>
    </Routes>
   </div>
  );
};

export default App;