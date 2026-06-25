'use client';

import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';

const API_URL = process.env.NEXT_PUBLIC_API_URL;

const DemoAttendancePage = () => {
  const searchParams = useSearchParams();

  const [step, setStep] = useState('EMAIL'); // EMAIL | FORM | DONE
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);

  const [formFields, setFormFields] = useState([]);
  const [formValues, setFormValues] = useState({});

  const [message, setMessage] = useState('');
  const [batchId, setBatchId] = useState('');
  const [date, setDate] = useState('');

  // ✅ FIX: correct query params
  useEffect(() => {
    const batchIdParam = searchParams.get('BatchId');
    const dateParam = searchParams.get('date');

    if (batchIdParam && dateParam) {
      setBatchId(batchIdParam);
      setDate(dateParam);
    } else {
      setMessage('❌ Invalid URL. Missing batchId or date');
    }
  }, [searchParams]);

  // -------- EMAIL SUBMIT --------
  const handleEmailSubmit = async (e) => {
    e.preventDefault();
    if (!email) return;

    setLoading(true);
    setMessage('');

    try {
      const res = await fetch(`${API_URL}/demo-enrollment/qr-checkin`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, batchId, date }),
      });

      const data = await res.json();

      if (data.status === 'SUCCESS') {
        setStep('DONE');
        setMessage('✅ Check-in successful');
        return;
      }

      if (data.status === 'NEED_DETAILS') {
        setFormFields(data.form.fields);

        // initialize form
        const init = {};
        data.form.fields.forEach(f => (init[f.key] = ''));
        setFormValues(init);

        setStep('FORM');
        return;
      }

      setMessage('❌ ' + (data.message || 'Something went wrong'));
    } catch {
      setMessage('❌ Network error');
    } finally {
      setLoading(false);
    }
  };

  // -------- FORM SUBMIT --------
  const handleFormSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');

    try {
      const customFields = {};

      Object.keys(formValues).forEach((key) => {
        if (!['name', 'phone'].includes(key)) {
          customFields[key] = formValues[key];
        }
      });

      const res = await fetch(`${API_URL}/demo-enrollment/qr-checkin`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email,
          name: formValues.name,
          phone: formValues.phone,
          batchId,
          date,
          customFields,
        }),
      });

      const data = await res.json();

      if (data.status === 'SUCCESS') {
        setStep('DONE');
        setMessage('✅ Check-in successful');
        return;
      }

      setMessage('❌ Submission failed');
    } catch {
      setMessage('❌ Network error');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (key, value) => {
    setFormValues((prev) => ({ ...prev, [key]: value }));
  };

  const getLabel = (f) =>
    f.label || f.key.replace(/_/g, ' ').replace(/\b\w/g, (l) => l.toUpperCase());

  // -------- UI --------
  return (
    <div className="pt-20 pb-32 flex items-center justify-center bg-gray-50">
      <div className="w-full max-w-md bg-white p-6 rounded-lg shadow">

        <h2 className="text-xl font-bold mb-4">Demo Attendance</h2>

        {batchId && date && (
          <p className="text-sm text-gray-600 mb-4">
            Batch: {batchId} | Date: {date}
          </p>
        )}

        {message && (
          <div className="mb-4 text-sm">{message}</div>
        )}

        {/* -------- EMAIL -------- */}
        {step === 'EMAIL' && (
          <form onSubmit={handleEmailSubmit}>
            <input
              type="email"
              placeholder="Enter email"
              value={email}
              required
              onChange={(e) => setEmail(e.target.value)}
              className="w-full border border-blue-50 p-2 mb-3 rounded"
            />

            <button
              disabled={loading}
              className="w-full bg-blue-600 text-white py-2 rounded"
            >
              {loading ? 'Checking...' : 'Check In'}
            </button>
          </form>
        )}

        {/* -------- FORM -------- */}
        {step === 'FORM' && (
          <form onSubmit={handleFormSubmit}>
            {formFields.map((f) => (
              <div key={f.key} className="mb-3">
                <label className="text-sm">
                  {getLabel(f)} {f.required && '*'}
                </label>

                {f.key === 'gender' ? (
                  <select
                    value={formValues[f.key]}
                    onChange={(e) => handleChange(f.key, e.target.value)}
                    required={f.required}
                    className="w-full border p-2 rounded"
                  >
                    <option value="">Select</option>
                    <option>Male</option>
                    <option>Female</option>
                  </select>
                ) : (
                  <input
                    value={formValues[f.key]}
                    onChange={(e) => handleChange(f.key, e.target.value)}
                    required={f.required}
                    className="w-full border p-2 rounded"
                  />
                )}
              </div>
            ))}

            <button
              disabled={loading}
              className="w-full bg-green-600 text-white py-2 rounded"
            >
              {loading ? 'Submitting...' : 'Submit'}
            </button>
          </form>
        )}

        {/* -------- DONE -------- */}
        {step === 'DONE' && (
          <div className="text-green-600 font-semibold text-center">
            Attendance marked ✅
          </div>
        )}
      </div>
    </div>
  );
};

export default DemoAttendancePage;