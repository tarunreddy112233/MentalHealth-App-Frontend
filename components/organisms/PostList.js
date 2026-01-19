import { FlatList } from 'react-native';
import PostItem from '../molecules/PostItem';

export default function PostList({ posts, refreshPosts }) {
  return (
    <FlatList
      data={posts}
      keyExtractor={item => item._id}
      renderItem={({ item }) => <PostItem post={item} onReply={refreshPosts} />}
    />
  );
}
