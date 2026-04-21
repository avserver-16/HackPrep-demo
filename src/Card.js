import react from "react";
import { Text, TouchableOpacity, View } from "react-native";

export default function Card({item,onPress}) {
    // console.log(item)
    return (
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', height: 60, backgroundColor: 'white', borderRadius: 24, padding: 12, marginBottom: 24 }}>
            <View>
                <Text style={{ fontSize: 16 }}>{item.name}</Text>
                <Text style={{ fontSize: 12, color: 'grey' }}>{item.number}</Text>
            </View>
            <TouchableOpacity onPress={onPress} style={{ backgroundColor: '#fc4949', paddingHorizontal: 12, alignItems: 'center', justifyContent: 'center', borderRadius: 100 }}>
                <Text style={{ color: 'white' }}>
                    Delete
                </Text>
            </TouchableOpacity>
        </View>
    )
}