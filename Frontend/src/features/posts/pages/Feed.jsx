import React, { useEffect } from 'react';
import "../styles/feed.scss";
import Post from '../components/Post';
import { usePost } from '../hook/usePost';
import Navbar from '../../shared/components/Navbar';

const Feed = () => {

  const { feed, handleGetFeed, loading, handleLike, handleUnlike } = usePost();

  useEffect(() => {
    handleGetFeed()
  }, [])

  if (loading || !feed) {
    return (
      <main>
        <h1>
          Feed is loading...
        </h1>
      </main>
    )
  }



  return (
    <main className='feed-page' >
      <Navbar />
      <div className="feed">
        <div className="posts">
          {feed.map(post => {
            return <Post user={post.user} post={post} loading={loading} handleLike={handleLike} handleUnlike={handleUnlike} />
          })}
        </div>
      </div>
    </main>
  )
}

export default Feed
