import { usePost } from "./context/PostContext";
import { PostProvider } from "./context/PostContext";
import PostList from "./components/PostList";
import Pagination from "./components/Pagination";

const AppContent = () => {
  const { loading } = usePost();

  // Loading Screen Styling
  if (loading) {
    return (
      <div className="flex h-screen w-full flex-col items-center justify-center bg-gray-50">
        <div className="h-12 w-12 animate-spin rounded-full border-4 border-blue-200 border-t-blue-600"></div>
        <p className="mt-4 text-lg font-medium text-gray-600 animate-pulse">
          Fetching Posts...
        </p>
      </div>
    );
  }

  return (
    // Main Container
    <main className="min-h-screen bg-gray-100 py-10 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        {/* Header Section */}
        <header className="mb-10 text-center">
          <h1 className="text-4xl font-extrabold tracking-tight text-gray-900 sm:text-5xl">
            User <span className="text-blue-600">Posts</span>
          </h1>
          <p className="mt-3 text-lg text-gray-500">
            React-based web application to show a list of posts
          </p>
          <div className="mt-4 mx-auto h-1 w-20 rounded-full bg-blue-600"></div>
        </header>

        {/* Content Area */}
        <section className="rounded-2xl bg-white p-6 shadow-xl shadow-gray-200/50 ring-1 ring-gray-200">
          <PostList />
          
          {/* Pagination Container */}
          <div className="mt-8 border-t border-gray-100 pt-6">
            <Pagination />
          </div>
        </section>
      </div>
    </main>
  );
};

function App() {
  return (
    <PostProvider>
      <AppContent />
    </PostProvider>
  );
}

export default App;
