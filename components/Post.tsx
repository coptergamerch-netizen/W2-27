import { View,Text,Image,TouchableOpacity, Share } from "react-native"
import { FontAwesome6 } from "@expo/vector-icons"
import { useState } from "react"

type PostProps={
    profile : string,
    username : string,
    caption : string,
    image? : string
}

export default function Post({username,caption,image,profile}:PostProps){

    const [like, setLike] = useState(0)
    const [share, setShare] = useState(0)

  return(
    <View style={{backgroundColor:"lightpink",padding:15,borderRadius:8,marginHorizontal:20}}>
      {
        profile && <Image source={{uri : profile}} style={{borderRadius:100,width:30, height:30 }}/>
      }
       <Text style={{fontSize:18,fontWeight:"600"}}>{username}</Text>
       <Text>{caption}</Text>
       {
        image && <Image source={{uri: image}} style={{width:"100%",height:200}}/>
       }
      <View style={{flexDirection:"row",gap:10}}>

        <TouchableOpacity onPress={()=> setLike(like+1)}>
            <FontAwesome6 name ="heart" size={20} color="red"/>
        </TouchableOpacity>

            <Text>{like}</Text>

        <TouchableOpacity onPress={()=> setShare(share+1)} >
            <FontAwesome6 name = "share" size={20}/>
        </TouchableOpacity>

        
          
          <Text>{share}</Text>
       

      </View> 

    </View>
  )
}