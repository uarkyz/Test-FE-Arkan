import React, { useEffect, useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import Typography from '../../../assets/Typoraphy/Index';
import { Alert, TextInput, View } from 'react-native';
import colors from '../../../assets/Colors/Index';
import Button from '../../../components/Button/Index';
import { useNavigation } from '@react-navigation/native';
import styles from './styles';
import { useSelector } from 'react-redux';
import axios from 'axios';
import { RootState } from '../../../redux/store';

interface typeEmp {
  employee_name: string;
  employee_age: number;
  employee_salary: number;
}

export default function EditEmployee() {
  const selectedId = useSelector(
    (state: RootState) => state.employee.selectedId,
  );
  const [detailEmp, setDetailEmp] = useState<typeEmp>({
    employee_name: '',
    employee_age: 0,
    employee_salary: 0,
  });

  useEffect(() => {
    const fetchDetailEmp = async () => {
      try {
        const res = await axios.get(
          `https://dummy.restapiexample.com/api/v1/employee/${selectedId}`,
        );
        setDetailEmp(res.data.data);
      } catch (error) {
        console.log('error fetch detail', error);
      }
    };
    fetchDetailEmp();
  }, [selectedId]);

  const handleSubmit = async () => {
    const payload = {
      name: detailEmp.employee_name,
      age: detailEmp.employee_age,
      salary: detailEmp.employee_salary,
    };

    if (!detailEmp.employee_name) {
      Alert.alert('Warning', 'Name cannot be empty');
      return;
    }

    if (!detailEmp.employee_age || detailEmp.employee_age <= 0) {
      Alert.alert('Warning', 'Age cannot be empty');
      return;
    }

    if (!detailEmp.employee_salary || detailEmp.employee_salary <= 0) {
      Alert.alert('Waraning', 'Salary cannot be empty');
    }
    try {
      const res = await axios.put(
        `https://dummy.restapiexample.com/api/v1/update/${selectedId}`,
        payload,
      );
      console.log('Update berhasil', res.data);
      Alert.alert('Data updated!', res.data.message);
      navigation.goBack();
    } catch (error) {
      console.log('error update employee', error);
    }
  };

  const navigation = useNavigation();
  return (
    <SafeAreaView style={styles.screen}>
      <Typography style="title">Add New Employee</Typography>
      <View style={styles.containerInput}>
        <TextInput
          style={styles.inputField}
          placeholder="Full Name"
          placeholderTextColor={colors.accent}
          value={detailEmp.employee_name}
          onChangeText={text =>
            setDetailEmp({ ...detailEmp, employee_name: text })
          }
        />
        <TextInput
          style={styles.inputField}
          placeholder="Age Employee"
          value={detailEmp.employee_age.toString()}
          placeholderTextColor={colors.accent}
          onChangeText={text =>
            setDetailEmp({ ...detailEmp, employee_age: Number(text) })
          }
          keyboardType="numeric"
        />
        <TextInput
          style={styles.inputField}
          placeholder="Salary Employee"
          value={detailEmp.employee_salary?.toString()}
          placeholderTextColor={colors.accent}
          onChangeText={text =>
            setDetailEmp({ ...detailEmp, employee_salary: Number(text) })
          }
          keyboardType="numeric"
        />
      </View>
      <View style={styles.containerButton}>
        <Button text="submit" style="primary" onPress={handleSubmit} />
        <Button
          text="cancel"
          style="secondary"
          onPress={() => navigation.goBack()}
        />
      </View>
    </SafeAreaView>
  );
}
