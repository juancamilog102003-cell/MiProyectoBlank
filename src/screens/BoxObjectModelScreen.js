import { StyleSheet, Text, View } from 'react-native'
import react from 'react'

const BoxObjectModelScreen = () => {
  return (
    <View style={styles.container}>
      {/* <Text style={styles.title}>BoxObjectModelScreen</Text> */}

      <View style={styles.purpleBox}></View>
      <View style={styles.purpleBox}><Text>Mi archivo texto</Text></View>
    </View>
  )
}
const styles = StyleSheet.create({
    container: {
      backgroundColor: '#d1091a',
      height: '100%'
    },
    title: {
      fontSize: 40,
      paddingHorizontal: 20,
      paddingVertical: 50,

      borderWidth: 10,
    },
    purpleBox: {
        height: 30,
        backgroundColor: 'purple',
        //margin:20,
        marginHorizontal: 30,
        marginVertical: 40,

        borderWidth: 10,
    }
})

export default BoxObjectModelScreen