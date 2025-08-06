import React, { useContext, useState, useEffect } from 'react';
import {
  View,
  ScrollView,
  Image,
  Dimensions,
  StyleSheet,
  TouchableOpacity,
  Linking,
  StatusBar,
} from 'react-native';
import {
  Text,
  IconButton,
  Button,
  Card,
  Chip,
  Divider,
  Surface,
} from 'react-native-paper';
import { useNavigation, useRoute } from '@react-navigation/native';
import { LinearGradient } from 'expo-linear-gradient';
import { FavoritesContext } from '../context';

const { width, height } = Dimensions.get('window');

export default function DetailsScreen() {
  const navigation = useNavigation();
  const route = useRoute();
  const { show } = route.params;
  const { favorites, toggleFavorite } = useContext(FavoritesContext);
  const [imageLoaded, setImageLoaded] = useState(false);
  
  const isFavorite = favorites.some((fav) => fav.id === show.id);

  useEffect(() => {
    // Set status bar to light content for better visibility on image
    StatusBar.setBarStyle('light-content');
    return () => StatusBar.setBarStyle('default');
  }, []);

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: '#f8f9fa',
    },
    imageContainer: {
      position: 'relative',
      height: height * 0.4,
      overflow: 'hidden',
    },
    backgroundImage: {
      width: '100%',
      height: '100%',
      resizeMode: 'cover',
    },
    gradientOverlay: {
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      backgroundColor: 'rgba(0, 0, 0, 0.4)',
    },
    headerControls: {
      position: 'absolute',
      top: 20,
      left: 16,
      right: 16,
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      zIndex: 10,
    },
    backButton: {
      backgroundColor: 'rgba(0, 0, 0, 0.6)',
      borderRadius: 20,
    },
    favoriteButton: {
      backgroundColor: 'rgba(0, 0, 0, 0.6)',
      borderRadius: 20,
    },
    posterContainer: {
      position: 'absolute',
      bottom: 10,
      left: 20,
      zIndex: 5,
    },
    posterImage: {
      width: 120,
      height: 170,
      borderRadius: 12,
      elevation: 8,
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.3,
      shadowRadius: 8,
    },
    ratingBadge: {
      position: 'absolute',
      top: -10,
      right: -10,
      backgroundColor: '#007AFF',
      paddingHorizontal: 10,
      paddingVertical: 6,
      borderRadius: 20,
      elevation: 4,
    },
    ratingText: {
      color: '#ffffff',
      fontSize: 12,
      fontWeight: 'bold',
    },
    contentContainer: {
      flex: 1,
      marginTop: 10,
      backgroundColor: '#ffffff',
      paddingTop: 20,
    },
    titleContainer: {
      paddingLeft: 20,
      paddingRight: 20,
      paddingBottom: 20,
    },
    showTitle: {
      fontSize: 28,
      fontWeight: '800',
      color: '#1a1a1a',
      marginBottom: 8,
      letterSpacing: -0.5,
    },
    showNetwork: {
      fontSize: 16,
      color: '#666666',
      marginBottom: 4,
    },
    showStatus: {
      fontSize: 14,
      color: '#007AFF',
      fontWeight: '600',
    },
    genresContainer: {
      paddingHorizontal: 20,
      marginBottom: 20,
    },
    genresTitle: {
      fontSize: 18,
      fontWeight: '600',
      color: '#1a1a1a',
      marginBottom: 12,
    },
    genresRow: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      gap: 8,
    },
    genreChip: {
      backgroundColor: '#f0f8ff',
      borderColor: '#007AFF',
      borderWidth: 1,
    },
    genreChipText: {
      color: '#007AFF',
      fontWeight: '500',
    },
    infoSection: {
      marginBottom: 20,
    },
    sectionTitle: {
      fontSize: 20,
      fontWeight: '700',
      color: '#1a1a1a',
      marginHorizontal: 20,
      marginBottom: 16,
    },
    infoCard: {
      marginHorizontal: 20,
      borderRadius: 16,
      elevation: 2,
      backgroundColor: '#ffffff',
    },
    infoCardContent: {
      padding: 20,
    },
    infoRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      paddingVertical: 8,
    },
    infoLabel: {
      fontSize: 16,
      fontWeight: '600',
      color: '#666666',
      flex: 1,
    },
    infoValue: {
      fontSize: 16,
      fontWeight: '500',
      color: '#1a1a1a',
      flex: 2,
      textAlign: 'right',
    },
    summarySection: {
      marginBottom: 20,
    },
    summaryText: {
      fontSize: 16,
      lineHeight: 24,
      color: '#333333',
      marginHorizontal: 20,
      textAlign: 'justify',
    },
    scheduleCard: {
      marginHorizontal: 20,
      borderRadius: 16,
      elevation: 2,
      backgroundColor: '#ffffff',
      marginBottom: 20,
    },
    scheduleCardContent: {
      padding: 20,
      alignItems: 'center',
    },
    scheduleIcon: {
      backgroundColor: '#f0f8ff',
      borderRadius: 50,
      padding: 16,
      marginBottom: 12,
    },
    scheduleTitle: {
      fontSize: 18,
      fontWeight: '600',
      color: '#1a1a1a',
      marginBottom: 8,
    },
    scheduleText: {
      fontSize: 16,
      color: '#666666',
      textAlign: 'center',
    },
    actionButtons: {
      flexDirection: 'row',
      paddingHorizontal: 20,
      paddingVertical: 20,
      gap: 12,
    },
    primaryButton: {
      flex: 1,
      borderRadius: 12,
      elevation: 2,
    },
    secondaryButton: {
      flex: 1,
      borderRadius: 12,
      borderColor: '#007AFF',
      borderWidth: 1,
    },
    footer: {
      height: 20,
      backgroundColor: '#ffffff',
    },
    noImageContainer: {
      backgroundColor: '#f0f0f0',
      justifyContent: 'center',
      alignItems: 'center',
    },
    noImageText: {
      fontSize: 16,
      color: '#666666',
      textAlign: 'center',
    },
    loadingContainer: {
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      justifyContent: 'center',
      alignItems: 'center',
      backgroundColor: 'rgba(0, 0, 0, 0.1)',
    },
  });

  const handleFavoriteToggle = () => {
    toggleFavorite(show);
  };

  const handleWebsitePress = () => {
    if (show.url) {
      Linking.openURL(show.url);
    }
  };

  const getScheduleText = () => {
    if (show.schedule?.days?.length > 0 && show.schedule?.time) {
      const days = show.schedule.days.join(', ');
      return `${days} at ${show.schedule.time}`;
    }
    return 'Schedule not available';
  };

  const getStatusColor = (status) => {
    switch (status?.toLowerCase()) {
      case 'running': return '#4CAF50';
      case 'ended': return '#F44336';
      case 'in development': return '#FF9800';
      case 'to be determined': return '#9E9E9E';
      default: return '#666666';
    }
  };

  const cleanSummary = (summary) => {
    if (!summary) return 'No description available.';
    return summary.replace(/<[^>]*>/g, '').trim();
  };

  return (
    <View style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header Image Section */}
        <View style={styles.imageContainer}>
          {show.image?.original ? (
            <>
              <Image
                source={{ uri: show.image.original }}
                style={styles.backgroundImage}
                onLoad={() => setImageLoaded(true)}
              />
              <View style={styles.gradientOverlay} />
            </>
          ) : (
            <View style={[styles.backgroundImage, styles.noImageContainer]}>
              <Text style={styles.noImageText}>No Image Available</Text>
            </View>
          )}
          
          {/* Header Controls */}
          <View style={styles.headerControls}>
            <IconButton
              icon="arrow-left"
              iconColor="#ffffff"
              size={24}
              style={styles.backButton}
              onPress={() => navigation.goBack()}
            />
            <IconButton
              icon={isFavorite ? "heart" : "heart-outline"}
              iconColor={isFavorite ? "#FF4444" : "#ffffff"}
              size={24}
              style={styles.favoriteButton}
              onPress={handleFavoriteToggle}
            />
          </View>

          {/* Poster Image */}
          <View style={styles.posterContainer}>
            {show.image?.medium ? (
              <Image
                source={{ uri: show.image.medium }}
                style={styles.posterImage}
                resizeMode="cover"
              />
            ) : (
              <View style={[styles.posterImage, styles.noImageContainer]}>
                <Text style={[styles.noImageText, { fontSize: 12 }]}>
                  No Poster
                </Text>
              </View>
            )}
            
            {/* Rating Badge */}
            {show.rating?.average && (
              <View style={styles.ratingBadge}>
                <Text style={styles.ratingText}>
                  ★ {show.rating.average}
                </Text>
              </View>
            )}
          </View>
        </View>

        {/* Content Section */}
        <View style={styles.contentContainer}>
          {/* Title Section */}
          <View style={styles.titleContainer}>
            <Text style={styles.showTitle} numberOfLines={2}>
              {show.name}
            </Text>
            {show.network?.name && (
              <Text style={styles.showNetwork}>
                {show.network.name} • {show.network.country?.name || 'Unknown'}
              </Text>
            )}
            {show.status && (
              <Text style={[styles.showStatus, { color: getStatusColor(show.status) }]}>
                {show.status}
              </Text>
            )}
          </View>

          {/* Genres Section */}
          {show.genres && show.genres.length > 0 && (
            <View style={styles.genresContainer}>
              <Text style={styles.genresTitle}>Genres</Text>
              <View style={styles.genresRow}>
                {show.genres.map((genre, index) => (
                  <Chip
                    key={index}
                    style={styles.genreChip}
                    textStyle={styles.genreChipText}
                  >
                    {genre}
                  </Chip>
                ))}
              </View>
            </View>
          )}

          {/* Summary Section */}
          <View style={styles.summarySection}>
            <Text style={styles.sectionTitle}>Synopsis</Text>
            <Text style={styles.summaryText}>
              {cleanSummary(show.summary)}
            </Text>
          </View>

          {/* Show Information Card */}
          <View style={styles.infoSection}>
            <Text style={styles.sectionTitle}>Show Information</Text>
            <Card style={styles.infoCard}>
              <View style={styles.infoCardContent}>
                <View style={styles.infoRow}>
                  <Text style={styles.infoLabel}>Language</Text>
                  <Text style={styles.infoValue}>{show.language || 'N/A'}</Text>
                </View>
                <Divider style={{ marginVertical: 8 }} />
                
                <View style={styles.infoRow}>
                  <Text style={styles.infoLabel}>Premiered</Text>
                  <Text style={styles.infoValue}>{show.premiered || 'N/A'}</Text>
                </View>
                <Divider style={{ marginVertical: 8 }} />
                
                <View style={styles.infoRow}>
                  <Text style={styles.infoLabel}>Runtime</Text>
                  <Text style={styles.infoValue}>
                    {show.runtime ? `${show.runtime} min` : 'N/A'}
                  </Text>
                </View>
                <Divider style={{ marginVertical: 8 }} />
                
                <View style={styles.infoRow}>
                  <Text style={styles.infoLabel}>Type</Text>
                  <Text style={styles.infoValue}>{show.type || 'N/A'}</Text>
                </View>
                
                {show.officialSite && (
                  <>
                    <Divider style={{ marginVertical: 8 }} />
                    <View style={styles.infoRow}>
                      <Text style={styles.infoLabel}>Official Site</Text>
                      <TouchableOpacity onPress={() => Linking.openURL(show.officialSite)}>
                        <Text style={[styles.infoValue, { color: '#007AFF' }]}>
                          Visit Site
                        </Text>
                      </TouchableOpacity>
                    </View>
                  </>
                )}
              </View>
            </Card>
          </View>

          {/* Schedule Card */}
          {(show.schedule?.days?.length > 0 || show.schedule?.time) && (
            <Card style={styles.scheduleCard}>
              <View style={styles.scheduleCardContent}>
                <View style={styles.scheduleIcon}>
                  <IconButton
                    icon="clock-outline"
                    iconColor="#007AFF"
                    size={24}
                  />
                </View>
                <Text style={styles.scheduleTitle}>Schedule</Text>
                <Text style={styles.scheduleText}>
                  {getScheduleText()}
                </Text>
              </View>
            </Card>
          )}

          {/* Action Buttons */}
          <View style={styles.actionButtons}>
            <Button
              mode="contained"
              onPress={handleFavoriteToggle}
              style={[
                styles.primaryButton,
                { backgroundColor: isFavorite ? '#FF4444' : '#007AFF' }
              ]}
              icon={isFavorite ? "heart" : "heart-outline"}
            >
              {isFavorite ? 'Remove from Favorites' : 'Add to Favorites'}
            </Button>
            
            {show.url && (
              <Button
                mode="outlined"
                onPress={handleWebsitePress}
                style={styles.secondaryButton}
                textColor="#007AFF"
                icon="open-in-new"
              >
                More Info
              </Button>
            )}
          </View>

          <View style={styles.footer} />
        </View>
      </ScrollView>
    </View>
  );
}