import React, { useEffect, useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import Button from '../../components/Button/Index';
import styles from './styles';
import { Alert, FlatList, View } from 'react-native';
import Typography from '../../assets/Typoraphy/Index';
import axios from 'axios';
import { useDispatch } from 'react-redux';
import { setSelectedId } from '../../redux/emplSlice';

export default function HomeScreen({ navigation }: any) {
  const [dataEmployee, setDataEmployee] = useState<itemProp[]>([]);

  interface itemProp {
    id: number;
    employee_name: string;
    employee_age: number;
    employee_salary: number;
  }

  useEffect(() => {
    const getDataEmployee = async () => {
      try {
        const res = await axios.get(
          'https://dummy.restapiexample.com/api/v1/employees',
        );
        setDataEmployee(res.data.data);
        console.log('data respon: ', res.data.data);
      } catch (error) {
        console.log('Error Get Employee: ', error);
      }
    };
    getDataEmployee();
  }, []);

  const handleDelete = async (id: number) => {
    try {
      const res = await axios.delete(
        `https://dummy.restapiexample.com/api/v1/delete/${id}`,
      );
      if (res.status === 200) {
        console.log('data delete success');
      }
    } catch (error) {
      console.log('Error delete Employee', error);
      Alert.alert(`${error}`);
    }
  };

  const dispatch = useDispatch();

  const handleEdit = async (id: number) => {
    dispatch(setSelectedId(id));
    navigation.navigate('EditEmployee');
  };

  const handleAlert = async (employee: itemProp) => {
    return Alert.alert(
      `Would you like to delete employee (${dataEmployee})`,
      'are you sure want to delete this employee?',
      [
        {
          text: 'Agree',
          onPress: () => handleDelete(employee.id),
        },
        {
          text: 'Dissagree',
          style: 'cancel',
        },
      ],
    );
  };

  const cardEmployee = ({ item, index }: any) => {
    console.log('rendering item: ', item.employee_name);
    return (
      <View style={styles.cardEmployee}>
        <Typography style="number">{index + 1 + `.`}</Typography>
        <Typography style="title">{item.employee_name}</Typography>
        <Typography style="body">{`Age: ${item.employee_age}`}</Typography>
        <Typography style="body">{`Salary: ${item.employee_salary}`}</Typography>
        <View style={styles.containerAction}>
          <Button
            text="Edit"
            style="secondary"
            onPress={() => handleEdit(item.id)}
          />
          <Button
            text="Delete"
            style="primary"
            onPress={() => handleAlert(item.id)}
          />
        </View>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.screen}>
      <Button
        text="Add Employee"
        style="secondary"
        onPress={() => navigation.navigate('AddNew')}
      />
      <View style={styles.containerEmployee}>
        <Typography style="title">Employee Lists:</Typography>
        <FlatList
          data={dataEmployee}
          renderItem={cardEmployee}
          keyExtractor={item => item.id.toString()}
          contentContainerStyle={styles.containerList}
          nestedScrollEnabled
        />
      </View>
    </SafeAreaView>
  );
}
