import React, { useEffect, useState } from 'react';
import { ScrollView, StyleSheet, View, Text, TouchableOpacity } from 'react-native';
import { Ionicons, FontAwesome } from '@expo/vector-icons';
import { Card, Button } from 'react-native-paper';
import { LinearGradient } from 'expo-linear-gradient';
import axios from 'axios'
// Sample data: category qo‘shildi
const listings = [
  {
    id: 1,
    category: 'Uy',
    title: '3 xonali uy',
    subtitle: 'Buxoro shahrida',
    image: 'https://picsum.photos/700',
  },
  {
    id: 2,
    category: 'Kvartira',
    title: '2 xonali kvartira',
    subtitle: 'Buxoro shahrida',
    image: 'https://picsum.photos/701',
  },
  {
    id: 3,
    category: 'Mashina',
    title: 'Tesla Model 3',
    subtitle: '2022 y., Buxoro',
    image: 'https://picsum.photos/702',
  },
];

export default function HomeScreen() {
  const [data, setData] = useState([])
  const handleLogin = () => console.log('Login clicked');


  useEffect(() => {
    axios.get('http://localhost:8000/listings/').then(res => {

      console.log(res.data);
      setData(res.data)

    }).catch(err => {
      console.log(err);

    })
  }, [])
  return (
    <ScrollView style={{ flex: 1, backgroundColor: '#f2f2f2' }}>
      {/* Header */}
      <LinearGradient
        colors={['#373299', '#7171f7', '#00d4ff']}
        start={[0, 0]}
        end={[1, 0]}
        style={styles.headerContainer}
      >
        <View style={styles.headerLeft}>
          <Ionicons name="location-sharp" size={24} color="white" />
          <Text style={styles.headerText}>Bukhara</Text>
        </View>
        <TouchableOpacity style={styles.headerRight} onPress={handleLogin}>
          <FontAwesome name="bell" size={24} color="white" />
        </TouchableOpacity>
      </LinearGradient>

      {/* Section Title */}
      <Text style={styles.sectionTitle}>Tavsiyalar</Text>

      {/* Dynamic Cards */}
      {data.map((item: any) => (
        <Card key={item.id} style={styles.card}>

          {/* Category badge */}
          <View style={styles.categoryBadge}>
            <Text style={styles.categoryText}>
              {item.category_id?.name}
            </Text>
          </View>

          {/* Image (agar hozircha rasm yo‘q bo‘lsa placeholder) */}
          <Card.Cover
            source={{
              uri: item.images
                ? item.images
                : 'https://picsum.photos/700',
            }}
            style={styles.cardImage}
          />

          {/* Title & location */}
          <Card.Title
            title={item.title}
            subtitle={item.location}
          />

          {/* Price */}
          <Card.Content>
            <Text style={{ fontWeight: 'bold', marginTop: 5 }}>
              {item.price_per_day} / kun
            </Text>
          </Card.Content>

          <Card.Actions style={styles.cardActions}>
            <Button
              mode="contained"
              onPress={() => console.log(item.id)}
              style={styles.cardButton}
            >
              Batafsil
            </Button>
          </Card.Actions>

        </Card>
      ))}

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  headerContainer: {
    height: 120,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingTop: 50,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  headerText: {
    color: 'white',
    fontSize: 20,
    marginLeft: 10,
    fontWeight: 'bold',
  },
  headerRight: {
    padding: 8,
    backgroundColor: 'rgba(255,255,255,0.2)',
    borderRadius: 10,
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    marginVertical: 15,
    marginLeft: 20,
    color: '#333',
  },
  card: {
    marginHorizontal: 15,
    marginBottom: 20,
    borderRadius: 15,
    overflow: 'hidden',
    elevation: 5,
    position: 'relative', // category badge uchun
  },
  cardImage: {
    height: 180,
  },
  cardActions: {
    justifyContent: 'flex-end',
    paddingHorizontal: 10,
    paddingBottom: 10,
  },
  cardButton: {
    borderRadius: 10,
  },
  categoryBadge: {
    position: 'absolute',
    top: 10,
    left: 10,
    backgroundColor: '#007AFF',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
    zIndex: 10,
  },
  categoryText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 12,
  },
});
