import { createContext, useContext, useEffect, useState } from "react";

const PostContext = createContext();

export const PostProvider = ({ children }) => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const postsPerPage = 6;

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch("https://jsonplaceholder.typicode.com/posts");
        const data = await res.json();

        // 5 second ka artificial delay
        setTimeout(() => {
          setPosts(data);
          setLoading(false);
        }, 5000);
      } catch (error) {
        console.error("Error fetching data:", error);
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const deletePost = (id) => {
    setPosts((prev) => prev.filter((post) => post.id !== id));
  };

  return (
    <PostContext.Provider
      value={{ posts, loading, currentPage, setCurrentPage, postsPerPage, deletePost }}
    >
      {/* Tailwind Styled Loading Overlay */}
      {loading ? (
        <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-gray-50/80 backdrop-blur-sm">
          {/* Animated Spinner */}
          <div className="w-12 h-12 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin"></div>
          <p className="mt-4 text-lg font-medium text-blue-800 animate-pulse">
            Loading amazing posts...
          </p>
        </div>
      ) : (
        <div className="min-h-screen bg-gray-50 text-gray-900 selection:bg-blue-100">
            {children}
        </div>
      )}
    </PostContext.Provider>
  );
};

export const usePost = () => useContext(PostContext);
