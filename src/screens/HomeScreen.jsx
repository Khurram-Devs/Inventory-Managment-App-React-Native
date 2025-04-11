import {Pressable, StyleSheet, Text, View} from 'react-native';
import {useState} from 'react';
import AllItems from './AllItems';
import ManageStock from './ManageStock';

const HomeScreen = () => {
  const [view, setView] = useState(0);

  const [data, setData] = useState([
    {id: 1, name: 'wheat', stock: "25", unit: 'kg', dateAdded : "1742200113002"},
    {id: 2, name: 'rice', stock: "16", unit: 'kg'},
    {id: 3, name: 'sugar', stock: "21", unit: 'kg'},
    {id: 4, name: 'flour', stock: "17", unit: 'kg'},
    {id: 5, name: 'egg', stock: "6", unit: 'dozen'},
  ]);
console.log(Date.now())
  

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Dashboard</Text>
      <View style={styles.btnContainer}>
        <Pressable
          style={[
            styles.dashBtn,
            view === 0 ? {backgroundColor: 'green'} : null,
          ]}
          onPress={() => setView(0)}>
          <Text
            style={[
              styles.dashBtnText,
              view === 0 ? styles.activeDashBtnText : null,
            ]}>
            All Items
          </Text>
        </Pressable>
        <Pressable
          style={[styles.dashBtn, view === 1 ? {backgroundColor: 'red'} : null]}
          onPress={() => setView(1)}>
          <Text
            style={[
              styles.dashBtnText,
              view === 1 ? styles.activeDashBtnText : null,
            ]}>
            Low Stock
          </Text>
        </Pressable>
        <Pressable
          style={[
            styles.dashBtn,
            view === 2 ? {backgroundColor: 'purple'} : null,
          ]}
          onPress={() => setView(2)}>
          <Text
            style={[
              styles.dashBtnText,
              view === 2 ? styles.activeDashBtnText : null,
            ]}>
            Manage Stock
          </Text>
        </Pressable>
      </View>

      {view === 0 && <AllItems data={data} />}
      {view === 1 && <AllItems data={data.filter(item => item.stock < 20)} />}
      {view === 2 && <ManageStock data={data} setData={setData} />}
    </View>
  );
};

export default HomeScreen;

const styles = StyleSheet.create({
  container: {
    width: '100%',
    height: '100%',
    padding: '4%',
  },

  title: {
    fontSize: 24,
    fontWeight: '500',
    color: '#333',
    marginBottom: 10,
  },
  btnContainer: {
    flexDirection: 'row',
    gap: 10,
    marginVertical: 10,
  },
  dashBtn: {
    paddingVertical: '4',
    paddingHorizontal: '10',
    borderRadius: 50,
    borderWidth: 1,
    borderColor: 'green',
  },
  dashBtnText: {
    color: 'green',
    fontSize: 16,
    fontWeight: 600,
  },
  activeDashBtnText: {
    color: '#fff',
  },
});
