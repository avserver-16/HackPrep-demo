import { useState } from "react"
import { ScrollView, Text, TextInput, TouchableOpacity, View } from "react-native"


export default function App() {
  const [number, setNumber] = useState("");
  const [name, setName] = useState("");
  const [contact, setContact] = useState([]);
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
    <View style={{ backgroundColor: "black", height: '100%', width: '100%', padding: 24, paddingTop: 64, gap: 24 }}>
      <Text style={{ fontSize: 24, color: 'white', alignSelf: 'center' }}>
        My Contacts
      </Text>
      <TextInput style={{ borderWidth: 1, borderColor: 'white', height: 45, borderRadius: 12, paddingHorizontal: 12, color: 'white' }}
        placeholderTextColor={"gray"}
        placeholder="Enter Number"
        value={number}
        onChangeText={setNumber}
        keyboardType="numeric"
      />
      <TextInput style={{ borderWidth: 1, borderColor: 'white', height: 45, borderRadius: 12, paddingHorizontal: 12, color: 'white' }}
        placeholderTextColor={"gray"}
        placeholder="Enter Name"
        value={name}
        onChangeText={setName}
      />
      <TouchableOpacity
        onPress={() => addContact()}
        style={{ height: 44, width: '100%', backgroundColor: 'white', borderRadius: 12, justifyContent: 'center', alignItems: 'center' }}>
        <Text>
          Add Number
        </Text>
      </TouchableOpacity>

      <Text style={{ fontSize: 16, color: "white", alignSelf: 'flex-start', marginTop: 24 }}>
        Your Listings
      </Text>
      <ScrollView style={{ width: '100%', backgroundColor: 'rgba(255,255,255,0.1)', borderRadius: 24,padding:20,paddingTop:24 }}>
        {
          contact && contact.length > 0 ? (
            contact.map((item, idx) => (
              <View key={idx} style={{flexDirection:'row',justifyContent:'space-between',height:60,backgroundColor:'white',borderRadius:24,padding:12,marginBottom:24}}>
                <View>
                  <Text style={{fontSize:16}}>{item.name}</Text>
                  <Text style={{fontSize:12,color:'grey'}}>{item.number}</Text>
                </View>
                <TouchableOpacity onPress={() => handleDelete(item.id)} style={{backgroundColor:'#fc4949',paddingHorizontal:12,alignItems:'center',justifyContent:'center',borderRadius:100}}>
                  <Text style={{color:'white'}}>
                    Delete
                  </Text>
                </TouchableOpacity>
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