// import { useState } from 'react';
// import { FlatList, Text, View } from 'react-native';
// import ReplyForm from '../organisms/ReplyForm';
// import ReplyItem from './ReplyItem';

// export default function PostItem({ post, onReply }) {
//   const [showReply, setShowReply] = useState(false);

//   return (
//     <View style={{ padding: 12, borderWidth: 1, borderColor: '#ccc', borderRadius: 8, marginBottom: 10 }}>
//       <Text>{post.userName}</Text>
//       <Text>{post.message}</Text>
//       <Text style={{ fontSize: 10, color: '#555' }}>{post.replies.length} replies</Text>

//       {post.replies.length > 0 && (
//         <FlatList
//           data={post.replies}
//           keyExtractor={item => item._id || item.createdAt.toString()}
//           renderItem={({ item }) => <ReplyItem reply={item} />}
//         />
//       )}

//       <ReplyForm postId={post._id} onReply={onReply} />
//     </View>
//   );
// }




import { useState } from 'react';
import { FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import ReplyForm from '../organisms/ReplyForm';
import ReplyItem from './ReplyItem';

export default function PostItem({ post, onReply }) {
  const [showReply, setShowReply] = useState(false);

  return (
    <View style={styles.card}>
      {/* User Name */}
      <Text style={styles.userName}>{post.userName || 'Anonymous'}</Text>

      {/* Post Message */}
      <Text style={styles.message}>{post.message}</Text>

      {/* Replies Count / Toggle */}
      <TouchableOpacity
        onPress={() => setShowReply(!showReply)}
        style={styles.replyToggle}
      >
        <Text style={styles.replyToggleText}>
          {showReply
            ? 'Hide Replies'
            : `${post.replies?.length || 0} ${
                post.replies?.length === 1 ? 'Reply' : 'Replies'
              }`}
        </Text>
      </TouchableOpacity>

      {/* Replies List */}
      {showReply && post.replies?.length > 0 && (
        <FlatList
          data={post.replies}
          keyExtractor={(item) => item._id || item.createdAt.toString()}
          renderItem={({ item }) => <ReplyItem reply={item} />}
          style={styles.repliesContainer}
        />
      )}

      {/* Reply Form */}
      {showReply && (
        <View style={styles.replyFormContainer}>
          <ReplyForm postId={post._id} onReply={onReply} />
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 14,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 3,
  },
  userName: {
    fontWeight: '600',
    fontSize: 16,
    color: '#222',
    marginBottom: 4,
  },
  message: {
    fontSize: 15,
    color: '#333',
    marginBottom: 10,
    lineHeight: 20,
  },
  replyToggle: {
    marginTop: 4,
    marginBottom: 6,
    alignSelf: 'flex-start',
  },
  replyToggleText: {
    fontSize: 13,
    color: '#007AFF',
    fontWeight: '500',
  },
  repliesContainer: {
    backgroundColor: '#f8f9fa',
    borderRadius: 10,
    padding: 8,
    marginBottom: 8,
  },
  replyFormContainer: {
    marginTop: 8,
  },
});
