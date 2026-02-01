export type TxStatus = 'Paid' | 'Pending' | 'Failed';

export interface Transaction {
    id: string;
    user: string;
    status: TxStatus;
    revenue: number;
    date: string;
}

export function generateData(count: number): Transaction[] {
    const statuses: TxStatus[] = ['Paid', 'Pending', 'Failed'];

    return Array.from({ length: count }, (_, i) => {
        const status = statuses[Math.floor(Math.random() * statuses.length)];
        // Random revenue between 100 and 5000
        const revenue = Math.floor(Math.random() * 4900) + 100;

        return {
            id: `INV-${(1000 + i).toString()}`,
            user: `User ${i + 1}`,
            status,
            revenue,
            date: new Date(Date.now() - Math.floor(Math.random() * 10000000000)).toISOString().split('T')[0]
        };
    });
}
