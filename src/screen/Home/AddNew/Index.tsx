import React, { useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import Typography from '../../../assets/Typoraphy/Index';
import styles from './styles';
import { Alert, TextInput, View } from 'react-native';
import colors from '../../../assets/Colors/Index';
import Button from '../../../components/Button/Index';
import { useNavigation } from '@react-navigation/native';
import axios from 'axios';

export default function AddNewScreen() {
  interface empDataType {
    name: string;
    age: number;
    salary: number;
  }
  const navigation = useNavigation();

  const [reqData, setReqData] = useState<empDataType>({
    name: '',
    age: 0,
    salary: 0,
  });

  const handleUpload = async () => {
    const onlyAlphabet = /^[A-Za-z\s]+$/;

    if (!reqData.name) {
      Alert.alert('Warning!', 'Name cannot be empty.');
      return;
    }

    if (!onlyAlphabet.test(reqData.name)) {
      Alert.alert('Warning!', 'Name cannot contain numbers or symbols.');
      return;
    }

    if (!reqData.age || reqData.age <= 0) {
      Alert.alert('Warning!', 'Age cannot be empty.');
      return;
    }

    if (!reqData.salary || reqData.salary <= 0) {
      Alert.alert('Warning!', 'Salary cannot be empty.');
      return;
    }
    try {
      const res = await axios.post(
        'https://dummy.restapiexample.com/api/v1/create',
        reqData,
      );
      if (res.status === 200 || res.status === 201) {
        Alert.alert(
          'Send Data Success!',
          'Data Employess was success submited!',
          [
            {
              text: 'Close',
              style: 'cancel',
            },
          ],
        );
        navigation.goBack();
      }
    } catch (error) {
      console.log('Failed to send data', error);
    }
  };

  return (
    <SafeAreaView style={styles.screen}>
      <Typography style="title">Add New Employee</Typography>
      <View style={styles.containerInput}>
        <TextInput
          style={styles.inputField}
          placeholder="Full Name Employee"
          placeholderTextColor={colors.accent}
          onChangeText={text => setReqData({ ...reqData, name: text })}
        />
        <TextInput
          style={styles.inputField}
          placeholder="Age of employee"
          placeholderTextColor={colors.accent}
          onChangeText={text => setReqData({ ...reqData, age: Number(text) })}
          keyboardType="numeric"
        />
        <TextInput
          style={styles.inputField}
          placeholder="Salary of employee"
          placeholderTextColor={colors.accent}
          onChangeText={text =>
            setReqData({ ...reqData, salary: Number(text) })
          }
          keyboardType="numeric"
        />
      </View>
      <View style={styles.containerButton}>
        <Button text="submit" style="primary" onPress={() => handleUpload()} />
        <Button
          text="cancel"
          style="secondary"
          onPress={() => navigation.goBack()}
        />
      </View>
    </SafeAreaView>
  );
}
