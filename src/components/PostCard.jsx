import { usePost } from '../context/PostContext';
import IconButton from '@mui/material/IconButton';
import CloseIcon from '@mui/icons-material/Close'; // Cross icon

const PostCard = ({ post }) => {
    const { deletePost } = usePost();

    return (
        <div className="relative p-6 bg-white border border-gray-200 rounded-lg shadow-sm hover:shadow-md transition-all duration-300">
            {/* Delete Icon in Top-Right Corner */}
            <div className="absolute top-2 right-2">
                <IconButton 
                    onClick={() => deletePost(post.id)}
                    size="small"
                    sx={{ 
                        color: '#ef4444', // Default Red (Tailwind red-500)
                        transition: '0.3s',
                        '&:hover': { 
                            color: '#b91c1c', // Dark Red (Tailwind red-700)
                            backgroundColor: 'rgba(239, 68, 68, 0.1)' // Light red bg on hover
                        } 
                    }}
                >
                    <CloseIcon fontSize="small" />
                </IconButton>
            </div>
            
            <h3 className="text-xl font-bold mb-2 text-gray-800 line-clamp-1 pr-8">
                {post.title}
            </h3>
            <p className="text-gray-600 leading-relaxed line-clamp-3">
                {post.body}
            </p>
        </div>
    );
};

export default PostCard;
