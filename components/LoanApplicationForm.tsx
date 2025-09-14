"use client";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { nigerianBanks } from "../data/banks";

export default function LoanApplicationForm() {
  const router = useRouter();

  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    bvn: "",
    nin: "",
    employmentOrBusiness: "",
    loanPurpose: "",
    guarantorName: "",
    guarantorPhone: "",
    guarantorAddress: "",
    guarantorRelationship: "",
    bank: "",
    accountNumber: "",
    amount: "",
    duration: "",
    repayment: "",
    status: "pending",
  });

  const [status, setStatus] = useState("");
  const [repayment, setRepayment] = useState<number | null>(null);
  const [processing, setProcessing] = useState(false);

  const [userId, setUserId] = useState<string | null>(null);

  // ✅ get logged-in userId
  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      try {
        const parsed = JSON.parse(storedUser);
        setUserId(parsed.id?.toString() || null);
      } catch (e) {
        console.error("Failed to parse stored user", e);
      }
    }
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    if (name === "amount" || name === "duration") {
      const amount = name === "amount" ? Number(value) : Number(formData.amount);
      const duration = name === "duration" ? Number(value) : Number(formData.duration);

      if (amount >= 5000 && amount <= 500000) {
        let interest = 0;
        if (duration === 1) interest = 0.4;
        if (duration === 2) interest = 0.5;
        if (duration === 3) interest = 0.6;

        const totalRepayment = amount + amount * interest;
        setRepayment(totalRepayment);

        setFormData((prev) => ({ ...prev, repayment: totalRepayment.toString() }));
      } else {
        setRepayment(null);
        setFormData((prev) => ({ ...prev, repayment: "" }));
      }
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!userId) {
      setStatus("⚠️ User not recognized. Please log in again.");
      return;
    }

    const amount = Number(formData.amount);
    if (amount < 5000 || amount > 500000) {
      setStatus("⚠️ Loan amount must be between ₦5,000 and ₦500,000.");
      return;
    }

    setProcessing(true);

    try {
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_BASE}/loan-application.php`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ ...formData, userId }),
        }
      );

      const result = await response.json();
      if (result.success) {
        setStatus("✅ Loan application submitted successfully!");

        // 👉 Immediately redirect to dashboard
        router.push("/dashboard");

        // 👉 Auto logout after 4 minutes
        setTimeout(() => {
          localStorage.removeItem("user");
          router.push("/login");
        }, 4 * 60 * 1000);

      } else {
        setStatus(result.message || "❌ Failed to submit loan application.");
      }
    } catch (error) {
      setStatus("⚠️ Network error. Please try again.");
    } finally {
      setProcessing(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto bg-white shadow-md rounded-lg p-6 relative">
      {/* Header */}
      <div className="flex items-center gap-3 mb-6">
        <img src="/rml-logo.png" alt="RML Logo" className="h-10 w-10 object-contain" />
        <h1 className="text-2xl font-bold text-gray-800">Rain Money Application</h1>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Full Name */}
        <input
          type="text"
          name="fullName"
          placeholder="Full Name"
          value={formData.fullName}
          onChange={handleChange}
          className="w-full p-2 border rounded"
          required
        />

        {/* Phone */}
        <input
          type="tel"
          name="phone"
          placeholder="Phone Number"
          value={formData.phone}
          onChange={handleChange}
          className="w-full p-2 border rounded"
          required
        />

        {/* BVN */}
        <input
          type="text"
          name="bvn"
          placeholder="BVN"
          value={formData.bvn}
          onChange={handleChange}
          className="w-full p-2 border rounded"
          required
        />

        {/* NIN */}
        <input
          type="text"
          name="nin"
          placeholder="NIN"
          value={formData.nin}
          onChange={handleChange}
          className="w-full p-2 border rounded"
          required
        />

        {/* Employment or Business */}
        <input
          type="text"
          name="employmentOrBusiness"
          placeholder="Employment / Business"
          value={formData.employmentOrBusiness}
          onChange={handleChange}
          className="w-full p-2 border rounded"
          required
        />

        {/* Loan Purpose */}
        <input
          type="text"
          name="loanPurpose"
          placeholder="Loan Purpose"
          value={formData.loanPurpose}
          onChange={handleChange}
          className="w-full p-2 border rounded"
          required
        />

        {/* Guarantor Section */}
        <input
          type="text"
          name="guarantorName"
          placeholder="Guarantor Name"
          value={formData.guarantorName}
          onChange={handleChange}
          className="w-full p-2 border rounded"
          required
        />

        <input
          type="text"
          name="guarantorPhone"
          placeholder="Guarantor Phone"
          value={formData.guarantorPhone}
          onChange={handleChange}
          className="w-full p-2 border rounded"
          required
        />

        <input
          type="text"
          name="guarantorAddress"
          placeholder="Guarantor Address"
          value={formData.guarantorAddress}
          onChange={handleChange}
          className="w-full p-2 border rounded"
          required
        />

        <input
          type="text"
          name="guarantorRelationship"
          placeholder="Guarantor Relationship"
          value={formData.guarantorRelationship}
          onChange={handleChange}
          className="w-full p-2 border rounded"
          required
        />

        {/* Bank Selection */}
        <select
          name="bank"
          value={formData.bank}
          onChange={handleChange}
          className="w-full p-2 border rounded"
          required
        >
          <option value="">-- Select Bank --</option>
          {nigerianBanks.map((bank) => (
            <option key={bank} value={bank}>
              {bank}
            </option>
          ))}
        </select>

        {/* Account Number */}
        <input
          type="text"
          name="accountNumber"
          placeholder="Account Number"
          value={formData.accountNumber}
          onChange={handleChange}
          className="w-full p-2 border rounded"
          required
        />

        {/* Loan Amount */}
        <input
          type="number"
          name="amount"
          placeholder="Loan Amount"
          value={formData.amount}
          onChange={handleChange}
          className="w-full p-2 border rounded"
          required
        />

        {/* Loan Duration */}
        <select
          name="duration"
          value={formData.duration}
          onChange={handleChange}
          className="w-full p-2 border rounded"
          required
        >
          <option value="">-- Select Duration --</option>
          <option value="1">1 Month</option>
          <option value="2">2 Months</option>
          <option value="3">3 Months</option>
        </select>

        {/* Repayment amount (calculated) */}
        {repayment && (
          <p className="text-sm text-gray-700">
            Total Repayment Amount: <span className="font-semibold">₦{repayment.toLocaleString()}</span>
          </p>
        )}

        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
        >
          Submit Application
        </button>
      </form>

      {/* Processing popup */}
      {processing && (
        <div className="absolute inset-0 bg-white bg-opacity-90 flex flex-col items-center justify-center">
          <div className="animate-spin h-10 w-10 border-4 border-blue-600 border-t-transparent rounded-full mb-3"></div>
          <p className="text-gray-700">Processing your application...</p>
        </div>
      )}

      {/* Status message */}
      {status && !processing && (
        <p className="mt-4 text-center">{status}</p>
      )}
    </div>
  );
}
