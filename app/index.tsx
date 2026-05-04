import { FlatList, Text, View } from "react-native";

import AddItemView from '../components/addItemView';
import CustomButton from '../components/customButton';
import CustomHeader from '../components/customeHeader';
import DashboardView from '../components/dashboardView';

import { Transaction } from '../interface/transactionInterface';
import { useAuth } from '../context/AuthContext';

import { useEffect, useState } from 'react';

export default function Index() {
  const { token } = useAuth();

  const BACKEND_BASE_URL = process.env.EXPO_PUBLIC_BACKEND_URL;

  const [tempData, setTempData] = useState<Transaction[]>([]);
  const [show, setShow] = useState(false);

  async function fetchTransactions() {
    try {
      if (!BACKEND_BASE_URL || !token) return;

      const res = await fetch(`${BACKEND_BASE_URL}/api/transactions`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await res.json();
      setTempData(data);
    } catch (err) {
      console.log("Failed to fetch transactions", err);
    }
  }

  useEffect(() => {
    fetchTransactions();
  }, [token]);


  function handleAdd() {
    setShow(true);
  }

  function handleExit() {
    setShow(false);
  }

  return (
    <View style={{ flex: 1, position: 'relative' }}>
      <CustomHeader />
      <DashboardView />

      <FlatList
        style={{ flex: 1, backgroundColor: '#F8F9FA' }}
        data={tempData}
        keyExtractor={(_, index) => index.toString()}
        renderItem={({ item, index }) => (
  <View
    style={{
      padding: 16,
      marginVertical: 8,
      marginHorizontal: 15,
      backgroundColor: '#FFFFFF',
      borderRadius: 12,
      borderWidth: 1,
      borderColor: '#E9ECEF',
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.08,
      shadowRadius: 4,
      elevation: 2,
    }}
  >
    {/* TOP ROW: CATEGORY + TYPE */}
    <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
      <Text style={{ fontSize: 14, fontWeight: '600', color: '#343A40' }}>
        {index + 1}. {item.category}
      </Text>

      <Text style={{ fontSize: 12, color: '#6C757D', fontWeight: '500' }}>
        {item.type.toUpperCase()}
      </Text>
    </View>

    {/* AMOUNT */}
    <Text
      style={{
        fontSize: 18,
        fontWeight: '700',
        marginTop: 6,
        color: '#212529',
      }}
    >
      ₱{item.amount}
    </Text>

    {/* DESCRIPTION */}
    <Text
      style={{
        fontSize: 13,
        color: '#6C757D',
        marginTop: 4,
        lineHeight: 18,
      }}
    >
      {item.description}
    </Text>

    {/* DATE */}
    <Text
      style={{
        fontSize: 11,
        color: '#ADB5BD',
        marginTop: 6,
      }}
    >
      {item.date}
    </Text>
  </View>
)}
      />

      {!show && (
        <CustomButton
          title="add"
          handleAdd={handleAdd}
          handleExit={handleExit}
        />
      )}

      {show && (
        <AddItemView
          handleAdd={handleAdd}
          handleExit={handleExit}
          onSuccess={fetchTransactions}
        />
      )}
    </View>
  );
}