import { useState } from "react";
import { useNavigate, useLocation, useParams } from "react-router-dom";
import { ArrowLeft, Save, Image as ImageIcon } from "lucide-react";
import api from "../api/axios";
import toast from "react-hot-toast";

const CreatePost = () => {
  const navigate = useNavigate();
  const { state } = useLocation();
  const { id } = useParams();

  
  const [title, setTitle] = useState(state?.title || "");
  const [content, setContent] = useState(state?.content || state?.desc || ""); 
  const [category, setCategory] = useState(state?.categories || "General"); 
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(state?.img || null);
  const [loading, setLoading] = useState(false);

  const categories = ["Technology", "Lifestyle", "Art", "Science", "Design", "Food", "MERN"];

  const handleFileChange = (e) => {
    const selected = e.target.files[0];
    setFile(selected);
    if (selected) {
      setPreview(URL.createObjectURL(selected));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

   
    if (!title || !content) {
      toast.error("Title and content are required");
      return;
    }

    setLoading(true);
    const formData = new FormData();
    formData.append("title", title);
    
    
    formData.append("content", content); 
    
   
    formData.append("tags", category); 
    
   
    if (file) {
      formData.append("image", file);
    } else if (state?.img) {
     
      formData.append("image", state.img); 
    }

    try {
      if (state || id) {
       
        await api.put(`/posts/${state?._id || id}`, formData);
        toast.success("Post updated successfully");
      } else {
       
        await api.post("/posts", formData);
        toast.success("Post created successfully");
      }
      navigate("/dashboard");
    } catch (err) {
      console.error("Backend Error:", err.response?.data);
     
      toast.error(err.response?.data?.message || "Failed to save post");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 py-10 transition-colors duration-300">
      <div className="max-w-4xl mx-auto px-4">
        
        {/* Header */}
        <div className="flex items-center gap-4 mb-8">
          <button 
            onClick={() => navigate(-1)} 
            className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-800 text-gray-600 dark:text-gray-300 transition-colors"
          >
            <ArrowLeft size={24} />
          </button>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            {state ? "Edit Story" : "Write a Story"}
          </h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* --- LEFT SIDE: EDITOR --- */}
          <div className="lg:col-span-2 space-y-6">
            
            <input
              type="text"
              placeholder="Title of your story..."
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full text-4xl font-bold bg-transparent border-none placeholder-gray-300 dark:placeholder-gray-700 text-gray-900 dark:text-white focus:ring-0 px-0 outline-none"
            />

            <textarea
              placeholder="Tell your story..."
              value={content}
              onChange={(e) => setContent(e.target.value)}
              rows={12}
              className="w-full bg-transparent text-lg text-gray-700 dark:text-gray-300 border-none focus:ring-0 px-0 resize-none placeholder-gray-400 outline-none"
            />
          </div>

          {/* --- RIGHT SIDE: SETTINGS --- */}
          <div className="space-y-6">
            
            <div className="bg-white dark:bg-gray-900 p-6 rounded-2xl shadow-sm border border-gray-200 dark:border-gray-800">
              <h3 className="font-bold text-gray-900 dark:text-white mb-4">Publishing</h3>
              
              {/* Image Upload */}
              <div className="mb-4">
                <label className="block w-full cursor-pointer group">
                  <input type="file" accept="image/*" onChange={handleFileChange} className="hidden" />
                  {preview ? (
                    <div className="relative w-full h-40 rounded-xl overflow-hidden border border-gray-200 dark:border-gray-700">
                      <img src={preview} alt="Preview" className="w-full h-full object-cover" />
                    </div>
                  ) : (
                    <div className="w-full h-40 rounded-xl border-2 border-dashed border-gray-300 dark:border-gray-700 flex flex-col items-center justify-center text-gray-400 group-hover:border-blue-500 transition-colors">
                      <ImageIcon size={32} className="mb-2"/>
                      <span className="text-sm">Add Cover Image</span>
                    </div>
                  )}
                </label>
              </div>

              {/* Category (Mapped to Tags) */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Category</label>
                <select 
                  value={category} 
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full p-2.5 rounded-lg bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-900 dark:text-white outline-none"
                >
                  <option disabled>Select a category</option>
                  {categories.map(cat => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
              </div>

              <button
                onClick={handleSubmit}
                disabled={loading}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-xl transition-all flex items-center justify-center gap-2 disabled:opacity-50"
              >
                {loading ? "Saving..." : <><Save size={18} /> {state ? "Update Story" : "Publish Story"}</>}
              </button>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};

export default CreatePost;