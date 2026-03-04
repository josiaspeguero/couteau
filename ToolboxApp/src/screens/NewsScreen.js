import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, FlatList, Image, TouchableOpacity, Linking, ActivityIndicator, ScrollView } from 'react-native';
import { getNews } from '../services/api';

export default function NewsScreen() {
  const [news, setNews] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchNews();
  }, []);

  const fetchNews = async () => {
    setLoading(true);
    const data = await getNews();
    setNews(data);
    setLoading(false);
  };

  const renderItem = ({ item }) => {
    const title = item.title.rendered.replace(/<[^>]+>/g, '');
    const summary = item.excerpt.rendered.replace(/<[^>]+>/g, '').slice(0, 100) + '...';

    return (
      <View style={styles.card}>
        <Text style={styles.newsTitle}>{title}</Text>
        <Text style={styles.newsSummary}>{summary}</Text>
        <TouchableOpacity 
          style={styles.visitButton}
          onPress={() => Linking.openURL(item.link)}
        >
          <Text style={styles.visitButtonText}>Visitar</Text>
        </TouchableOpacity>
      </View>
    );
  };

  if (loading) {
    return (
        <View style={styles.loadingContainer}>
            <ActivityIndicator size="large" color="#007AFF" />
        </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Image 
            source={{ uri: 'https://s.w.org/style/images/about/WordPress-logotype-wmark.png' }} 
            style={styles.logo} 
        />
        <Text style={styles.title}>Noticias Tech</Text>
      </View>
      <FlatList
        data={news}
        keyExtractor={(item) => item.id.toString()}
        renderItem={renderItem}
        style={styles.list}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#fff',
  },
  loadingContainer: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center'
  },
  header: {
      alignItems: 'center',
      marginBottom: 20
  },
  logo: {
      width: 80,
      height: 80,
      resizeMode: 'contain',
      marginBottom: 10
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
  },
  list: {
    flex: 1,
  },
  card: {
    backgroundColor: '#f9f9f9',
    padding: 15,
    borderRadius: 10,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: '#eee'
  },
  newsTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 5,
    color: '#333'
  },
  newsSummary: {
    fontSize: 14,
    color: '#666',
    marginBottom: 10,
  },
  visitButton: {
      backgroundColor: '#007AFF',
      padding: 10,
      borderRadius: 5,
      alignItems: 'center'
  },
  visitButtonText: {
      color: '#fff',
      fontWeight: 'bold'
  }
});
