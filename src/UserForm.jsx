import React, { useState } from 'react';

// Simple, single-file React form component
// Usage: import and render <UserForm /> inside your app (e.g., App.jsx)

export default function UserForm() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    gender: 'male',
    hobbies: [],
    bio: '',
    agree: false,
  });

  const [errors, setErrors] = useState({});
  const [submittedData, setSubmittedData] = useState(null);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    if (type === 'checkbox' && name === 'hobbies') {
      // toggle hobby in array
      setForm(prev => {
        const has = prev.hobbies.includes(value);
        return { ...prev, hobbies: has ? prev.hobbies.filter(h => h !== value) : [...prev.hobbies, value] };
      });
      return;
    }

    if (type === 'checkbox') {
      setForm(prev => ({ ...prev, [name]: checked }));
      return;
    }

    setForm(prev => ({ ...prev, [name]: value }));
  };

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = 'Name is required';
    if (!form.email.trim()) e.email = 'Email is required';
    else if (!/^\S+@\S+\.\S+$/.test(form.email)) e.email = 'Enter a valid email';
    if (!form.password) e.password = 'Password is required';
    else if (form.password.length < 6) e.password = 'Password must be at least 6 characters';
    if (!form.agree) e.agree = 'You must accept terms';
    return e;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const eobj = validate();
    setErrors(eobj);
    if (Object.keys(eobj).length === 0) {
      // In real app, send to server here. We'll just show submitted data.
      setSubmittedData(form);
      // Optionally clear form:
      // setForm({ name: '', email: '', password: '', gender: 'male', hobbies: [], bio: '', agree: false });
    }
  };

  return (
    <div className="max-w-xl mx-auto p-6 bg-white rounded-2xl shadow-md">
      <h2 className="text-2xl font-semibold mb-4">User Registration Form</h2>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium">Name</label>
          <input
            name="name"
            value={form.name}
            onChange={handleChange}
            className="mt-1 block w-full rounded p-2 border"
            placeholder="Your name"
          />
          {errors.name && <p className="text-red-600 text-sm mt-1">{errors.name}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium">Email</label>
          <input
            name="email"
            value={form.email}
            onChange={handleChange}
            className="mt-1 block w-full rounded p-2 border"
            placeholder="you@example.com"
          />
          {errors.email && <p className="text-red-600 text-sm mt-1">{errors.email}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium">Password</label>
          <input
            name="password"
            value={form.password}
            onChange={handleChange}
            type="password"
            className="mt-1 block w-full rounded p-2 border"
            placeholder="Minimum 6 characters"
          />
          {errors.password && <p className="text-red-600 text-sm mt-1">{errors.password}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Gender</label>
          <div className="flex gap-4">
            <label className="inline-flex items-center">
              <input type="radio" name="gender" value="male" checked={form.gender === 'male'} onChange={handleChange} />
              <span className="ml-2">Male</span>
            </label>
            <label className="inline-flex items-center">
              <input type="radio" name="gender" value="female" checked={form.gender === 'female'} onChange={handleChange} />
              <span className="ml-2">Female</span>
            </label>
            <label className="inline-flex items-center">
              <input type="radio" name="gender" value="other" checked={form.gender === 'other'} onChange={handleChange} />
              <span className="ml-2">Other</span>
            </label>
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Hobbies</label>
          <div className="flex gap-4">
            <label className="inline-flex items-center">
              <input type="checkbox" name="hobbies" value="reading" checked={form.hobbies.includes('reading')} onChange={handleChange} />
              <span className="ml-2">Reading</span>
            </label>
            <label className="inline-flex items-center">
              <input type="checkbox" name="hobbies" value="travel" checked={form.hobbies.includes('travel')} onChange={handleChange} />
              <span className="ml-2">Travel</span>
            </label>
            <label className="inline-flex items-center">
              <input type="checkbox" name="hobbies" value="coding" checked={form.hobbies.includes('coding')} onChange={handleChange} />
              <span className="ml-2">Coding</span>
            </label>
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium">Bio</label>
          <textarea name="bio" value={form.bio} onChange={handleChange} className="mt-1 block w-full rounded p-2 border" rows={4} placeholder="Short bio..." />
        </div>

        <div className="flex items-center gap-2">
          <input type="checkbox" name="agree" checked={form.agree} onChange={handleChange} />
          <label className="text-sm">I agree to the terms and conditions</label>
        </div>
        {errors.agree && <p className="text-red-600 text-sm">{errors.agree}</p>}

        <div className="flex gap-2">
          <button type="submit" className="px-4 py-2 rounded-lg shadow-sm border">Submit</button>
          <button
            type="button"
            onClick={() => { setForm({ name: '', email: '', password: '', gender: 'male', hobbies: [], bio: '', agree: false }); setErrors({}); setSubmittedData(null); }}
            className="px-4 py-2 rounded-lg border"
          >
            Reset
          </button>
        </div>
      </form>

      {submittedData && (
        <div className="mt-6 p-4 border rounded bg-gray-50">
          <h3 className="font-medium mb-2">Submitted Data (preview)</h3>
          <pre className="text-sm overflow-auto">{JSON.stringify(submittedData, null, 2)}</pre>
        </div>
      )}
    </div>
  );
}
