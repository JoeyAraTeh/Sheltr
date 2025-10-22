import { View, Text } from "react-native";
import globalStyles from "../styles/globalStyles";

export default function PetsScreen() {
  return (
    <View style={globalStyles.container}>
      <Text style={globalStyles.title}>Adoptable Pets</Text>
      <Text style={globalStyles.text}>
        List of available pets will appear here.
      </Text>
    </View>
  );
}
