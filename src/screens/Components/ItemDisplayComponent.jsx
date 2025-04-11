import { StyleSheet, Text, View, FlatList, Pressable,} from 'react-native'

const ItemDisplayComponent = ({data,view, setData, setItemName, setItemStockAmount, setItemStockUnit, setItemId, setEditState}) => {
  
  const handleDelete = (id) => {  
    const newData = data.filter((item) => item.id != id)
    setData(newData)
    
  }



  const handleEdit = (id) => {  
    const thisData = data.filter((item) => item.id == id)
    
    const itemId = thisData[0].id
    const itemName = thisData[0].name
    const itemStockAmount = thisData[0].stock
    const itemStockUnit = thisData[0].unit

    setItemId(itemId);
    setItemName(itemName);
    setItemStockAmount(itemStockAmount);
    setItemStockUnit(itemStockUnit);

    setEditState(true)
    
  }

  return (
    <View style={{marginTop:10}}>
    <View style={styles.headingContainer}>
      {view === 0 && <Text style={styles.headingText}>Item</Text>}
      {view === 0 && <Text style={styles.headingText}>Quantity</Text>}

      {view === 1 && <Text style={styles.headingText}>All Items In The Stock</Text>}
      
      
    </View>

    <FlatList
      data={data}
      keyExtractor={item => item.id}
      
      renderItem={({item}) => (
        <View
          style={[
            styles.itemContainer,
            item.stock <= 20 ? {backgroundColor: '#ffadad'} : null,
          ]}>
          
          <Text style={styles.itemText}>{item.name}</Text>
          <Text style={styles.itemText}>
            {item.stock} {item.unit}
          </Text>
          
          {view === 1 && <View style={styles.actionsContainer}>
          <Pressable onPress={()=> handleEdit(item.id)}><Text style={styles.actionsText}>Edit</Text></Pressable>
          <Pressable onPress={()=> handleDelete(item.id)}><Text style={styles.actionsText}>Delete</Text></Pressable>
          </View>}


        </View>
      )}
    />


    
  </View>
  )
}

export default ItemDisplayComponent

const styles = StyleSheet.create({
    headingContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingHorizontal: 15,
        paddingVertical: 10,
        marginVertical: 10,
        borderRadius: 15,
        backgroundColor: '#ddd',
      },
      headingText: {
        fontWeight: 900,
        fontSize: 18,
      },
      itemContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingHorizontal: 15,
        backgroundColor: '#b6ffb6',
        marginVertical: 4,
        paddingVertical: 8,
        borderRadius: 9,
      },
      itemText: {
        fontSize: 16,
        fontWeight: '500',
        textTransform: "capitalize",
        width: "100"
      },
      actionsContainer: {
        flexDirection: "row",
        gap:10,
      },
      actionsText: {
        fontWeight: "bold",
        fontStyle: "italic",
        textDecorationLine: "underline",
      }
})