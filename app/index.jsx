import { Image, ScrollView, Text, TextInput, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Ionicons from 'react-native-vector-icons/Ionicons';
import Post from "../components/Post";

export default function Index() {
  return ( 
    <SafeAreaView 
      style={{ marginVertical: 10 }}
    >
      <View style={{display: "flex", alignItems: "center", justifyContent: "center", flexDirection: "row", gap: 10, paddingHorizontal: 15}}>
        <Image 
          style={{ width: 35, height: 35, borderRadius: 20 }}
          source={require("../assets/images/profile.jpg")} 
        /> 
          <TextInput 
            placeholder="Search"
            style={{backgroundColor: "#f0f0f0", padding: 8, borderRadius: 20, borderWidth: 2, borderColor: "#ddd", width: 310, height: 40, fontSize: 17, paddingHorizontal: 20 }}
          />
          <Ionicons name="chatbubble-ellipses-outline" size={30} color="black" />
      </View>

      <View style={{ height: 5, backgroundColor: "#ddd", marginTop: 10 }}></View>

      <ScrollView style={{ marginVertical: 10 }} showsVerticalScrollIndicator={false}>

        <Post 
          userName={"Chiemena Godswill"}
          userTitle={"Web developer | Mobile developer | Tech Enthusiast"}
          postTime={"2hrs"}
          postText={
            "I’m excited to share that I’ve successfully completed another certification. Each learning milestone like this reinforces the importance of staying curious, disciplined, and committed to personal and professional growth. This journey continues to remind me that improvement doesn’t happen overnight — it’s built through consistent effort, learning, and applying new knowledge step by step. Proud of the progress so far and looking forward to what’s next. Onward and upward 🚀"}
          postComments={"12 comments • 3 reposts"}
          profile={require("../assets/images/profile.jpg")}
          postImage={require("../assets/images/smfest certificate.jpg")} 
          reactions={[
            { name: "thumb-up-outline", color: "#0A66C2" },
            { name: "party-popper", color: "rgb(2, 133, 2)" },
            { name: "heart", color: "#E0245E" },
          ]}
          connection={""}
        />

        <Post 
          userName={"John Doe"}
          userTitle={"Frontend Engineer"}
          postTime={"3hrs"}
          postText=
            {"One thing that improved my coding speed this year is breaking UIs into small reusable components. Instead of copying code, I now focus on reusability and clean props. This mindset shift changed everything for me. It’s amazing how much faster and cleaner my projects feel now, and how easy it is to scale them."}
          postEngagement={"Mary Johnson and 18 others"}
          postComments={"6 comments • 1 repost"}
          profile={require("../assets/images/profile1.jpg")}
          postImage={""}
          reactions={[
            { name: "thumb-up-outline", color: "#0A66C2" },
            { name: "hand-heart", color: "#EAA823" },
          ]}
          connection={"2nd"}
        />

        <Post 
          userName={ "Jane Smith"}
          userTitle={ "UI/UX Designer"}
          postTime={ "5hrs"}
          postText={
            "Design is not just about colors and fonts. It’s about clarity, accessibility, and guiding users naturally through an interface. Always design with the user in mind."}
          postEngagement={ "Alex and 25 others"}
          postComments={ "9 comments • 2 reposts"}
          profile={ require("../assets/images/profile8.jpg")}
          postImage={ require("../assets/images/post1.jpg")} 
          reactions={ [
            { name: "thumb-up-outline", color: "#0A66C2" },
            { name: "heart", color: "#E0245E" },
          ]}
          connection={"Following"}
        />

        <Post
          userName={"Michael Brown"}
          userTitle={"Backend Developer | Node.js"}
          postTime={"6hrs"}
          postText={
            "Today I optimized a slow API endpoint that was affecting performance. Small improvements like indexing and query optimization can make a huge difference. Never ignore performance."}
          postEngagement={"Samuel and 14 others"}
          postComments={"4 comments • 1 repost"}
          profile={require("../assets/images/profile3.jpg")}
          postImage={require("../assets/images/post2.jpg")} // 
          reactions={[
            { name: "thumb-up-outline", color: "#0A66C2" },
            { name: "party-popper", color: "rgb(2, 133, 2)" },
          ]}
          connection={"1st"}
        />

        <Post
          userName={"Ayo Ben"}
          userTitle={"Software Engineer"}
          postTime={"8hrs"}
          postText={
            "Learning React Native has been challenging but rewarding. Understanding layout, state, and component logic takes time. Consistency is the real secret. Breaking problems into smaller pieces makes them manageable. Reusing components not only speeds up development but also reduces bugs. Debugging becomes easier when your code is organized and modular. Experimenting with different UI patterns helped me understand best practices. Reading documentation and studying others’ code accelerates learning. Building small projects consistently improves both skill and confidence. Each milestone reminds me that persistence truly pays off."}
          postEngagement={"David and 22 others"}
          postComments={"7 comments • 2 reposts"}
          profile={require("../assets/images/profile4.jpg")}
          postImage={""}
          reactions={[
            { name: "thumb-up-outline", color: "#0A66C2" },
            { name: "hand-heart", color: "#EAA823" },
          ]}
          connection={"3rd"}
        />

        <Post
          userName={"Sarah Williams"}
          userTitle={"Tech Content Creator"}
          postTime={"10hrs"}
          postText={
            "Sharing my workspace setup today. A clean environment helps me stay focused and productive. What does your workspace look like?"}
          postEngagement={"Linda and 40 others"}
          postComments={"15 comments • 4 reposts"}
          profile={require("../assets/images/profile9.jpg")}
          postImage={require("../assets/images/post3.jpg")} // 
          reactions={[
            { name: "thumb-up-outline", color: "#0A66C2" },
            { name: "heart", color: "#E0245E" },
            { name: "party-popper", color: "rgb(2, 133, 2)" },
          ]}
          connection={"2nd"}
        />

        <Post
          userName={"Alex Johnson"}
          userTitle={"Product Manager"}
          postTime={"12hrs"}
          postText={
            "Communication between designers and developers is key. Clear requirements save time and reduce frustration. Collaboration always wins. Sharing early drafts and prototypes helps catch issues before they become problems. Active feedback loops strengthen both design and development. Listening to different perspectives leads to better solutions. Respecting each team member’s expertise creates trust and efficiency. Working together consistently builds a stronger, more cohesive product."}
          postEngagement={"Peter and 11 others"}
          postComments={"3 comments • 0 reposts"}
          profile={require("../assets/images/profile6.jpg")}
          postImage={""}
          reactions={[
            { name: "thumb-up-outline", color: "#0A66C2" },
          ]}
        />
                
        <Post
          userName={"Daniel Green"}
          userTitle={"Cloud Engineer"}
          postTime={"1d"}
          postText={
            "Deployed a new service to production today. Monitoring and logging are just as important as deployment. Always plan for failure."}
          postEngagement={"Chris and 19 others"}
          postComments={"6 comments • 1 repost"}
          profile={require("../assets/images/profile3.jpg")}
          postImage={require("../assets/images/post4.jpg")} // 
          reactions={[
            { name: "thumb-up-outline", color: "#0A66C2" },
            { name: "party-popper", color: "rgb(2, 133, 2)" },
          ]}
        />
      
        <Post
          userName={"Emily Carter"}
          userTitle={"Data Analyst"}
          postTime={"1d"}
          postText={
            "Data tells a story. But only when it’s cleaned, structured, and analyzed properly. Insights matter more than numbers."}
          postEngagement={"Sophia and 27 others"}
          postComments={"8 comments • 2 reposts"}
          profile={require("../assets/images/profile10.jpg")}
          postImage={require("../assets/images/post5.jpg")} // 
          reactions={[
            { name: "thumb-up-outline", color: "#0A66C2" },
            { name: "heart", color: "#E0245E" },
          ]}
          connection={"1st"}
        />

        <Post
          userName={"Mark Evans"}
          userTitle={"Career Coach"}
          postTime={"2d"}
          postText={
            "Your career growth depends on what you do consistently. Learning, networking, and building projects compound over time. Stay patient and focused."}
          postEngagement={"Rachel and 30 others"}
          postComments={"10 comments • 3 reposts"}
          profile={require("../assets/images/profile2.jpg")}
          postImage={""}
          reactions={[
            { name: "thumb-up-outline", color: "#0A66C2" },
            { name: "hand-heart", color: "#EAA823" },
          ]}
        />

      </ScrollView>
      

    </SafeAreaView>
  )

}