import { useEffect, useState, useRef } from "react";
import {
  View,
  FlatList,
  RefreshControl,
  Image,
  TouchableOpacity,
  Dimensions,
  ScrollView,
  StyleSheet,
} from "react-native";
import {
  Text,
  useTheme,
  ActivityIndicator,
  Chip,
  Searchbar,
  Button,
  Card,
  ProgressBar,
} from "react-native-paper";
import axios from "axios";
import { useNavigation } from "@react-navigation/native";
import Icon from "react-native-vector-icons/MaterialIcons";

const { width, height } = Dimensions.get("window");
const PAGE_SIZE = 12;

export default function HomeScreen() {
  const [shows, setShows] = useState([]);
  const [searchResults, setSearchResults] = useState([]);
  const [recentShows, setRecentShows] = useState([]);
  const [genres, setGenres] = useState([]);
  const [selectedGenre, setSelectedGenre] = useState("All");
  const [loading, setLoading] = useState(true);
  const [pageLoading, setPageLoading] = useState(false);
  const [searchLoading, setSearchLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [loadingMore, setLoadingMore] = useState(false);
  const [error, setError] = useState(null);
  const [currentPage, setCurrentPage] = useState(0);
  const [searchQuery, setSearchQuery] = useState("");
  const [isSearching, setIsSearching] = useState(false);
  const [totalPages, setTotalPages] = useState(0);
  const [hasMorePages, setHasMorePages] = useState(true);
  const searchTimeoutRef = useRef(null);
  const theme = useTheme();
  const navigation = useNavigation();

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: "#f8f9fa",
    },
    header: {
      marginTop: 20,
      backgroundColor: "#ffffff",
      paddingTop: 15,
      paddingBottom: 15,
      paddingHorizontal: 16,
      elevation: 3,
      shadowColor: "#000",
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.12,
      shadowRadius: 6,
      zIndex: 1000,
    },
    headerTitle: {
      fontSize: 32,
      fontWeight: "800",
      color: "#1a1a1a",
      marginBottom: 8,
      letterSpacing: -0.5,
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
    },
    searchBar: {
      backgroundColor: "transparent",
    },
    contentContainer: {
      flex: 1,
    },
    loadingOverlay: {
      position: "absolute",
      top: 0,
      left: 0,
      right: 0,
      backgroundColor: "rgba(248, 249, 250, 0.9)",
      paddingVertical: 12,
      zIndex: 999,
    },
    // Recent Shows Section
    recentSection: {
      backgroundColor: "#ffffff",
      marginBottom: 2,
      paddingVertical: 15,
    },
    sectionTitle: {
      fontSize: 20,
      fontWeight: "700",
      color: "#1a1a1a",
      marginHorizontal: 10,
      marginBottom: 10,
      letterSpacing: -0.3,
    },
    recentCard: {
      marginHorizontal: 8,
      borderRadius: 16,
      width: width * 0.4,
      overflow: "hidden",
      backgroundColor: "#ffffff",
      elevation: 1,
      shadowColor: "#000",
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.15,
      shadowRadius: 1,
    },
    recentImage: {
      width: "100%",
      height: 150,
    },
    recentInfo: {
      padding: 12,
      backgroundColor: "#ffffff",
    },
    recentTitle: {
      fontSize: 14,
      fontWeight: "600",
      color: "#1a1a1a",
      marginBottom: 4,
    },
    recentGenres: {
      fontSize: 12,
      color: "#666666",
    },
    // Genre Filter
    genreContainer: {
      backgroundColor: "#ffffff",
      paddingVertical: 16,
      marginBottom: 2,
    },
    genreTitle: {
      fontSize: 18,
      fontWeight: "600",
      color: "#1a1a1a",
      marginHorizontal: 16,
      marginBottom: 12,
    },
    genreList: {
      paddingHorizontal: 16,
    },
    chip: {
      marginRight: 8,
      borderRadius: 20,
      backgroundColor: "#f0f0f0",
      borderColor: "transparent",
    },
    selectedChip: {
      backgroundColor: "#007AFF",
    },
    // Search Results
    searchSection: {
      backgroundColor: "#ffffff",
      flex: 1,
      paddingTop: 16,
    },
    searchResultsTitle: {
      fontSize: 20,
      fontWeight: "600",
      color: "#1a1a1a",
      marginHorizontal: 16,
      marginBottom: 16,
    },
    searchResultCard: {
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
      borderWidth: 1,
      borderColor: "#f0f0f0",
    },
    searchResultImage: {
      width: 80,
      height: 100,
    },
    searchResultInfo: {
      flex: 1,
      padding: 12,
      justifyContent: "center",
    },
    searchResultTitle: {
      fontSize: 16,
      fontWeight: "600",
      color: "#1a1a1a",
      marginBottom: 4,
    },
    searchResultGenres: {
      fontSize: 13,
      color: "#007AFF",
      fontWeight: "500",
    },
    // All Shows Grid
    showsSection: {
      backgroundColor: "#ffffff",
      flex: 1,
      paddingTop: 16,
    },
    showsGrid: {
      paddingHorizontal: 8,
      paddingBottom: 100, // Extra space for pagination
    },
    showGridItem: {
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
    showGridImage: {
      width: "100%",
      height: 160,
    },
    showGridInfo: {
      padding: 12,
      backgroundColor: "#ffffff",
    },
    showGridTitle: {
      fontSize: 14,
      fontWeight: "600",
      color: "#1a1a1a",
      marginBottom: 4,
      textAlign: "center",
    },
    showGridGenres: {
      fontSize: 12,
      color: "#666666",
      textAlign: "center",
    },
    ratingBadge: {
      position: "absolute",
      top: 8,
      right: 8,
      backgroundColor: "rgba(0, 0, 0, 0.8)",
      paddingHorizontal: 8,
      paddingVertical: 4,
      borderRadius: 12,
    },
    ratingText: {
      color: "#ffffff",
      fontSize: 12,
      fontWeight: "bold",
    },
    // Loading States
    loadingContainer: {
      flex: 1,
      justifyContent: "center",
      alignItems: "center",
      backgroundColor: "#f8f9fa",
    },
    loadingText: {
      marginTop: 16,
      fontSize: 16,
      color: "#666666",
      textAlign: "center",
    },
    loadingMoreContainer: {
      paddingVertical: 20,
      alignItems: "center",
      backgroundColor: "#ffffff",
    },
    loadingMoreText: {
      marginTop: 8,
      fontSize: 14,
      color: "#666666",
    },
    // Pagination
    paginationContainer: {
      backgroundColor: "#ffffff",
      paddingHorizontal: 10,
      paddingVertical: 10,
      borderTopWidth: 1,
      borderTopColor: "#f0f0f0",
      elevation: 2,
      shadowColor: "#000",
      shadowOffset: { width: 0, height: -2 },
      shadowOpacity: 0.1,
      shadowRadius: 4,
    },
    paginationTop: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
      marginBottom: 12,
    },
    pageInfo: {
      alignItems: "center",
    },
    pageText: {
      fontSize: 16,
      fontWeight: "700",
      color: "#1a1a1a",
    },
    totalText: {
      fontSize: 13,
      color: "#666666",
      marginTop: 2,
    },
    paginationButtons: {
      flexDirection: "row",
      justifyContent: "center",
      gap: 12,
    },
    paginationButton: {
      borderRadius: 8,
      minWidth: 100,
    },
    jumpToContainer: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "center",
      marginTop: 12,
      gap: 8,
    },
    jumpButton: {
      paddingHorizontal: 8,
      paddingVertical: 4,
      borderRadius: 6,
      backgroundColor: "#f0f0f0",
    },
    jumpButtonActive: {
      backgroundColor: "#007AFF",
    },
    jumpButtonText: {
      fontSize: 12,
      color: "#666666",
      fontWeight: "600",
    },
    jumpButtonTextActive: {
      color: "#ffffff",
    },
    // Empty States
    emptyState: {
      flex: 1,
      justifyContent: "center",
      alignItems: "center",
      paddingVertical: 60,
      paddingHorizontal: 40,
    },
    emptyIcon: {
      marginBottom: 16,
    },
    emptyStateText: {
      fontSize: 16,
      color: "#666666",
      textAlign: "center",
      lineHeight: 24,
    },
    errorContainer: {
      backgroundColor: "#ffe6e6",
      marginHorizontal: 16,
      marginVertical: 8,
      padding: 16,
      borderRadius: 12,
      borderLeftWidth: 4,
      borderLeftColor: "#ff4757",
    },
    errorText: {
      color: "#d63031",
      fontSize: 14,
      fontWeight: "600",
    },
    retryButton: {
      marginTop: 8,
      alignSelf: "flex-start",
    },
  });

  const MAX_SHOWS = 30;
  const TOTAL_TVMAZE_PAGES = 260; // TVMaze currently has ~260 pages

  const fetchShows = async (
    pageNum = 0,
    isLoadMore = false,
    isRefresh = false
  ) => {
    try {
      if (isLoadMore) {
        setLoadingMore(true);
      } else {
        setPageLoading(true);
        if (pageNum === 0) setLoading(true);
      }

      // If refreshing, pick a random page number
      if (isRefresh) {
        pageNum = Math.floor(Math.random() * TOTAL_TVMAZE_PAGES);
      }

      const response = await axios.get(
        `https://api.tvmaze.com/shows?page=${pageNum}`
      );

      let newShows = response.data.slice(0, 20); // each page has 250, limit to 20 per request

      if (newShows.length === 0) {
        setHasMorePages(false);
        return;
      }

      let updatedShows;

      if (isLoadMore) {
        updatedShows = [...shows, ...newShows].slice(0, MAX_SHOWS);
      } else {
        updatedShows = newShows.slice(0, MAX_SHOWS);
      }

      setShows(updatedShows);
      setRecentShows(updatedShows.slice(-8).reverse());

      // Update genres
      const genreSet = new Set(["All"]);
      updatedShows.forEach((show) =>
        show.genres.forEach((g) => genreSet.add(g))
      );
      setGenres(["All", ...Array.from(genreSet).filter((g) => g !== "All")]);

      if (updatedShows.length >= MAX_SHOWS) {
        setHasMorePages(false);
      }

      setError(null);
    } catch (err) {
      console.error("Fetch error:", err);
      setError("Failed to load shows. Please try again.");
    } finally {
      setLoading(false);
      setPageLoading(false);
      setLoadingMore(false);
      setRefreshing(false);
    }
  };

  const searchShows = async (query) => {
    if (!query.trim()) {
      setSearchResults([]);
      setIsSearching(false);
      return;
    }

    try {
      setSearchLoading(true);
      setIsSearching(true);

      const response = await axios.get(
        `https://api.tvmaze.com/search/shows?q=${encodeURIComponent(query)}`
      );

      const results = response.data.map((item) => item.show);
      setSearchResults(results);
    } catch (err) {
      console.error("Search failed:", err);
      setSearchResults([]);
    } finally {
      setSearchLoading(false);
    }
  };

  const handleSearch = (query) => {
    setSearchQuery(query);

    // Clear previous timeout
    if (searchTimeoutRef.current) {
      clearTimeout(searchTimeoutRef.current);
    }

    // Debounce search with 400ms delay
    searchTimeoutRef.current = setTimeout(() => {
      searchShows(query);
    }, 400);
  };

  const getFilteredShows = () => {
    if (selectedGenre === "All") return shows;
    return shows.filter((show) => show.genres.includes(selectedGenre));
  };

  const handleGenreFilter = (genre) => {
    setSelectedGenre(genre);
    setIsSearching(false);
    setSearchQuery("");
    setSearchResults([]);
    // Reset to first page when changing genre
    setCurrentPage(0);
    fetchShows(0);
  };

  const goToPreviousPage = () => {
    if (currentPage > 0) {
      const newPage = currentPage - 1;
      setCurrentPage(newPage);
      fetchShows(newPage);
      // Scroll to top
      setTimeout(() => {
        if (scrollViewRef.current) {
          scrollViewRef.current.scrollTo({ y: 0, animated: true });
        }
      }, 100);
    }
  };

  const goToNextPage = () => {
    if (currentPage < totalPages - 1 && hasMorePages) {
      const newPage = currentPage + 1;
      setCurrentPage(newPage);
      fetchShows(newPage);
      // Scroll to top
      setTimeout(() => {
        if (scrollViewRef.current) {
          scrollViewRef.current.scrollTo({ y: 0, animated: true });
        }
      }, 100);
    }
  };

  const jumpToPage = (pageNum) => {
    if (pageNum !== currentPage && pageNum >= 0 && pageNum < totalPages) {
      setCurrentPage(pageNum);
      fetchShows(pageNum);
      setTimeout(() => {
        if (scrollViewRef.current) {
          scrollViewRef.current.scrollTo({ y: 0, animated: true });
        }
      }, 100);
    }
  };

  const loadMoreShows = () => {
    if (!loadingMore && hasMorePages && currentPage < totalPages - 1) {
      const nextPage = currentPage + 1;
      setCurrentPage(nextPage);
      fetchShows(nextPage, true); // Load more instead of replacing
    }
  };

  const scrollViewRef = useRef(null);

  useEffect(() => {
    fetchShows(0);

    // Cleanup timeout on unmount
    return () => {
      if (searchTimeoutRef.current) {
        clearTimeout(searchTimeoutRef.current);
      }
    };
  }, []);

  const onRefresh = () => {
    setRefreshing(true);
    setCurrentPage(0);
    setHasMorePages(true);
    fetchShows(0, false, true);
  };

  const renderRecentItem = ({ item }) => (
    <TouchableOpacity
      onPress={() => navigation.navigate("Details", { show: item })}
      style={styles.recentCard}
    >
      <Image
        source={{ uri: item.image?.medium || item.image?.original }}
        style={styles.recentImage}
        resizeMode="cover"
      />
      {item.rating?.average && (
        <View style={styles.ratingBadge}>
          <Text style={styles.ratingText}>★ {item.rating.average}</Text>
        </View>
      )}
      <View style={styles.recentInfo}>
        <Text style={styles.recentTitle} numberOfLines={1}>
          {item.name}
        </Text>
        <Text style={styles.recentGenres} numberOfLines={1}>
          {item.genres.join(" • ") || "No genres"}
        </Text>
      </View>
    </TouchableOpacity>
  );

  const renderSearchResult = ({ item }) => (
    <TouchableOpacity
      onPress={() => navigation.navigate("Details", { show: item })}
      style={styles.searchResultCard}
    >
      <Image
        source={{ uri: item.image?.medium }}
        style={styles.searchResultImage}
        resizeMode="cover"
      />
      <View style={styles.searchResultInfo}>
        <Text style={styles.searchResultTitle} numberOfLines={2}>
          {item.name}
        </Text>
        <Text style={styles.searchResultGenres} numberOfLines={1}>
          {item.genres.join(" • ") || "No genres"}
        </Text>
      </View>
    </TouchableOpacity>
  );

  const renderShowGridItem = ({ item }) => (
    <TouchableOpacity
      onPress={() => navigation.navigate("Details", { show: item })}
      style={styles.showGridItem}
    >
      <Image
        source={{ uri: item.image?.medium }}
        style={styles.showGridImage}
        resizeMode="cover"
      />
      {item.rating?.average && (
        <View style={styles.ratingBadge}>
          <Text style={styles.ratingText}>★ {item.rating.average}</Text>
        </View>
      )}
      <View style={styles.showGridInfo}>
        <Text style={styles.showGridTitle} numberOfLines={2}>
          {item.name}
        </Text>
        <Text style={styles.showGridGenres} numberOfLines={1}>
          {item.genres.join(" • ") || "No genres"}
        </Text>
      </View>
    </TouchableOpacity>
  );

  const renderGenreChip = ({ item }) => (
    <Chip
      selected={selectedGenre === item}
      onPress={() => handleGenreFilter(item)}
      style={[styles.chip, selectedGenre === item && styles.selectedChip]}
      textStyle={{
        color: selectedGenre === item ? "#ffffff" : "#333333",
        fontWeight: selectedGenre === item ? "600" : "normal",
      }}
    >
      {item}
    </Chip>
  );

  const renderLoadMoreFooter = () => {
    if (!loadingMore) return null;

    return (
      <View style={styles.loadingMoreContainer}>
        <ActivityIndicator size="small" color="#007AFF" />
        <Text style={styles.loadingMoreText}>Loading more shows...</Text>
      </View>
    );
  };

  const getJumpToPages = () => {
    const pages = [];
    const start = Math.max(0, currentPage - 2);
    const end = Math.min(totalPages - 1, currentPage + 2);

    for (let i = start; i <= end; i++) {
      pages.push(i);
    }
    return pages;
  };

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#007AFF" />
        <Text style={styles.loadingText}>
          Loading amazing shows...{"\n"}Please wait while we fetch the latest
          content
        </Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* Header with Search */}
      <View style={styles.header}>
        <Searchbar
          placeholder="Search shows..."
          onChangeText={handleSearch}
          value={searchQuery}
          style={styles.searchContainer}
          inputStyle={styles.searchBar}
          iconColor="#007AFF"
          loading={searchLoading}
        />
      </View>

      {/* Page Loading Indicator */}
      {pageLoading && (
        <View style={styles.loadingOverlay}>
          <ProgressBar indeterminate color="#007AFF" />
        </View>
      )}

      {/* Error Message */}
      {error && (
        <View style={styles.errorContainer}>
          <Text style={styles.errorText}>{error}</Text>
          <Button
            mode="text"
            onPress={() => fetchShows(currentPage)}
            style={styles.retryButton}
            textColor="#d63031"
          >
            Retry
          </Button>
        </View>
      )}

      <ScrollView
        ref={scrollViewRef}
        style={styles.contentContainer}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            colors={["#007AFF"]}
            tintColor="#007AFF"
            title="Pull to refresh"
            titleColor="#666666"
          />
        }
      >
        {isSearching && searchQuery ? (
          <View style={styles.searchSection}>
            <Text style={styles.searchResultsTitle}>
              Search Results{" "}
              {searchResults.length > 0 && `(${searchResults.length})`}
            </Text>

            {searchResults.length > 0 ? (
              <FlatList
                data={searchResults}
                keyExtractor={(item) => `search-${item.id.toString()}`}
                renderItem={renderSearchResult}
                scrollEnabled={false}
              />
            ) : (
              <View style={styles.emptyState}>
                <Icon
                  name="search-off"
                  size={60}
                  color="#ccc"
                  style={styles.emptyIcon}
                />
                <Text style={styles.emptyStateText}>
                  No shows found for "{searchQuery}"{"\n"}
                  Try searching with different keywords
                </Text>
              </View>
            )}
          </View>
        ) : (
          <>
            <View style={styles.recentSection}>
              <Text style={styles.sectionTitle}>Recently Added</Text>
              <FlatList
                data={recentShows}
                keyExtractor={(item) => `recent-${item.id.toString()}`}
                horizontal
                showsHorizontalScrollIndicator={false}
                renderItem={renderRecentItem}
                contentContainerStyle={{ paddingHorizontal: 8 }}
              />
            </View>

            {/* Genre Filter */}
            <View style={styles.genreContainer}>
              {/* <Text style={styles.genreTitle}>Browse by Genre</Text> */}
              <FlatList
                data={genres}
                keyExtractor={(item) => item}
                horizontal
                showsHorizontalScrollIndicator={false}
                renderItem={renderGenreChip}
                contentContainerStyle={styles.genreList}
              />
            </View>

            {/* All Shows Grid */}
            <View style={styles.showsSection}>
              <Text style={styles.sectionTitle}>
                {selectedGenre === "All"
                  ? "All Shows"
                  : `${selectedGenre} Shows`}
              </Text>

              <FlatList
                data={getFilteredShows()}
                keyExtractor={(item) => item.id.toString().toString()}
                renderItem={renderShowGridItem}
                numColumns={2}
                columnWrapperStyle={{ justifyContent: "space-between" }}
                contentContainerStyle={styles.showsGrid}
                scrollEnabled={false}
                ListFooterComponent={renderLoadMoreFooter}
                onEndReached={loadMoreShows}
                onEndReachedThreshold={0.1}
              />
            </View>
          </>
        )}
      </ScrollView>
    </View>
  );
}
