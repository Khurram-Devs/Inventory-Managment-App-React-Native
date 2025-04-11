import { FlatList, StyleSheet, Text, View } from 'react-native'
import ItemDisplayComponent from './Components/ItemDisplayComponent'

const AllItems = ({data}) => {
    
  return (
    <ItemDisplayComponent data={data} view={0}/>
  )
}

export default AllItems

const styles = StyleSheet.create({})