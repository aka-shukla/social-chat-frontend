import React from "react";
import {
  StyleSheet,
  View,
  ScrollView,
  TouchableOpacity,
  FlatList,
  Dimensions,
} from "react-native";
import { Image } from "expo-image";
import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useNavigation } from "expo-router";
import { DrawerActions } from "@react-navigation/native";

const { width } = Dimensions.get("window");
const COLUMN_WIDTH = width / 3;

const DUMMY_POSTS = Array.from({ length: 18 }).map((_, i) => ({
  id: i.toString(),
  image: `https://picsum.photos/400?random=${i}`,
}));

const HIGHLIGHTS = [
  { id: "1", title: "Life", image: "https://picsum.photos/100?random=10" },
  { id: "2", title: "Work", image: "https://picsum.photos/100?random=11" },
  { id: "3", title: "Travel", image: "https://picsum.photos/100?random=12" },
  { id: "4", title: "Food", image: "https://picsum.photos/100?random=13" },
  { id: "5", title: "Gym", image: "https://picsum.photos/100?random=14" },
];

export default function AccountScreen() {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation();

  const renderPost = ({ item }: { item: (typeof DUMMY_POSTS)[0] }) => (
    <TouchableOpacity style={styles.postItem}>
      <Image
        source={{ uri: item.image }}
        style={styles.postImage}
        contentFit="cover"
      />
    </TouchableOpacity>
  );

  const Header = () => (
    <View>
      {/* Top Bar */}
      <View style={[styles.topBar, { paddingTop: insets.top }]}>
        <TouchableOpacity>
          <Ionicons name="lock-closed-outline" size={20} color="inherit" />
        </TouchableOpacity>
        <TouchableOpacity style={styles.usernameContainer}>
          <ThemedText type="defaultSemiBold">johndoe_dev</ThemedText>
          <Ionicons name="chevron-down" size={16} color="inherit" />
        </TouchableOpacity>
        <View style={styles.topBarRight}>
          <TouchableOpacity style={styles.iconButton}>
            <Ionicons name="add-circle-outline" size={28} color="inherit" />
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.iconButton}
            onPress={() => navigation.dispatch(DrawerActions.openDrawer())}
          >
            <Ionicons name="menu-outline" size={28} color="inherit" />
          </TouchableOpacity>
        </View>
      </View>

      {/* Profile Info Section */}
      <View style={styles.profileSection}>
        <View style={styles.mainInfoRow}>
          <View style={styles.avatarContainer}>
            <Image
              source={{ uri: "https://picsum.photos/200?random=50" }}
              style={styles.avatar}
              contentFit="cover"
            />
            <TouchableOpacity style={styles.addStoryButton}>
              <Ionicons name="add-circle" size={22} color="#0095f6" />
            </TouchableOpacity>
          </View>

          <View style={styles.statsContainer}>
            <View style={styles.statItem}>
              <ThemedText type="subtitle">124</ThemedText>
              <ThemedText style={styles.statLabel}>Posts</ThemedText>
            </View>
            <View style={styles.statItem}>
              <ThemedText type="subtitle">1.2K</ThemedText>
              <ThemedText style={styles.statLabel}>Followers</ThemedText>
            </View>
            <View style={styles.statItem}>
              <ThemedText type="subtitle">456</ThemedText>
              <ThemedText style={styles.statLabel}>Following</ThemedText>
            </View>
          </View>
        </View>

        {/* Bio Section */}
        <View style={styles.bioSection}>
          <ThemedText type="defaultSemiBold">John Doe</ThemedText>
          <ThemedText style={styles.bioText}>
            Building the future of mobile apps React Native & TypeScript San
            Francisco, CA
          </ThemedText>
          <TouchableOpacity>
            <ThemedText type="link" style={styles.linkText}>
              github.com/johndoe
            </ThemedText>
          </TouchableOpacity>
        </View>

        {/* Action Buttons */}
        <View style={styles.actionButtonsRow}>
          <TouchableOpacity style={styles.actionButton}>
            <ThemedText style={styles.actionButtonText}>
              Edit Profile
            </ThemedText>
          </TouchableOpacity>
          <TouchableOpacity style={styles.actionButton}>
            <ThemedText style={styles.actionButtonText}>
              Share Profile
            </ThemedText>
          </TouchableOpacity>
        </View>

        {/* Highlights */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.highlightsContainer}
          contentContainerStyle={styles.highlightsContent}
        >
          {HIGHLIGHTS.map((item) => (
            <View key={item.id} style={styles.highlightItem}>
              <View style={styles.highlightCircle}>
                <Image
                  source={{ uri: item.image }}
                  style={styles.highlightImage}
                />
              </View>
              <ThemedText style={styles.highlightTitle}>
                {item.title}
              </ThemedText>
            </View>
          ))}
          <View style={styles.highlightItem}>
            <View style={[styles.highlightCircle, styles.newHighlight]}>
              <Ionicons name="add" size={32} color="inherit" />
            </View>
            <ThemedText style={styles.highlightTitle}>New</ThemedText>
          </View>
        </ScrollView>
      </View>

      {/* Tabs Section */}
      <View style={styles.tabContainer}>
        <TouchableOpacity style={[styles.tabItem, styles.activeTab]}>
          <MaterialCommunityIcons name="grid" size={26} color="inherit" />
        </TouchableOpacity>
        <TouchableOpacity style={styles.tabItem}>
          <MaterialCommunityIcons
            name="movie-play-outline"
            size={26}
            color="#888"
          />
        </TouchableOpacity>
        <TouchableOpacity style={styles.tabItem}>
          <MaterialCommunityIcons
            name="account-outline"
            size={26}
            color="#888"
          />
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <ThemedView style={styles.container}>
      <FlatList
        data={DUMMY_POSTS}
        renderItem={renderPost}
        keyExtractor={(item) => item.id}
        numColumns={3}
        ListHeaderComponent={Header}
        showsVerticalScrollIndicator={false}
      />
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  topBar: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingBottom: 8,
  },
  usernameContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  topBarRight: {
    flexDirection: "row",
    alignItems: "center",
    gap: 16,
  },
  iconButton: {
    padding: 2,
  },
  profileSection: {
    paddingTop: 16,
  },
  mainInfoRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    gap: 24,
  },
  avatarContainer: {
    position: "relative",
  },
  avatar: {
    width: 86,
    height: 86,
    borderRadius: 43,
    borderWidth: 1,
    borderColor: "#ddd",
  },
  addStoryButton: {
    position: "absolute",
    bottom: -2,
    right: -2,
    backgroundColor: "white",
    borderRadius: 12,
  },
  statsContainer: {
    flexDirection: "row",
    flex: 1,
    justifyContent: "space-around",
  },
  statItem: {
    alignItems: "center",
  },
  statLabel: {
    fontSize: 13,
    color: "#666",
  },
  bioSection: {
    paddingHorizontal: 16,
    marginTop: 12,
  },
  bioText: {
    fontSize: 14,
    lineHeight: 20,
    marginTop: 2,
  },
  linkText: {
    fontSize: 14,
    marginTop: 2,
  },
  actionButtonsRow: {
    flexDirection: "row",
    paddingHorizontal: 16,
    marginTop: 16,
    gap: 8,
  },
  actionButton: {
    flex: 1,
    height: 36,
    borderRadius: 8,
    backgroundColor: "#efefef",
    justifyContent: "center",
    alignItems: "center",
  },
  actionButtonText: {
    fontSize: 14,
    fontWeight: "600",
  },
  highlightsContainer: {
    marginTop: 20,
  },
  highlightsContent: {
    paddingHorizontal: 16,
    gap: 16,
  },
  highlightItem: {
    alignItems: "center",
    gap: 6,
  },
  highlightCircle: {
    width: 64,
    height: 64,
    borderRadius: 32,
    borderWidth: 1,
    borderColor: "#ddd",
    padding: 3,
  },
  newHighlight: {
    justifyContent: "center",
    alignItems: "center",
    borderColor: "#888",
  },
  highlightImage: {
    width: "100%",
    height: "100%",
    borderRadius: 30,
  },
  highlightTitle: {
    fontSize: 12,
  },
  tabContainer: {
    flexDirection: "row",
    marginTop: 24,
    borderTopWidth: 0.5,
    borderColor: "#dbdbdb",
  },
  tabItem: {
    flex: 1,
    alignItems: "center",
    paddingVertical: 12,
  },
  activeTab: {
    borderBottomWidth: 1.5,
    borderColor: "inherit",
  },
  postItem: {
    width: COLUMN_WIDTH,
    height: COLUMN_WIDTH,
    padding: 0.5,
  },
  postImage: {
    width: "100%",
    height: "100%",
  },
});
