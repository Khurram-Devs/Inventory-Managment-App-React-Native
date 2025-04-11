import {useState} from 'react';
import {Pressable, StyleSheet, Text, TextInput, View} from 'react-native';
import ItemDisplayComponent from './Components/ItemDisplayComponent';

const ManageStock = ({data, setData}) => {
  const [itemId, setItemId] = useState('');
  const [itemName, setItemName] = useState('');
  const [itemStockAmount, setItemStockAmount] = useState('');
  const [itemStockUnit, setItemStockUnit] = useState('');
  const [editState, setEditState] = useState(false)

  const handleAddItem = () => {

    if (itemName == null || itemName == "" || itemStockAmount == null || itemStockAmount == "" || itemStockUnit == null || itemStockUnit == "") {
        return;
    }else {

    const newItem = {
      id: Date.now(),
      name: itemName,
      stock: itemStockAmount,
      unit: itemStockUnit,
    };
    setData([...data, newItem]);
    setItemName('');
    setItemStockAmount('');
    setItemStockUnit('');

}
  };

  const handleUpdateItem = () => {
    setData(data.map((item)=> (
        item.id === itemId ? {...item, name: itemName, stock: itemStockAmount, unit: itemStockUnit} : item
    )))

    setItemId('');
    setItemName('');
    setItemStockAmount('');
    setItemStockUnit('');

    setEditState(false)
  };


  return (
    <View style={styles.container}>
      <TextInput
        placeholder="Enter an item name..."
        placeholderTextColor="#999"
        style={styles.input}
        value={itemName}
        onChangeText={name => setItemName(name)}
      />
      <TextInput
        placeholder="Enter an item stock amount..."
        placeholderTextColor="#999"
        style={styles.input}
        value={itemStockAmount}
        onChangeText={amount => setItemStockAmount(amount)}
      />
      <TextInput
        placeholder="Enter an item stock unit..."
        placeholderTextColor="#999"
        style={styles.input}
        value={itemStockUnit}
        onChangeText={unit => setItemStockUnit(unit)}
      />
      <Pressable style={styles.addItemButton} onPress={() => editState == false ? handleAddItem() :  handleUpdateItem()}>
        <Text style={styles.addItemButtonText}>{editState == false ? "ADD ITEM" : "EDIT ITEM"}</Text>
      </Pressable>

      <ItemDisplayComponent data={data} view={1} setData={setData} setItemName={setItemName} setItemStockAmount={setItemStockAmount} setItemStockUnit={setItemStockUnit} setItemId={setItemId} setEditState={setEditState}/>
    </View>
  );
};

export default ManageStock;

const styles = StyleSheet.create({
  container: {
    paddingVertical: '4%',
    gap: 15,
  },
  input: {
    borderWidth: 1.5,
    borderColor: '#D7F68FFF',
    paddingHorizontal: 15,
    paddingVertical: 10,
    borderRadius: 7,
  },
  addItemButton: {
    backgroundColor: '#CABFEEFF',
    paddingHorizontal: 15,
    paddingVertical: 10,
    borderRadius: 7,
    justifyContent: 'center',
    alignItems: 'center',
  },
  addItemButtonText: {
    color: '#fff',
    fontSize: 15,
    fontWeight: 'bold',
  },
});
