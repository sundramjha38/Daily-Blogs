import React, { createContext, useState } from 'react';
import { Url } from '../baseUrl';
import { useLocation, useNavigate } from 'react-router-dom';
const Appcontext = createContext();

function AppcontextProvider({ children }) {
    // step 1: context created and provider created
    const [loading , setLoading]=useState(false);
    const [posts , setPosts]=useState([]);
    const [page , setPage]=useState(1);
    const [totalPages , setTotalPages]=useState(null);
    const navigate = useNavigate();
    const location = useLocation();

    function getCurrentFilter() {
        const pathname = location.pathname;

        if (pathname.includes('/tags/')) {
            const tag = decodeURIComponent(pathname.split('/').at(-1).replaceAll('-', ' '));
            return { tag };
        }

        if (pathname.includes('/categories/')) {
            const category = decodeURIComponent(pathname.split('/').at(-1).replaceAll('-', ' '));
            return { category };
        }

        return {};
    }

    async function fetchBlogPosts(page=1,tag=null,category=null)
    {
        setLoading(true);
        let url=`${Url}?page=${page}`;
        if(tag)
        {
            url+=`&tag=${tag}`;
        }
        if(category)
        {
            url+=`&category=${category}`;
        }
        try{
            const result=await fetch(url);
            const data=await result.json();
            setPage(data.page);
            setPosts(data.posts);
            setTotalPages(data.totalPages);
        }
        catch(error)
        {
            console.log(error);
            setPage(1);
            setPosts([]);
            setTotalPages(null);
        }
        setLoading(false);
    }

    function updatePage(nextPage)
    {
        const { tag, category } = getCurrentFilter();
        const query = new URLSearchParams(location.search);
        query.set('page', String(nextPage));

        navigate({
            pathname: location.pathname,
            search: `?${query.toString()}`
        });

        fetchBlogPosts(nextPage, tag ?? null, category ?? null);
    }
  
    const value={
        loading,
        setLoading,
        posts,
        setPosts,
        page,
        setPage,
        totalPages,
        setTotalPages,
        fetchBlogPosts,
        updatePage

    };
    // step-2 context provider
    return (
        <Appcontext.Provider value={value}>
            {children}
        </Appcontext.Provider>
    );
}

export { Appcontext, AppcontextProvider };