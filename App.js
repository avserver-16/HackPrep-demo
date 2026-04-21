import { useState } from "react"
import { ScrollView, Text, TextInput, TouchableOpacity, View } from "react-native"
import Card from "./src/Card";


export default function App() {
  const [number, setNumber] = useState("");
  const [name, setName] = useState("");
  const [contact, setContact] = useState([]);
  const [isDark, setIsDark] = useState(true);
  const addContact = () => {
    const newContact = {
      id: Date.now().toString(),
      number: number,
      name: name,
    }
    setContact([...contact, newContact]);
    setName("");
    setNumber("");
  }
  const handleDelete = (id) => {
    setContact(contact.filter(item => item && item.id !== id));
  };
  return (
    <View style={{ backgroundColor: isDark ? "black" : 'white', height: '100%', width: '100%', padding: 24, paddingTop: 64, gap: 24 }}>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
        <Text style={{ fontSize: 24, color: isDark ? 'white' : 'black', alignSelf: 'center' }}>
          My Contacts
        </Text>
        <TouchableOpacity
          style={{ height: 32, width: 100, backgroundColor: isDark ? 'white' : 'black', borderRadius: 100, alignItems: 'center', justifyContent: 'center' }}
          onPress={() => { setIsDark(prev => !prev); console.log(isDark) }}>
          <Text style={{ color: isDark ? 'black' : 'white' }}>
            {isDark ? 'Light' : 'Dark'} Mode
          </Text>
        </TouchableOpacity>
      </View>
      <TextInput style={{ borderWidth: 1, borderColor: isDark ? 'white' : 'black', height: 45, borderRadius: 12, paddingHorizontal: 12, color: isDark ? 'white' : 'black' }}
        placeholderTextColor={"gray"}
        placeholder="Enter Number"
        value={number}
        onChangeText={setNumber}
        keyboardType="numeric"
      />
      <TextInput style={{ borderWidth: 1, borderColor: isDark ? 'white' : 'black', height: 45, borderRadius: 12, paddingHorizontal: 12, color: isDark ? 'white' : 'black' }}
        placeholderTextColor={"gray"}
        placeholder="Enter Name"
        value={name}
        onChangeText={setName}
      />
      <TouchableOpacity
        onPress={() => addContact()}
        style={{ height: 44, width: '100%', backgroundColor: isDark ? 'white' : 'black', borderRadius: 12, justifyContent: 'center', alignItems: 'center' }}>
        <Text style={{ color: isDark ? 'black' : 'white' }}>
          Add Number
        </Text>
      </TouchableOpacity>

      <Text style={{ fontSize: 16, color: isDark ? 'white' : 'black', alignSelf: 'flex-start', marginTop: 24 }}>
        Your Listings
      </Text>
      <ScrollView style={{ width: '100%', backgroundColor: isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)', borderRadius: 24, padding: 20, paddingTop: 24 }}>
        {
          contact && contact.length > 0 ? (
            contact.map((item, idx) => (
              <View key={idx}>
                <Card item={item} onPress={() => handleDelete(item.id)} />
              </View>
            ))
          ) : (
            <Text style={{ fontSize: 16, color: "gray", alignSelf: 'center', justifyContent: 'center', top: 24 }}>
              No Contacts Available
            </Text>
          )
        }
      </ScrollView>
    </View>
  )
}