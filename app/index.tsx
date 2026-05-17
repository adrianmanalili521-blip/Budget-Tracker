import {
  Alert,
  FlatList,
  Text,
  View,
  Pressable,
} from 'react-native';

import {
  useEffect,
  useState,
} from 'react';

import AddItemView from '../components/addItemView';
import CustomButton from '../components/customButton';
import CustomHeader from '../components/customeHeader';
import DashboardView from '../components/dashboardView';

import { Transaction } from '../interface/transactionInterface';

import { useAuth } from '../context/AuthContext';

import {
  useTransactions,
} from '../context/TransactionContext';

export default function IndexScreen() {

  const { token } = useAuth();

  const {
    transactions,
    setTransactions,
  } = useTransactions();

  const BACKEND_BASE_URL =
    process.env.EXPO_PUBLIC_BACKEND_URL;

  const [show, setShow] =
    useState(false);

  const [sortType, setSortType] =
    useState<'date' | 'id'>('date');

  // FETCH TRANSACTIONS
  async function fetchTransactions() {

    try {

      if (!BACKEND_BASE_URL || !token)
        return;

      const res = await fetch(
        `${BACKEND_BASE_URL}/api/transactions`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data: Transaction[] =
        await res.json();

      // SORT DATA
      const sortedData = [...data].sort(
        (a, b) => {

          // SORT BY DATE
          if (sortType === 'date') {

            return (
              new Date(b.date).getTime() -
              new Date(a.date).getTime()
            );
          }

          // SORT BY ID
          return String(a.id).localeCompare(
            String(b.id)
          );
        }
      );

      // SAVE TO GLOBAL CONTEXT
      setTransactions(sortedData);

    } catch (err) {

      console.log(
        'Failed to fetch transactions',
        err
      );
    }
  }

  // DELETE
  async function handleDelete(
    id?: string
  ) {

    try {

      if (
        !id ||
        !BACKEND_BASE_URL ||
        !token
      )
        return;

      Alert.alert(
        'Delete Transaction',
        'Are you sure you want to delete this transaction?',
        [
          {
            text: 'Cancel',
            style: 'cancel',
          },

          {
            text: 'Delete',
            style: 'destructive',

            onPress: async () => {

              const res = await fetch(
                `${BACKEND_BASE_URL}/api/transactions/${id}`,
                {
                  method: 'DELETE',

                  headers: {
                    Authorization: `Bearer ${token}`,
                  },
                }
              );

              if (!res.ok) {

                throw new Error(
                  'Failed to delete transaction'
                );
              }

              // REMOVE FROM CONTEXT
              setTransactions((prev) =>
                prev.filter(
                  (item) =>
                    item.id !== id
                )
              );
            },
          },
        ]
      );

    } catch (err) {

      console.log(
        'Delete failed',
        err
      );
    }
  }

  // FETCH ON LOAD
  useEffect(() => {

    fetchTransactions();

  }, [token, sortType]);

  function handleAdd() {
    setShow(true);
  }

  function handleExit() {
    setShow(false);
  }

  return (

    <View
      style={{
        flex: 1,
        position: 'relative',
      }}
    >

      {/* HEADER */}
      <CustomHeader />

      {/* DASHBOARD */}
      <DashboardView
        transactions={transactions}
      />

      {/* SORT BUTTONS */}
      <View
        style={{
          flexDirection: 'row',
          justifyContent: 'center',
          gap: 10,
          marginBottom: 10,
        }}
      >

        {/* SORT DATE */}
        <Pressable
          onPress={() =>
            setSortType('date')
          }

          style={{
            backgroundColor:
              sortType === 'date'
                ? '#4A90E2'
                : '#CED4DA',

            paddingVertical: 10,
            paddingHorizontal: 15,
            borderRadius: 10,
          }}
        >

          <Text
            style={{
              color: '#FFF',
              fontWeight: 'bold',
            }}
          >
            Sort by Date
          </Text>

        </Pressable>

        {/* SORT ID */}
        <Pressable
          onPress={() =>
            setSortType('id')
          }

          style={{
            backgroundColor:
              sortType === 'id'
                ? '#4A90E2'
                : '#CED4DA',

            paddingVertical: 10,
            paddingHorizontal: 15,
            borderRadius: 10,
          }}
        >

          <Text
            style={{
              color: '#FFF',
              fontWeight: 'bold',
            }}
          >
            Sort by ID
          </Text>

        </Pressable>

      </View>

      {/* TRANSACTION LIST */}
      <FlatList
        style={{
          flex: 1,
          backgroundColor: '#F8F9FA',
        }}

        data={transactions}

        keyExtractor={(
          item,
          index
        ) =>
          item.id
            ? item.id.toString()
            : index.toString()
        }

        renderItem={({
          item,
          index,
        }) => (

          <View
            style={{
              padding: 16,
              marginVertical: 8,
              marginHorizontal: 15,

              backgroundColor:
                '#FFFFFF',

              borderRadius: 12,

              borderWidth: 1,

              borderColor: '#E9ECEF',

              shadowColor: '#000',

              shadowOffset: {
                width: 0,
                height: 2,
              },

              shadowOpacity: 0.08,

              shadowRadius: 4,

              elevation: 2,
            }}
          >

            {/* TOP ROW */}
            <View
              style={{
                flexDirection: 'row',
                justifyContent:
                  'space-between',
              }}
            >

              <Text
                style={{
                  fontSize: 14,
                  fontWeight: '600',
                  color: '#343A40',
                }}
              >
                {index + 1}.{' '}
                {item.category}
              </Text>

              <Text
                style={{
                  fontSize: 12,
                  color: '#6C757D',
                  fontWeight: '500',
                }}
              >
                {item.type.toUpperCase()}
              </Text>

            </View>

            {/* AMOUNT */}
            <Text
              style={{
                fontSize: 18,
                fontWeight: '700',
                marginTop: 6,

                color:
                  item.type ===
                  'income'
                    ? '#28A745'
                    : '#DC3545',
              }}
            >
              {item.type ===
              'income'
                ? '+'
                : '-'}{' '}
              ₱
              {item.amount.toFixed(
                2
              )}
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

            {/* DELETE BUTTON */}
            <View
              style={{
                marginTop: 12,
                alignItems:
                  'flex-end',
              }}
            >

              <Pressable
                onPress={() =>
                  handleDelete(
                    item.id
                  )
                }

                style={{
                  backgroundColor:
                    '#DC3545',

                  paddingVertical: 8,

                  paddingHorizontal: 14,

                  borderRadius: 8,
                }}
              >

                <Text
                  style={{
                    color: '#FFF',
                    fontWeight:
                      'bold',
                  }}
                >
                  Delete
                </Text>

              </Pressable>

            </View>

          </View>
        )}
      />

      {/* ADD BUTTON */}
      {!show && (
        <CustomButton
          title="add"
          handleAdd={handleAdd}
          handleExit={handleExit}
        />
      )}

      {/* ADD MODAL */}
      {show && (
        <AddItemView
          handleExit={handleExit}
          onSuccess={
            fetchTransactions
          }
        />
      )}

    </View>
  );
}