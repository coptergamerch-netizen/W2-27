import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, FlatList} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Post from './components/Post';
import postData from './post-data.json'

export default function App() {
  return (
    <SafeAreaView style={{gap:10,backgroundColor:"white"}}>
      <View style={{width:"100%",height:65,backgroundColor:"skyblue",borderRadius:20}}>
        <Text style={{fontSize:40,fontWeight:700,marginLeft:25,marginTop:5}}>Outstagram</Text>
      </View>
      
      <FlatList style={{marginBottom:45}}
        data={postData}
        keyExtractor={(item)=> item.id.toString()}
        renderItem={({item})=> 
          <Post
              username={item.username}
              caption={item.caption}
              image={item.image}
              profile={item.profile}
          />
      }
      contentContainerStyle={{gap:20}}
      />
    </SafeAreaView>
  );
}


  

