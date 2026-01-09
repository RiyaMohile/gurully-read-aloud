import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function ReadAloudList() {
  const [data, setData] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetch("http://127.0.0.1:8000/api/read-alouds")
      .then(res => res.json())
      .then(setData);
  }, []);

  return (
    <div className="bg-white rounded-xl shadow">
      <table className="w-full">
        <thead className="bg-gray-50">
          <tr>
            <th className="p-3">Question ID</th>
            <th>Difficulty</th>
            <th>Status</th>
          </tr>
        </thead>

        <tbody>
          {data.map(q => (
            <tr
              key={q.id}
              className="border-t hover:bg-blue-50 cursor-pointer"
              onClick={() =>
                navigate(`/practice/read-aloud/${q.question_code}`)
              }
            >
              <td className="p-3 font-medium">
                {q.question_code} ({q.title})
              </td>
              <td>{q.difficulty}</td>
              <td>Not Practiced</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
