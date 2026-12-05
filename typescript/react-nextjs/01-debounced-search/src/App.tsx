import { useState } from "react";
import { useDebounce } from "./hooks/useDebounce";
import { useFetch } from "./hooks/useFetch";
import "./App.css";

interface User {
  id: number;
  name: string;
  email: string;
}

const App = () => {
  const [query, setQuery] = useState("");
  const debouncedQuery = useDebounce(query, 500);

  // Passing null tells useFetch to skip fetching when the input is empty
  const url = debouncedQuery.trim()
    ? "https://jsonplaceholder.typicode.com/users"
    : null;

  const { data, loading, error } = useFetch<User[]>(url);

  const users = data
    ? data.filter((user) =>
        user.name.toLowerCase().includes(debouncedQuery.toLowerCase())
      )
    : [];

  return (
    <div className="flex flex-col gap-3 max-w-md p-4">
      <div className="flex flex-col gap-1.5">
        <label htmlFor="user-search" className="text-sm font-medium text-slate-700">
          Debounced Search
        </label>
        <input
          id="user-search"
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="search users"
          className="rounded-md border border-slate-300 px-3 py-2 text-sm"
        />
      </div>

      {loading && <p className="text-xs text-slate-500">Searching...</p>}
      {error && <p className="text-xs text-red-600">{error}</p>}

      {!loading && !error && users.length > 0 && (
        <ul className="divide-y divide-slate-200 rounded-md border border-slate-200">
          {users.map((user) => (
            <li key={user.id} className="p-2.5 text-sm">
              <p className="font-medium text-slate-800">{user.name}</p>
              <p className="text-xs text-slate-500">{user.email}</p>
            </li>
          ))}
        </ul>
      )}

      {!loading && !error && debouncedQuery && users.length === 0 && (
        <p className="text-xs text-slate-500">No users found.</p>
      )}
    </div>
  );
};

export default App;