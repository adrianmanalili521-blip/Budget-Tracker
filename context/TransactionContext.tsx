import {
    createContext,
    useContext,
    useState,
    ReactNode,
} from 'react';

import { Transaction } from '../interface/transactionInterface';

interface TransactionContextType {
    transactions: Transaction[];
    setTransactions: React.Dispatch<
        React.SetStateAction<Transaction[]>
    >;
}

const TransactionContext =
    createContext<TransactionContextType | null>(
        null
    );

export function TransactionProvider({
    children,
}: {
    children: ReactNode;
}) {

    const [transactions, setTransactions] =
        useState<Transaction[]>([]);

    return (
        <TransactionContext.Provider
            value={{
                transactions,
                setTransactions,
            }}
        >
            {children}
        </TransactionContext.Provider>
    );
}

export function useTransactions() {

    const context =
        useContext(TransactionContext);

    if (!context) {
        throw new Error(
            'useTransactions must be used inside TransactionProvider'
        );
    }

    return context;
}