// import {usePost} from '../context/PostContext';
// // import PostCard from './PostCard';

// // const PostList = () => {
// //     const { posts, loading, currentPage, setCurrentPage, postsPerPage } = usePost();    

// //     const last = currentPage * postsPerPage;
// //     const first = (currentPage - 1) * postsPerPage;
// //     const currentPosts = posts.slice(first, last);      

// //     return (
// //         <div className='grid'>
// //             {loading ? (
// //                 <p>Loading...</p>
// //             ) : (
// //                 currentPosts.map(post => 
// //                 <PostCard key={post.id} post={post} />)
// //             )}
           
// //         </div>
// //     )
// // };

// // export default PostList;

// import { usePost } from '../context/PostContext';
// import PostCard from './PostCard';

// const PostList = () => {
//     const { posts, loading, currentPage, postsPerPage } = usePost();    

//     const last = currentPage * postsPerPage;
//     const first = last - postsPerPage;
//     const currentPosts = posts.slice(first, last);      

//     if (loading) {
//         return (
//             <div className="flex justify-center items-center h-64">
//                 <p className="text-xl font-semibold text-blue-600 animate-pulse">Loading Posts...</p>
//             </div>
//         );
//     }

//     return (
//         <div className="container mx-auto px-4 py-8">
//             <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
//                 {currentPosts.map(post => (
//                     <PostCard key={post.id} post={post} />
//                 ))}
//             </div>
//         </div>
//     );
// };
// export default PostList;


import { usePost } from '../context/PostContext';
import PostCard from './PostCard';

const PostList = () => {
    const { posts, loading, currentPage, postsPerPage } = usePost();    

    const last = currentPage * postsPerPage;
    const first = last - postsPerPage;
    const currentPosts = posts.slice(first, last);      

    if (loading) {
        return (
            <div className="flex justify-center items-center h-64">
                <p className="text-xl font-semibold text-blue-600 animate-pulse">Loading Posts...</p>
            </div>
        );
    }

    return (
        <div className="container mx-auto px-4 py-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {currentPosts.map(post => (
                    <PostCard key={post.id} post={post} />
                ))}
            </div>
        </div>
    );
};
export default PostList;
