import React, { useState, useRef, useCallback } from 'react';
import {
  StyleSheet,
  View,
  Text,
  TouchableOpacity,
  Image,
  ScrollView,
  Alert,
  Dimensions,
  Platform,
  StatusBar,
} from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import * as MediaLibrary from 'expo-media-library';
import * as FileSystem from 'expo-file-system';
import ViewShot from 'react-native-view-shot';
import { SafeAreaView } from 'react-native-safe-area-context';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { FRAMES, Frame, Decoration } from './src/data/frames';
import { FILTERS, PhotoFilter } from './src/data/filters';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const PHOTO_SIZE = SCREEN_WIDTH - 80;

type Screen = 'home' | 'editor';

export default function App() {
  const [screen, setScreen] = useState<Screen>('home');
  const [photoUri, setPhotoUri] = useState<string | null>(null);
  const [selectedFrame, setSelectedFrame] = useState<Frame>(FRAMES[0]);
  const [selectedFilter, setSelectedFilter] = useState<PhotoFilter>(FILTERS[0]);
  const [activeTab, setActiveTab] = useState<'frames' | 'filters'>('frames');
  const viewShotRef = useRef<ViewShot>(null);

  const pickFromGallery = useCallback(async () => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert('Izin Gerekli', 'Galeriye erismek icin izin vermelisiniz.');
      return;
    }
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.8,
    });
    if (!result.canceled && result.assets[0]) {
      setPhotoUri(result.assets[0].uri);
      setSelectedFrame(FRAMES[0]);
      setSelectedFilter(FILTERS[0]);
      setScreen('editor');
    }
  }, []);

  const takePhoto = useCallback(async () => {
    const { status } = await ImagePicker.requestCameraPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert('Izin Gerekli', 'Kamerayi kullanmak icin izin vermelisiniz.');
      return;
    }
    const result = await ImagePicker.launchCameraAsync({
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.8,
    });
    if (!result.canceled && result.assets[0]) {
      setPhotoUri(result.assets[0].uri);
      setSelectedFrame(FRAMES[0]);
      setSelectedFilter(FILTERS[0]);
      setScreen('editor');
    }
  }, []);

  const savePhoto = useCallback(async () => {
    if (!viewShotRef.current?.capture) return;
    try {
      const { status } = await MediaLibrary.requestPermissionsAsync();
      if (status !== 'granted') {
        Alert.alert('Izin Gerekli', 'Fotografi kaydetmek icin galeri izni vermelisiniz.');
        return;
      }
      const uri = await viewShotRef.current.capture();
      const asset = await MediaLibrary.createAssetAsync(uri);
      await MediaLibrary.createAlbumAsync('Eglenceli Cerceveler', asset, false);
      Alert.alert('Basarili! 🎉', 'Fotografin galeriye kaydedildi!', [{ text: 'Tamam' }]);
    } catch (error) {
      Alert.alert('Hata', 'Fotograf kaydedilemedi. Tekrar dene!');
    }
  }, []);

  const goHome = useCallback(() => {
    setScreen('home');
    setPhotoUri(null);
  }, []);

  if (screen === 'home') {
    return (
      <SafeAreaProvider>
        <SafeAreaView style={styles.container}>
          <StatusBar barStyle="light-content" />
          <View style={styles.homeContainer}>
            <Text style={styles.titleEmoji}>📸</Text>
            <Text style={styles.title}>Eglenceli{'\n'}Cerceveler</Text>
            <Text style={styles.subtitle}>Fotograflarini suslemeye hazir misin?</Text>

            <TouchableOpacity style={[styles.bigButton, { backgroundColor: '#FF6B9D' }]} onPress={takePhoto}>
              <Text style={styles.bigButtonEmoji}>📷</Text>
              <Text style={styles.bigButtonText}>Fotograf Cek</Text>
            </TouchableOpacity>

            <TouchableOpacity style={[styles.bigButton, { backgroundColor: '#4ECDC4' }]} onPress={pickFromGallery}>
              <Text style={styles.bigButtonEmoji}>🖼️</Text>
              <Text style={styles.bigButtonText}>Galeriden Sec</Text>
            </TouchableOpacity>

            <View style={styles.homeDecorations}>
              <Text style={styles.decorEmoji}>🌈</Text>
              <Text style={styles.decorEmoji}>⭐</Text>
              <Text style={styles.decorEmoji}>🦋</Text>
              <Text style={styles.decorEmoji}>🌸</Text>
              <Text style={styles.decorEmoji}>💖</Text>
            </View>
          </View>
        </SafeAreaView>
      </SafeAreaProvider>
    );
  }

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.container}>
        <StatusBar barStyle="light-content" />
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity onPress={goHome} style={styles.headerBtn}>
            <Text style={styles.headerBtnText}>◀ Geri</Text>
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Susle! ✨</Text>
          <TouchableOpacity onPress={savePhoto} style={[styles.headerBtn, styles.saveBtn]}>
            <Text style={styles.saveBtnText}>Kaydet 💾</Text>
          </TouchableOpacity>
        </View>

        {/* Photo Preview */}
        <View style={styles.photoContainer}>
          <ViewShot ref={viewShotRef} options={{ format: 'png', quality: 1 }} style={styles.viewShot}>
            <View
              style={[
                styles.frameContainer,
                {
                  borderColor: selectedFrame.borderColor,
                  borderWidth: selectedFrame.borderWidth,
                  borderRadius: selectedFrame.borderRadius,
                  backgroundColor: selectedFrame.backgroundColor || 'white',
                },
              ]}
            >
              {photoUri && (
                <View style={styles.photoWrapper}>
                  <Image
                    source={{ uri: photoUri }}
                    style={[
                      styles.photo,
                      { borderRadius: Math.max(0, selectedFrame.borderRadius - selectedFrame.borderWidth) },
                    ]}
                  />
                  {selectedFilter.style.overlayColor && (
                    <View
                      style={[
                        styles.filterOverlay,
                        {
                          backgroundColor: selectedFilter.style.overlayColor,
                          opacity: selectedFilter.style.overlayOpacity || 0,
                          borderRadius: Math.max(0, selectedFrame.borderRadius - selectedFrame.borderWidth),
                        },
                      ]}
                    />
                  )}
                </View>
              )}
              {/* Frame decorations */}
              {selectedFrame.decorations.map((dec, di) =>
                dec.positions.map((pos, pi) => (
                  <Text
                    key={`${di}-${pi}`}
                    style={[
                      styles.decoration,
                      {
                        top: pos.top,
                        bottom: pos.bottom,
                        left: pos.left,
                        right: pos.right,
                        fontSize: pos.size,
                        transform: pos.rotate ? [{ rotate: pos.rotate }] : [],
                      },
                    ]}
                  >
                    {dec.emoji}
                  </Text>
                ))
              )}
            </View>
          </ViewShot>
        </View>

        {/* Tab Selector */}
        <View style={styles.tabContainer}>
          <TouchableOpacity
            style={[styles.tab, activeTab === 'frames' && styles.activeTab]}
            onPress={() => setActiveTab('frames')}
          >
            <Text style={styles.tabText}>🖼️ Cerceveler</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.tab, activeTab === 'filters' && styles.activeTab]}
            onPress={() => setActiveTab('filters')}
          >
            <Text style={styles.tabText}>🎨 Filtreler</Text>
          </TouchableOpacity>
        </View>

        {/* Selector */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.selectorScroll}
          contentContainerStyle={styles.selectorContent}
        >
          {activeTab === 'frames'
            ? FRAMES.map((frame) => (
                <TouchableOpacity
                  key={frame.id}
                  style={[
                    styles.selectorItem,
                    { borderColor: frame.borderColor },
                    selectedFrame.id === frame.id && styles.selectorItemActive,
                  ]}
                  onPress={() => setSelectedFrame(frame)}
                >
                  <Text style={styles.selectorEmoji}>{frame.emoji}</Text>
                  <Text style={styles.selectorLabel}>{frame.name}</Text>
                </TouchableOpacity>
              ))
            : FILTERS.map((filter) => (
                <TouchableOpacity
                  key={filter.id}
                  style={[
                    styles.selectorItem,
                    { borderColor: filter.style.overlayColor || '#666' },
                    selectedFilter.id === filter.id && styles.selectorItemActive,
                  ]}
                  onPress={() => setSelectedFilter(filter)}
                >
                  <Text style={styles.selectorEmoji}>{filter.emoji}</Text>
                  <Text style={styles.selectorLabel}>{filter.name}</Text>
                </TouchableOpacity>
              ))}
        </ScrollView>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#2D1B69',
  },
  // Home screen
  homeContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 30,
  },
  titleEmoji: {
    fontSize: 80,
    marginBottom: 10,
  },
  title: {
    fontSize: 42,
    fontWeight: '900',
    color: '#FFD700',
    textAlign: 'center',
    marginBottom: 8,
    textShadowColor: '#FF69B4',
    textShadowOffset: { width: 2, height: 2 },
    textShadowRadius: 4,
  },
  subtitle: {
    fontSize: 18,
    color: '#E0E0E0',
    textAlign: 'center',
    marginBottom: 40,
  },
  bigButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
    paddingVertical: 20,
    paddingHorizontal: 30,
    borderRadius: 25,
    marginBottom: 16,
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
  },
  bigButtonEmoji: {
    fontSize: 36,
    marginRight: 12,
  },
  bigButtonText: {
    fontSize: 24,
    fontWeight: '800',
    color: 'white',
  },
  homeDecorations: {
    flexDirection: 'row',
    marginTop: 40,
    gap: 20,
  },
  decorEmoji: {
    fontSize: 32,
  },
  // Editor Header
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  headerBtn: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 15,
    backgroundColor: 'rgba(255,255,255,0.15)',
  },
  headerBtnText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '700',
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: '900',
    color: '#FFD700',
  },
  saveBtn: {
    backgroundColor: '#4CAF50',
  },
  saveBtnText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '700',
  },
  // Photo area
  photoContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    flex: 1,
  },
  viewShot: {
    backgroundColor: 'transparent',
    padding: 25,
  },
  frameContainer: {
    width: PHOTO_SIZE,
    height: PHOTO_SIZE,
    overflow: 'visible',
    justifyContent: 'center',
    alignItems: 'center',
  },
  photoWrapper: {
    width: '100%',
    height: '100%',
    position: 'relative',
  },
  photo: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  filterOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  decoration: {
    position: 'absolute',
  },
  // Tabs
  tabContainer: {
    flexDirection: 'row',
    marginHorizontal: 16,
    marginBottom: 8,
    borderRadius: 15,
    backgroundColor: 'rgba(255,255,255,0.1)',
    overflow: 'hidden',
  },
  tab: {
    flex: 1,
    paddingVertical: 10,
    alignItems: 'center',
    borderRadius: 15,
  },
  activeTab: {
    backgroundColor: 'rgba(255,255,255,0.25)',
  },
  tabText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '700',
  },
  // Selector
  selectorScroll: {
    maxHeight: 110,
    paddingBottom: 10,
  },
  selectorContent: {
    paddingHorizontal: 12,
    gap: 10,
  },
  selectorItem: {
    width: 80,
    height: 85,
    borderRadius: 18,
    borderWidth: 3,
    backgroundColor: 'rgba(255,255,255,0.12)',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 4,
  },
  selectorItemActive: {
    backgroundColor: 'rgba(255,255,255,0.3)',
    transform: [{ scale: 1.05 }],
    elevation: 3,
    shadowColor: '#FFD700',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.5,
    shadowRadius: 4,
  },
  selectorEmoji: {
    fontSize: 32,
  },
  selectorLabel: {
    color: 'white',
    fontSize: 11,
    fontWeight: '700',
    textAlign: 'center',
  },
});
