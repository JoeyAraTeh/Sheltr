import { View, Text } from "react-native";
import globalStyles from "../styles/globalStyles";

export default function HomeScreen() {
  return (
    <View style={globalStyles.container}>
      <Text style={globalStyles.title}>Welcome to Pet Adoption Platform</Text>
      <Text style={globalStyles.subtitle}>Find your new best friend today!</Text>
    </View>
  );
}
