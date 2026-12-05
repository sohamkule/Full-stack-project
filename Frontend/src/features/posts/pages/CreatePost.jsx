import React, { useRef, useState } from 'react';
import "../styles/createPost.scss"
import { usePost } from '../hook/usePost';
import { useNavigate } from 'react-router';


const CreatePost = () => {

  const [caption, setCaption] = useState("");
  const postImageInputFieldRef = useRef(null);

  const navigate = useNavigate();

  const { loading, handleCreatePost } = usePost();

  async function handleSubmit(e) {
    e.preventDefault();

    const file = postImageInputFieldRef.current.files[0];

    await handleCreatePost(file, caption)

    navigate("/");
  }

  if (loading) {
    return (
      <main>
        <h1>Creating post...</h1>
      </main>
    )
  }



  return (
    <main className='create-post-page' >
      <div className="form-container">
        <h1>Create post</h1>
        <form onSubmit={handleSubmit} >

          <label className='post-image-label'
            htmlFor="postImage"
          >Select Image
          </label>
          <input
            ref={postImageInputFieldRef}
            hidden
            type="file"
            accept="image/*"
            name="postImage"
            id="postImage"
          />
          <input
            type="text"
            name='caption'
            id='caption'
            placeholder='Enter post caption'
          />
          <button
            className='button primary-button'
          >Create Post
          </button>

        </form>
      </div>
    </main>
  )
}

export default CreatePost
