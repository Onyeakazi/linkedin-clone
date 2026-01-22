import { View, Text, Image } from 'react-native'
import { FontAwesome } from 'react-native-vector-icons';
import Icon from 'react-native-vector-icons/FontAwesome';
import MaterialCommunityIcons from "react-native-vector-icons/MaterialCommunityIcons";
import Ionicons from 'react-native-vector-icons/Ionicons';
import { useState } from 'react';

export default function Post({userName, userTitle, profile, postTime, postText, postImage, postEngagement, postComments, reactions, connection}) {
    const [expanded, setExpanded] = useState(false);
    const [showMore, setShowMore] = useState(false);
      
    const text = postText;

  return (
    <View style={{marginVertical: 10}}>
        <View style={{ flexDirection: "row", alignItems: "center", padding: 10 }}>
  
            {profile && (
                <Image
                source={profile}
                style={{ width: 55, height: 55, borderRadius: 50 }}
                />
            )}

            <View style={{ marginLeft: 10, flex: 1 }}>
                <Text style={{ fontSize: 18, fontWeight: "600" }}>
                {userName} • <Text style={{ color: "#555", fontSize: 15, fontWeight:400 }}>{connection}</Text>
                </Text>
                <Text style={{ color: "#555", fontSize: 12 }}>{userTitle}</Text>
                <Text style={{ color: "#555", fontSize: 12 }}>
                {postTime} • <FontAwesome name="globe" size={12} />
                </Text>
            </View>

            <View style={{ flexDirection: "row", alignItems: "center" }}>
                <Icon name="plus" size={18} color="#0077B5" />
                <Text style={{ color: "#0077B5", fontWeight: "500", fontSize: 16, marginLeft: 4 }}>
                Follow
                </Text>
            </View>

        </View>


        <View style={{ paddingHorizontal: 10, marginTop: 10 }}>
            <Text
                style={{ fontSize: 16, color: "#000" }}
                numberOfLines={expanded ? undefined : 3}
                onTextLayout={(e) => {
                if (e.nativeEvent.lines.length > 1 && !expanded) {
                    setShowMore(true);
                }
                }}
            >
                {text}
            </Text>
            {!expanded && showMore && (
                <Text
                onPress={() => setExpanded(true)}
                style={{
                    color: "#555555cd",
                    fontWeight: "500",
                }}
                >
                more
                </Text>
            )}
        </View>

        <View>
            {postImage && (
                <View style={{ marginTop: 15 }}>
                    <Image
                    source={postImage}
                    style={{ width: "100%", height: 200 }}
                    resizeMode="cover"
                    />
                </View>
            )}
        </View>

        <View
            style={{
                flexDirection: "row",
                paddingHorizontal: 10,
                marginTop: 15,
                alignItems: "center",
            }}
        >

            <View style={{ flexDirection: "row", alignItems: "center", flex: 1 }}>
                {reactions?.map((reaction, index) => (
                <MaterialCommunityIcons
                    key={index}
                    name={reaction.name}
                    size={10}
                    color="#fff"
                    style={{
                    transform: [{ scaleX: -1 }, { rotate: "1deg" }],
                    backgroundColor: reaction.color,
                    padding: 3,
                    borderRadius: 20,
                    marginLeft: index === 0 ? 0 : -6,
                    }}
                />
                ))}

                <Text style={{ color: "#555", fontSize: 14, marginLeft: 6 }}>
                {postEngagement}
                </Text>
            </View>

            <Text style={{ color: "#555", fontSize: 14 }}>
                {postComments}
            </Text>
        </View>

        

        <View style={{ flexDirection: "row", justifyContent: "space-around", marginTop: 15, paddingBottom: 20, borderTopWidth: 1, borderTopColor: "#ddd", paddingTop: 5, borderBottomColor: "#ddd", borderBottomWidth: 3, paddingBottom: 5,}}>
            <View style={{ flexDirection: "column", alignItems: "center", gap: 2 }}>
                <Icon name="thumbs-up" size={20} color="#555" />
                <Text style={{ color: "#555", fontSize: 15 }}>Like</Text>
            </View>
            <View style={{ flexDirection: "column", alignItems: "center", gap: 2 }}>
                <Ionicons name="chatbubble-ellipses-outline" size={20} color="#555" />
                <Text style={{ color: "#555", fontSize: 15 }}>Comment</Text>
            </View>
            <View style={{ flexDirection: "column", alignItems: "center", gap: 2 }}>
                <Ionicons name="repeat-outline" size={20} color="#555" />
                <Text style={{ color: "#555", fontSize: 15 }}>Repost</Text>
            </View>
            <View style={{ flexDirection: "column", alignItems: "center", gap: 2 }}>
                <Icon name="share" size={20} color="#555" />
                <Text style={{ color: "#555", fontSize: 15 }}>Share</Text>
            </View>
        </View>
    </View>
  )
}   