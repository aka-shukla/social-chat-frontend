import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  useWindowDimensions,
  Pressable,
  ActivityIndicator,
} from "react-native";
import { Image } from "expo-image";
import Ionicons from "@expo/vector-icons/Ionicons";
import { SafeAreaView } from "react-native-safe-area-context";

const DUMMY_POSTS = [
  {
    id: "1",
    user: {
      username: "alex_dev",
      avatar: "https://i.pravatar.cc/150?img=11",
      isFollowing: true,
    },
    image:
      "https://images.unsplash.com/photo-1542204165-65bf26472b9b?auto=format&fit=crop&w=800&q=80",
    likes: 124,
    caption: "Great day for coding some new features! 🚀 #reactnative #expo",
    comments: 20,
    timeAgo: "2 hours ago",
  },
  {
    id: "2",
    user: {
      username: "travel.diaries",
      avatar: "https://i.pravatar.cc/150?img=32",
      isFollowing: false,
    },
    image:
      "https://images.unsplash.com/photo-1707343843437-caacff5cfa74?auto=format&fit=crop&w=800&q=80",
    likes: 856,
    caption: "Wanderlust forever ✨ Where should I go next?",
    comments: 142,
    timeAgo: "5 hours ago",
  },
  {
    id: "3",
    user: {
      username: "design.inspo",
      avatar: "https://i.pravatar.cc/150?img=44",
      isFollowing: true,
    },
    image:
      "https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&w=800&q=80",
    likes: 432,
    caption: "Minimalist UI design patterns for modern apps.",
    comments: 56,
    timeAgo: "1 day ago",
  },
];

const PostItem = ({ post }: { post: (typeof DUMMY_POSTS)[0] }) => {
  const { width } = useWindowDimensions();
  const [liked, setLiked] = useState(false);
  const [following, setFollowing] = useState(post.user.isFollowing);

  return (
    <View style={styles.postContainer}>
      {/* Post Header */}
      <View style={styles.postHeader}>
        <View style={styles.userInfo}>
          <Image
            source={{ uri: post.user.avatar }}
            style={styles.avatar}
            contentFit="cover"
          />
          <Text style={styles.username}>{post.user.username}</Text>
          {!following && (
            <TouchableOpacity onPress={() => setFollowing(true)}>
              <Text style={styles.followButton}>• Follow</Text>
            </TouchableOpacity>
          )}
        </View>
        <TouchableOpacity>
          <Ionicons name="ellipsis-horizontal" size={20} color="#000" />
        </TouchableOpacity>
      </View>

      {/* Post Image */}
      <Image
        source={{ uri: post.image }}
        style={{ width, height: width }} // 1:1 Aspect ratio
        contentFit="cover"
      />

      {/* Post Actions */}
      <View style={styles.postActions}>
        <View style={styles.actionLeft}>
          <TouchableOpacity
            onPress={() => setLiked(!liked)}
            style={styles.actionIcon}
          >
            <Ionicons
              name={liked ? "heart" : "heart-outline"}
              size={26}
              color={liked ? "#FF3040" : "#000"}
            />
          </TouchableOpacity>
          <TouchableOpacity style={styles.actionIcon}>
            <Ionicons name="chatbubble-outline" size={24} color="#000" />
          </TouchableOpacity>
          <TouchableOpacity style={styles.actionIcon}>
            <Ionicons name="paper-plane-outline" size={24} color="#000" />
          </TouchableOpacity>
        </View>
        <TouchableOpacity>
          <Ionicons name="bookmark-outline" size={24} color="#000" />
        </TouchableOpacity>
      </View>

      {/* Post Details (Likes, Caption, Comments) */}
      <View style={styles.postDetails}>
        <Text style={styles.likesText}>
          {liked ? post.likes + 1 : post.likes} likes
        </Text>

        <View style={styles.captionContainer}>
          <Text style={styles.captionUsername}>{post.user.username} </Text>
          <Text style={styles.captionText}>{post.caption}</Text>
        </View>

        <TouchableOpacity>
          <Text style={styles.commentsText}>
            View all {post.comments} comments
          </Text>
        </TouchableOpacity>

        <Text style={styles.timeAgoText}>{post.timeAgo}</Text>
      </View>
    </View>
  );
};

export default function HomeScreen() {
  const [activeTab, setActiveTab] = useState<"ForYou" | "Following">("ForYou");
  const [posts, setPosts] = useState(DUMMY_POSTS);
  const [isLoading, setIsLoading] = useState(false);

  const loadMorePosts = () => {
    if (isLoading) return;

    setIsLoading(true);

    // Simulate a network request delay
    setTimeout(() => {
      const nextPosts = DUMMY_POSTS.map((post) => ({
        ...post,
        id: `${post.id}-${Date.now()}-${Math.random()}`, // Ensure unique IDs for infinite scroll
      }));

      setPosts((prevPosts) => [...prevPosts, ...nextPosts]);
      setIsLoading(false);
    }, 1500);
  };

  const renderFooter = () => {
    if (!isLoading) return null;
    return (
      <View style={styles.footerLoader}>
        <ActivityIndicator size="small" color="#999999" />
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container} edges={["top"]}>
      {/* Feed Header */}
      <View style={styles.feedHeader}>
        <Text style={styles.logoText}>Instagram</Text>
        <View style={styles.headerIcons}>
          <TouchableOpacity style={styles.headerIcon}>
            <Ionicons name="heart-outline" size={24} color="#000" />
          </TouchableOpacity>
          <TouchableOpacity style={styles.headerIcon}>
            <Ionicons
              name="chatbubble-ellipses-outline"
              size={24}
              color="#000"
            />
          </TouchableOpacity>
        </View>
      </View>

      {/* Feed Tabs (For You / Following) */}
      <View style={styles.tabsContainer}>
        <TouchableOpacity onPress={() => setActiveTab("ForYou")}>
          <Text
            style={[
              styles.tabText,
              activeTab === "ForYou" && styles.activeTabText,
            ]}
          >
            For you
          </Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => setActiveTab("Following")}>
          <Text
            style={[
              styles.tabText,
              activeTab === "Following" && styles.activeTabText,
            ]}
          >
            Following
          </Text>
        </TouchableOpacity>
      </View>

      {/* Feed List */}
      <FlatList
        data={posts}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <PostItem post={item} />}
        showsVerticalScrollIndicator={false}
        onEndReached={loadMorePosts}
        onEndReachedThreshold={0.5}
        ListFooterComponent={renderFooter}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },
  feedHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  logoText: {
    fontSize: 24,
    fontFamily: "System",
    fontWeight: "bold",
    fontStyle: "italic", // Approximation for Instagram style logo
  },
  headerIcons: {
    flexDirection: "row",
  },
  headerIcon: {
    marginLeft: 16,
  },
  tabsContainer: {
    flexDirection: "row",
    paddingHorizontal: 16,
    paddingBottom: 10,
    borderBottomWidth: 1,
    borderBottomColor: "#EFEFEF",
    gap: 20,
  },
  tabText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#999999",
  },
  activeTabText: {
    color: "#000000",
  },
  postContainer: {
    paddingBottom: 20,
  },
  postHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  userInfo: {
    flexDirection: "row",
    alignItems: "center",
  },
  avatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
    marginRight: 10,
    backgroundColor: "#EFEFEF",
  },
  username: {
    fontWeight: "600",
    fontSize: 14,
  },
  followButton: {
    fontWeight: "600",
    fontSize: 14,
    color: "#0066CC",
    marginLeft: 6,
  },
  postActions: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  actionLeft: {
    flexDirection: "row",
    alignItems: "center",
  },
  actionIcon: {
    marginRight: 16,
  },
  postDetails: {
    paddingHorizontal: 12,
  },
  likesText: {
    fontWeight: "600",
    fontSize: 14,
    marginBottom: 6,
  },
  captionContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    marginBottom: 4,
  },
  captionUsername: {
    fontWeight: "600",
    fontSize: 14,
  },
  captionText: {
    fontSize: 14,
    lineHeight: 18,
  },
  commentsText: {
    color: "#666666",
    fontSize: 14,
    marginBottom: 4,
  },
  timeAgoText: {
    color: "#999999",
    fontSize: 12,
  },
  footerLoader: {
    paddingVertical: 20,
    alignItems: "center",
  },
});
