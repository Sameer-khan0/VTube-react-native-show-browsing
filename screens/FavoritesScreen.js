import React, { useContext, useState } from "react";
import {
  View,
  FlatList,
  Image,
  TouchableOpacity,
  Dimensions,
  StyleSheet,
  Alert,
  RefreshControl,
} from "react-native";
import {
  Text,
  Button,
  Card,
  IconButton,
  Searchbar,
  Chip,
  Surface,
  FAB,
  Menu,
  Divider,
} from "react-native-paper";
import { StatusBar } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { FavoritesContext } from "../context";
import Icon from "react-native-vector-icons/MaterialIcons";

const { width } = Dimensions.get("window");

export default function FavoritesScreen() {
  const { favorites, toggleFavorite } = useContext(FavoritesContext);
  const navigation = useNavigation();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedGenre, setSelectedGenre] = useState("All");
  const [viewMode, setViewMode] = useState("grid");
  const [sortBy, setSortBy] = useState("name"); 
  const [menuVisible, setMenuVisible] = useState(false);
  const [refreshing, setRefreshing] = useState(false);

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: "#f8f9fa",
    },
    header: {
      backgroundColor: "#ffffff",
      paddingTop: 20,
      paddingBottom: 16,
      paddingHorizontal: 16,
      elevation: 2,
      shadowColor: "#000",
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.1,
      shadowRadius: 4,
    },
    headerTitle: {
      fontSize: 32,
      fontWeight: "800",
      color: "#1a1a1a",
      marginBottom: 8,
      letterSpacing: -0.5,
      marginTop: 10,
    },
    headerSubtitle: {
      fontSize: 16,
      color: "#666666",
      marginBottom: 20,
    },
    searchContainer: {
      backgroundColor: "#f5f5f5",
      borderRadius: 12,
      elevation: 0,
      marginBottom: 12,
    },
    filterContainer: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
    },
    filterLeft: {
      flex: 1,
    },
    filterButtons: {
      flexDirection: "row",
      alignItems: "center",
    },
    viewToggle: {
      marginLeft: 8,
    },
    genresScrollView: {
      marginVertical: 12,
    },
    genresList: {
      paddingHorizontal: 16,
    },
    chip: {
      marginRight: 8,
      borderRadius: 20,
      backgroundColor: "#f0f0f0",
    },
    selectedChip: {
      backgroundColor: "#007AFF",
    },
    statsContainer: {
      flexDirection: "row",
      backgroundColor: "#ffffff",
      paddingVertical: 16,
      paddingHorizontal: 16,
      marginBottom: 2,
    },
    statItem: {
      flex: 1,
      alignItems: "center",
    },
    statNumber: {
      fontSize: 24,
      fontWeight: "800",
      color: "#007AFF",
    },
    statLabel: {
      fontSize: 12,
      color: "#666666",
      fontWeight: "600",
      marginTop: 4,
    },
    contentContainer: {
      flex: 1,
      backgroundColor: "#ffffff",
    },
    // Grid View Styles
    gridContainer: {
      paddingHorizontal: 8,
      paddingTop: 16,
    },
    gridItem: {
      flex: 1,
      margin: 8,
      borderRadius: 12,
      overflow: "hidden",
      backgroundColor: "#ffffff",
      elevation: 3,
      shadowColor: "#000",
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.1,
      shadowRadius: 4,
    },
    gridImage: {
      width: "100%",
      height: 200,
    },
    gridInfo: {
      padding: 12,
    },
    gridTitle: {
      fontSize: 14,
      fontWeight: "600",
      color: "#1a1a1a",
      marginBottom: 4,
      textAlign: "center",
    },
    gridGenres: {
      fontSize: 12,
      color: "#666666",
      textAlign: "center",
    },
    favoriteButton: {
      position: "absolute",
      top: 8,
      right: 8,
      backgroundColor: "rgba(255, 255, 255, 0.9)",
      borderRadius: 20,
    },
    // List View Styles
    listItem: {
      flexDirection: "row",
      marginHorizontal: 16,
      marginVertical: 6,
      backgroundColor: "#ffffff",
      borderRadius: 12,
      overflow: "hidden",
      elevation: 2,
      shadowColor: "#000",
      shadowOffset: { width: 0, height: 1 },
      shadowOpacity: 0.1,
      shadowRadius: 2,
    },
    listImage: {
      width: 100,
      height: 140,
    },
    listInfo: {
      flex: 1,
      padding: 16,
      justifyContent: "space-between",
    },
    listTitle: {
      fontSize: 18,
      fontWeight: "700",
      color: "#1a1a1a",
      marginBottom: 4,
    },
    listNetwork: {
      fontSize: 14,
      color: "#007AFF",
      fontWeight: "600",
      marginBottom: 8,
    },
    listGenres: {
      fontSize: 13,
      color: "#666666",
      marginBottom: 8,
    },
    listSummary: {
      fontSize: 13,
      color: "#888888",
      lineHeight: 18,
    },
    ratingContainer: {
      flexDirection: "row",
      alignItems: "center",
      backgroundColor: "#f0f0f0",
      paddingHorizontal: 8,
      paddingVertical: 4,
      borderRadius: 12,
      alignSelf: "flex-start",
      marginTop: 8,
    },
    ratingText: {
      fontSize: 12,
      fontWeight: "600",
      color: "#333333",
      marginLeft: 4,
    },
    // Empty State
    emptyContainer: {
      flex: 1,
      justifyContent: "center",
      alignItems: "center",
      paddingHorizontal: 40,
      paddingVertical: 60,
    },
    emptyIcon: {
      marginBottom: 20,
    },
    emptyTitle: {
      fontSize: 24,
      fontWeight: "700",
      color: "#1a1a1a",
      marginBottom: 8,
      textAlign: "center",
    },
    emptySubtitle: {
      fontSize: 16,
      color: "#666666",
      textAlign: "center",
      lineHeight: 24,
      marginBottom: 30,
    },
    exploreButton: {
      borderRadius: 12,
      paddingHorizontal: 24,
    },
    // FAB
    fab: {
      position: "absolute",
      margin: 16,
      right: 0,
      bottom: 0,
      backgroundColor: "#007AFF",
    },
    // Offline indicator
    offlineIndicator: {
      backgroundColor: "#ff6b6b",
      paddingVertical: 8,
      alignItems: "center",
    },
    offlineText: {
      color: "#ffffff",
      fontSize: 14,
      fontWeight: "600",
    },
  });

  const getAllGenres = () => {
    const genreSet = new Set(["All"]);
    favorites.forEach((show) => {
      show.genres?.forEach((genre) => genreSet.add(genre));
    });
    return Array.from(genreSet);
  };

  const getFilteredFavorites = () => {
    let filtered = favorites;

    if (searchQuery.trim()) {
      filtered = filtered.filter(
        (show) =>
          show.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          show.genres?.some((genre) =>
            genre.toLowerCase().includes(searchQuery.toLowerCase())
          )
      );
    }

    if (selectedGenre !== "All") {
      filtered = filtered.filter((show) =>
        show.genres?.includes(selectedGenre)
      );
    }

    return filtered.sort((a, b) => {
      switch (sortBy) {
        case "rating":
          return (b.rating?.average || 0) - (a.rating?.average || 0);
        case "name":
          return a.name.localeCompare(b.name);
        default:
          return a.name.localeCompare(b.name);
      }
    });
  };

  const handleRemoveFavorite = (show) => {
    Alert.alert(
      "Remove from Favorites",
      `Are you sure you want to remove "${show.name}" from your favorites?`,
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Remove",
          style: "destructive",
          onPress: () => toggleFavorite(show),
        },
      ]
    );
  };

  const handleClearAll = () => {
    Alert.alert(
      "Clear All Favorites",
      "Are you sure you want to remove all shows from your favorites?",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Clear All",
          style: "destructive",
          onPress: () => {
            favorites.forEach((show) => toggleFavorite(show));
          },
        },
      ]
    );
  };

  const onRefresh = () => {
    setRefreshing(true);
    setTimeout(() => {
      setRefreshing(false);
    }, 1000);
  };

  const renderGridItem = ({ item }) => (
    <TouchableOpacity
      style={styles.gridItem}
      onPress={() =>
        navigation.navigate("HomeTab", {
          screen: "Details",
          params: { show: item },
        })
      }
    >
      <Image
        source={{ uri: item.image?.medium || item.image?.original }}
        style={styles.gridImage}
        resizeMode="cover"
      />
      <IconButton
        icon="heart"
        iconColor="#ff4757"
        size={20}
        style={styles.favoriteButton}
        onPress={() => handleRemoveFavorite(item)}
      />
      <View style={styles.gridInfo}>
        <Text style={styles.gridTitle} numberOfLines={2}>
          {item.name}
        </Text>
        <Text style={styles.gridGenres} numberOfLines={1}>
          {item.genres?.join(" • ") || "No genres"}
        </Text>
      </View>
    </TouchableOpacity>
  );

  const renderListItem = ({ item }) => (
    <TouchableOpacity
      style={styles.listItem}
      onPress={() => navigation.navigate("Details", { show: item })}
    >
      <Image
        source={{ uri: item.image?.medium || item.image?.original }}
        style={styles.listImage}
        resizeMode="cover"
      />
      <View style={styles.listInfo}>
        <View>
          <Text style={styles.listTitle} numberOfLines={2}>
            {item.name}
          </Text>
          {item.network?.name && (
            <Text style={styles.listNetwork}>{item.network.name}</Text>
          )}
          <Text style={styles.listGenres} numberOfLines={1}>
            {item.genres?.join(" • ") || "No genres"}
          </Text>
          {item.rating?.average && (
            <View style={styles.ratingContainer}>
              <Icon name="star" size={14} color="#ffd700" />
              <Text style={styles.ratingText}>{item.rating.average}/10</Text>
            </View>
          )}
        </View>
        <IconButton
          icon="heart"
          iconColor="#ff4757"
          size={24}
          onPress={() => handleRemoveFavorite(item)}
          style={{ alignSelf: "flex-end", margin: 0 }}
        />
      </View>
    </TouchableOpacity>
  );

  const renderGenreChip = ({ item }) => (
    <Chip
      selected={selectedGenre === item}
      onPress={() => setSelectedGenre(item)}
      style={[styles.chip, selectedGenre === item && styles.selectedChip]}
      textStyle={{
        color: selectedGenre === item ? "#ffffff" : "#333333",
        fontWeight: selectedGenre === item ? "600" : "normal",
      }}
    >
      {item}
    </Chip>
  );

  const filteredFavorites = getFilteredFavorites();
  const genres = getAllGenres();
  const totalShows = favorites.length;
  const averageRating =
    favorites.length > 0
      ? favorites.reduce((sum, show) => sum + (show.rating?.average || 0), 0) /
        favorites.length
      : 0;

  if (favorites.length === 0) {
    return (
      <View style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.headerTitle}>My Favorites</Text>
          <Text style={styles.headerSubtitle}>
            Your favorite shows collection
          </Text>
        </View>

        <View style={styles.emptyContainer}>
          <Icon
            name="favorite-border"
            size={80}
            color="#ccc"
            style={styles.emptyIcon}
          />
          <Text style={styles.emptyTitle}>No Favorites Yet</Text>
          
          <Button
            mode="contained"
            onPress={() => navigation.navigate("Home")}
            style={styles.exploreButton}
            buttonColor="#007AFF"
          >
            Explore Shows
          </Button>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* Offline Indicator */}
      <View style={styles.offlineIndicator}>
        <Text style={styles.offlineText}>
          📱 Available Offline • {totalShows} Shows Saved
        </Text>
      </View>

      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>My Favorites</Text>
        <Text style={styles.headerSubtitle}>
          {totalShows} show{totalShows !== 1 ? "s" : ""} saved offline
        </Text>

        {/* Search */}
        <Searchbar
          placeholder="Search your favorites..."
          onChangeText={setSearchQuery}
          value={searchQuery}
          style={styles.searchContainer}
          iconColor="#007AFF"
        />

        {/* Filter Controls */}
        <View style={styles.filterContainer}>
          <View style={styles.filterLeft}>
            <Menu
              visible={menuVisible}
              onDismiss={() => setMenuVisible(false)}
              anchor={
                <Button
                  onPress={() => setMenuVisible(true)}
                  mode="outlined"
                  compact
                >
                  Sort: {sortBy === "name" ? "Name" : "Rating"}
                </Button>
              }
            >
              <Menu.Item
                onPress={() => {
                  setSortBy("name");
                  setMenuVisible(false);
                }}
                title="Sort by Name"
              />
              <Menu.Item
                onPress={() => {
                  setSortBy("rating");
                  setMenuVisible(false);
                }}
                title="Sort by Rating"
              />
            </Menu>
          </View>

          <View style={styles.filterButtons}>
            <IconButton
              icon={viewMode === "grid" ? "view-list" : "view-module"}
              onPress={() => setViewMode(viewMode === "grid" ? "list" : "grid")}
              style={styles.viewToggle}
            />
          </View>
        </View>
      </View>

      {/* Stats */}
      <View style={styles.statsContainer}>
        <View style={styles.statItem}>
          <Text style={styles.statNumber}>{totalShows}</Text>
          <Text style={styles.statLabel}>SHOWS</Text>
        </View>
        <View style={styles.statItem}>
          <Text style={styles.statNumber}>{averageRating.toFixed(1)}</Text>
          <Text style={styles.statLabel}>AVG RATING</Text>
        </View>
        <View style={styles.statItem}>
          <Text style={styles.statNumber}>{genres.length - 1}</Text>
          <Text style={styles.statLabel}>GENRES</Text>
        </View>
      </View>

      {/* Genre Filter */}
      {genres.length > 2 && (
        <View style={styles.genresScrollView}>
          <FlatList
            data={genres}
            keyExtractor={(item) => item}
            horizontal
            showsHorizontalScrollIndicator={false}
            renderItem={renderGenreChip}
            contentContainerStyle={styles.genresList}
          />
        </View>
      )}

      <View style={styles.contentContainer}>
        {filteredFavorites.length > 0 ? (
          <FlatList
            data={filteredFavorites}
            keyExtractor={(item) => item.id.toString()}
            renderItem={viewMode === "grid" ? renderGridItem : renderListItem}
            numColumns={viewMode === "grid" ? 2 : 1}
            key={viewMode} 
            columnWrapperStyle={
              viewMode === "grid" ? { justifyContent: "space-between" } : null
            }
            contentContainerStyle={
              viewMode === "grid"
                ? styles.gridContainer
                : { paddingVertical: 16 }
            }
            refreshControl={
              <RefreshControl
                refreshing={refreshing}
                onRefresh={onRefresh}
                colors={["#007AFF"]}
                tintColor="#007AFF"
              />
            }
            showsVerticalScrollIndicator={false}
          />
        ) : (
          <View style={styles.emptyContainer}>
            <Icon
              name="search-off"
              size={60}
              color="#ccc"
              style={styles.emptyIcon}
            />
            <Text style={styles.emptyTitle}>No Results Found</Text>
            <Text style={styles.emptySubtitle}>
              Try adjusting your search or filter criteria
            </Text>
          </View>
        )}
      </View>

      {/* FAB for Clear All */}
      {favorites.length > 0 && (
        <FAB
          icon="delete-sweep"
          style={styles.fab}
          onPress={handleClearAll}
          label="Clear All"
        />
      )}
    </View>
  );
}
