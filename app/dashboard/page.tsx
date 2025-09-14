"use client";

import { useEffect, useState } from "react";

type LoanApplication = {
    id: string;
    amount: string;
    duration: string;
    repayment: string;
    status: string;
    created_at?: string;

    // 👇 extra user fields from backend JOIN
    userFullName: string;
    userEmail: string;
    userPhone: string;
};

export default function DashboardPage() {
    const [loans, setLoans] = useState<LoanApplication[]>([]);
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchLoanData = async () => {
            try {
                // ✅ get logged-in user
                const storedUser = localStorage.getItem("user");
                if (!storedUser) {
                    setError("⚠️ You must log in to view dashboard.");
                    setLoading(false);
                    return;
                }
                const user = JSON.parse(storedUser);

                const res = await fetch(
                    `${process.env.NEXT_PUBLIC_API_BASE}/dashboard.php`,
                    {
                        method: "POST",
                        headers: { "Content-Type": "application/json" },
                        body: JSON.stringify({ userId: user.id }),
                    }
                );

                if (!res.ok) {
                    setError(`Server error: ${res.status} ${res.statusText}`);
                    return;
                }

                const data = await res.json();

                if (data.error) {
                    setError(`⚠️ ${data.error}`);
                } else if (Array.isArray(data)) {
                    setLoans(data);
                } else if (data) {
                    setLoans([data]);
                } else {
                    setError("⚠️ No loan applications found.");
                }
            } catch (err) {
                setError("⚠️ Failed to fetch loan data (network error)");
            } finally {
                setLoading(false);
            }
        };

        fetchLoanData();
    }, []);

    if (loading) return <p>Loading loan data...</p>;
    if (error) return <p className="text-red-600">{error}</p>;
    if (loans.length === 0) return <p>No loan applications found.</p>;

    return (
        <div className="p-6 max-w-5xl mx-auto">
            <h1 className="text-2xl font-bold mb-6">My Dashboard</h1>

            {/* 👇 Borrower details section */}
            {loans.length > 0 && (
                <div className="mb-6 p-4 border rounded bg-gray-50">
                    <p><strong>Name:</strong> {loans[0].userFullName}</p>
                    <p><strong>Email:</strong> {loans[0].userEmail}</p>
                    <p><strong>Phone:</strong> {loans[0].userPhone}</p>
                </div>
            )}

            <table className="w-full border border-gray-300 text-sm">
                <thead>
                    <tr className="bg-gray-100">
                        <th className="p-2 border">Amount</th>
                        <th className="p-2 border">Duration</th>
                        <th className="p-2 border">Repayment</th>
                        <th className="p-2 border">Status</th>
                        <th className="p-2 border">Applied At</th>
                    </tr>
                </thead>
                <tbody>
                    {loans.map((loan) => (
                        <tr key={loan.id}>
                            <td className="p-2 border">₦{Number(loan.amount).toLocaleString()}</td>
                            <td className="p-2 border">{loan.duration} month(s)</td>
                            <td className="p-2 border">₦{Number(loan.repayment).toLocaleString()}</td>
                            <td className="p-2 border">
                                <span
                                    className={`px-2 py-1 rounded ${loan.status === "approved"
                                        ? "bg-green-500 text-white"
                                        : loan.status === "rejected"
                                            ? "bg-red-500 text-white"
                                            : "bg-yellow-500 text-white"
                                        }`}
                                >
                                    {loan.status}
                                </span>
                            </td>
                            <td className="p-2 border">{loan.created_at ?? "-"}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}
