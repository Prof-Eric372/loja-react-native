import {ScrollView, SafeAreaView,StatusBar, StyleSheet, Image, Text, FlatList} from 'react-native';
import {list} from './data'
import {ProductItem} from './components/product-item';
import {Product} from './types/Product';

function App (){
  return (
    <SafeAreaView style ={styles.container}>
    <Image 
    source = {require('./assets/hero.jpg')}
    resizeMode ='cover'
    style = {styles.hero}
    />

    <ScrollView style = {styles.area}>
    <Text style = {styles.h1}>Produtos</Text>
    <FlatList 
    data = {list}
    renderItem ={({item}:{item: Product})=>
     (<ProductItem product = {item} />)}
    keyExtractor = {item => item.id.toString()}
    
    />
    </ScrollView>

    </SafeAreaView>
  );
}

const styles = StyleSheet.create ({
  container: {
    marginTop: StatusBar.currentHeight || 0
  },
  hero : {
    width: '100%',
    height: 120
  },
  h1: {
    fontSize: 24,
    marginBottom: 10
  },
  area: {
    padding: 10
  }
})

export default App;
