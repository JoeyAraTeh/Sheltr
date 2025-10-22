import { View, Text } from "react-native";
import globalStyles from "../styles/globalStyles";

export default function AboutScreen() {
  return (
    <View style={globalStyles.container}>
      <Text style={globalStyles.title}>About Us</Text>
      <Text style={globalStyles.text}>
        We connect all kinds of animals with loving homes.
      </Text>
    </View>
  );
}
