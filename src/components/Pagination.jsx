// import {usePost } from '../context/PostContext';

// const Pagination = () => {
//     const { posts, currentPage, setCurrentPage, postsPerPage } = usePost(); 
//     const totalPages = Math.ceil(posts.length / postsPerPage);

//     return (
//         <div>
//             <button disabled={currentPage === 1} 
//             onClick={() => setCurrentPage(currentPage - 1)}>
//                 Prev
//             </button>
//             {[...Array(totalPages)].map((_, index) => (
//                 <button 
//                     key={index}
//                     onClick={() => setCurrentPage(index + 1)}
//                 >
//                     {index + 1}
//                 </button>
//             ))}
//             <button disabled={currentPage === totalPages} 
//             onClick={() => setCurrentPage(currentPage + 1)}>
//                 Next
//             </button>

//         </div>


//     )
// };
// export default Pagination;




import { usePost } from '../context/PostContext';

const Pagination = () => {
    const { posts, currentPage, setCurrentPage, postsPerPage } = usePost(); 
    const totalPages = Math.ceil(posts.length / postsPerPage);

    if (totalPages <= 1) return null;

    return (
        <div className="flex justify-center items-center gap-2 py-8">
            {/* Previous Button */}
            <button 
                disabled={currentPage === 1} 
                onClick={() => setCurrentPage(currentPage - 1)}
                className="px-4 py-2 border rounded-md text-sm font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-100"
            >
                Prev
            </button>

            {/* Page Numbers */}
            <div className="flex gap-1">
                {[...Array(totalPages)].map((_, index) => {
                    const pageNum = index + 1;
                    const isActive = currentPage === pageNum;
                    
                    return (
                        <button 
                            key={index}
                            onClick={() => setCurrentPage(pageNum)}
                            className={`w-10 h-10 flex items-center justify-center rounded-md border text-sm font-medium transition-all ${
                                isActive 
                                ? 'bg-blue-600 text-white border-blue-600 shadow-md' 
                                : 'bg-white text-gray-700 border-gray-300 hover:border-blue-500 hover:text-blue-500'
                            }`}
                        >
                            {pageNum}
                        </button>
                    );
                })}
            </div>

            {/* Next Button */}
            <button 
                disabled={currentPage === totalPages} 
                onClick={() => setCurrentPage(currentPage + 1)}
                className="px-4 py-2 border rounded-md text-sm font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-100"
            >
                Next
            </button>
        </div>
    );
};
export default Pagination;
