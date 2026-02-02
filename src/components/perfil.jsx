import React from 'react';
import { StyleSheet, View, Text, Image, TouchableOpacity, FlatList, ScrollView, Dimensions } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons'; 
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';

// 1. DEFINIÇÕES DE TAMANHO
const { width } = Dimensions.get('window');
const POST_SIZE = width / 3;

// 2. DADOS DAS FOTOS DO FEED
const profilePosts = [
  { id: '1', source: { uri: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQCzST5KOXQEI2eZluqGnyPunfFb7EgyF_JHQ&s' } },
  { id: '2', source: { uri: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRa_Rivi7yWTqfGM4j6w_6T0NynyrPSOgJVrw&s' } },
  { id: '3', source: { uri: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTzn6g2AwCGYvZy_-GmQ7bp2zG-T_zsIZy4Yw&s' } },
  { id: '4', source: { uri: 'https://pbs.twimg.com/media/Bqgv3XICcAAq-6E.jpg' } },
  { id: '5', source: { uri: 'https://preview.redd.it/jjlnsjrc8gn41.jpg?width=816&format=pjpg&auto=webp&s=2e1c847b2e6b4f775d6c47ae26cc53399d66b05d'} },
  { id: '6', source: { uri: 'https://static.wikia.nocookie.net/villains/images/b/b4/Abigail_the_Doll.jpg/revision/latest?cb=20140517231541' } },
];

const InstagramProfile = () => {

  const renderHeader = () => (
    <View style={{ backgroundColor: '#fff' }}>
      {/* --- CABEÇALHO (FOTO + STATS) --- */}
      <View style={styles.header}>
        <View>
            <Image
            style={styles.avatar}
            source={{uri:"https://scontent.ffor4-1.fna.fbcdn.net/v/t39.30808-6/499681063_717284084157332_545620761142014024_n.jpg?_nc_cat=111&ccb=1-7&_nc_sid=833d8c&_nc_ohc=Q_noR4tnOX0Q7kNvwEAYyK1&_nc_oc=AdkBMhylS_0IwoazRDV_aCqaGGuRzJ43LwoWQ3Y9b7ECiIs6vK_vs_J-uPy2rRcSeuHUQ3PF1yhymjW_zQKfNoqV&_nc_zt=23&_nc_ht=scontent.ffor4-1.fna&_nc_gid=ZtCU3x_iauXtoP5-RfPxTA&oh=00_Aft-X4G3PqkoMIPip0_z8LKIP4k7NItXoqZWWEOugDFfGA&oe=6986A718"}} 
            />
            {/* Botão flutuante de adicionar story */}
            <View style={styles.addStoryBadge}>
                <Ionicons name="add-circle" size={24} color="#0095f6" />
            </View>
        </View>

        <View style={styles.stats}>
          <View style={styles.item}>
            <Text style={styles.statNumber}>10</Text>
            <Text style={styles.statLabel}>Publi</Text>
          </View>
          <View style={styles.item}>
            <Text style={styles.statNumber}>250k</Text>
            <Text style={styles.statLabel}>Seguidores</Text>
          </View>
          <View style={styles.item}>
            <Text style={styles.statNumber}>1k</Text>
            <Text style={styles.statLabel}>Seguindo</Text>
          </View>
        </View>
      </View>

      {/* --- BIO --- */}
      <View style={styles.bioContainer}>
        <Text style={styles.name}>Anabelle Atrevida</Text>
        <Text style={styles.description}>
          "Mais que uma boneca, um evento sobrenatural. A única que te faz perder o sono e o fôlego ao mesmo tempo. 🎀{"\n"}
          Cuidado: se me encarar muito, eu mudo de lugar... e de intenção. 🫦{"\n"}
          Proibida para exorcistas e cardíacos."
        </Text>
      </View>

      {/* --- BOTÃO EDITAR --- */}
      <TouchableOpacity style={styles.button}>
        <Text style={styles.buttonText}>Editar Perfil</Text>
      </TouchableOpacity>

      {/* --- DESTAQUES --- */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.highlights}>
        <View style={styles.highlightItem}>
            <View style={styles.highlightCircle}>
                <Image 
                source={{uri:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQCzST5KOXQEI2eZluqGnyPunfFb7EgyF_JHQ&s'}} 
                style={styles.highlightImage}/>
            </View>
            <Text style={styles.highlightText}>Novo</Text>
        </View>
        
        <View style={styles.highlightItem}>
            <View style={styles.highlightCircle}>
                <Image 
                source={{uri:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRa_Rivi7yWTqfGM4j6w_6T0NynyrPSOgJVrw&s'}} 
                style={styles.highlightImage}/>
            </View>
            <Text style={styles.highlightText}>Destaque</Text>
        </View>
      </ScrollView>

      {/* --- ABAS DO PERFIL (Grid / Marcados) --- */}
      <View style={styles.profileTabs}>
        <Ionicons name="grid" size={28} color="black" />
        <MaterialCommunityIcons name="movie-open-outline" size={28} color="gray" />
        <MaterialCommunityIcons name="account-outline" size={28} color="gray" />
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      {/* Lista de Fotos (Feed) */}
      <FlatList
        ListHeaderComponent={renderHeader}
        data={profilePosts}
        numColumns={3}
        renderItem={({ item }) => (
          <Image source={item.source} style={styles.postImage} />
        )}
        keyExtractor={item => item.id}
        showsVerticalScrollIndicator={false}
      />

      {/* --- BARRA DE NAVEGAÇÃO INFERIOR FIXA --- */}
      <View style={styles.bottomNav}>
        <TouchableOpacity>
          <Ionicons name="home-outline" size={28} color="#000" />
        </TouchableOpacity>

        <TouchableOpacity>
          <Ionicons name="search-outline" size={28} color="#000" />
        </TouchableOpacity>

        <TouchableOpacity>
          <Ionicons name="film-outline" size={28} color="#000" />
        </TouchableOpacity>

        <TouchableOpacity>
           <Ionicons name="paper-plane-outline" size={28} color="#000" />
        </TouchableOpacity>

        <TouchableOpacity>
          <Image 
            source={{uri:"https://scontent.ffor4-1.fna.fbcdn.net/v/t39.30808-6/499681063_717284084157332_545620761142014024_n.jpg?_nc_cat=111&ccb=1-7&_nc_sid=833d8c&_nc_ohc=Q_noR4tnOX0Q7kNvwEAYyK1&_nc_oc=AdkBMhylS_0IwoazRDV_aCqaGGuRzJ43LwoWQ3Y9b7ECiIs6vK_vs_J-uPy2rRcSeuHUQ3PF1yhymjW_zQKfNoqV&_nc_zt=23&_nc_ht=scontent.ffor4-1.fna&_nc_gid=ZtCU3x_iauXtoP5-RfPxTA&oh=00_Aft-X4G3PqkoMIPip0_z8LKIP4k7NItXoqZWWEOugDFfGA&oe=6986A718"}}
            style={styles.bottomProfilePic} 
          />
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  header: { flexDirection: 'row', padding: 15, alignItems: 'center' },
  avatar: { width: 80, height: 80, borderRadius: 40 },
  addStoryBadge: {
    position: 'absolute', bottom: 0, right: 0, backgroundColor: '#fff',
    borderRadius: 15, borderWidth: 2, borderColor: '#fff',
    justifyContent: 'center', alignItems: 'center',
  },
  stats: { flex: 1, flexDirection: 'row', justifyContent: 'space-around' },
  item: { alignItems: 'center' },
  statNumber: { fontWeight: 'bold', fontSize: 18, color: '#000' },
  statLabel: { fontSize: 12, color: '#333' },
  bioContainer: { paddingHorizontal: 15 },
  name: { fontWeight: 'bold', fontSize: 16, color: '#000', marginBottom: 5 },
  description: { color: '#333', lineHeight: 20 },
  button: {
    borderWidth: 1, borderColor: '#ddd', borderRadius: 5,
    paddingVertical: 8, margin: 15, alignItems: 'center', backgroundColor: '#fafafa'
  },
  buttonText: { fontWeight: 'bold', color: '#000' },
  highlights: { paddingLeft: 15, marginBottom: 15 },
  highlightItem: { marginRight: 15, alignItems: 'center' },
  
  // Destaques Corrigidos
  highlightCircle: {
    width: 64, height: 64, borderRadius: 32, 
    borderWidth: 1, borderColor: '#ccc', // Borda cinza
    alignItems: 'center', justifyContent: 'center', 
    marginBottom: 5, padding: 2 // Espaço branco interno
  },
  highlightImage: {
    width: '100%', height: '100%', 
    borderRadius: 30, resizeMode: 'cover',
  },
  highlightText: { fontSize: 12 },

  // Abas do meio (Grid)
  profileTabs: {
    flexDirection: 'row', justifyContent: 'space-around',
    paddingVertical: 10, borderTopWidth: 1, borderColor: '#eee'
  },
  
  postImage: { width: POST_SIZE, height: POST_SIZE, borderColor: '#fff', borderWidth: 1 },

  // Barra de navegação inferior
  bottomNav: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    height: 50,
    borderTopWidth: 1,
    borderTopColor: '#eee',
    backgroundColor: '#fff',
    paddingBottom: 5
  },
  bottomProfilePic: {
    width: 24, height: 24, borderRadius: 12,
    borderWidth: 1, borderColor: '#000'
  }
});

export default InstagramProfile;