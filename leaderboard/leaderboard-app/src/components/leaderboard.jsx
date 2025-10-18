import { useEffect, useState } from "react";

function Leaderboard() {
  const [data, setData] = useState([]);

  const spreadsheetId = "1pAc8AlCdPFduk1cblYitu9fz3eg8_05OfFsQg2GF48I";
  const apiUrl = `https://opensheet.elk.sh/${spreadsheetId}/Sheet1`;

  const fetchData = async () => {
    try {
      const res = await fetch(apiUrl);
      const json = await res.json();

      const sorted = json
        .map((entry) => ({
          ...entry,
          Score: Number(entry.Score),
        }))
        .sort((a, b) => b.Score - a.Score);

      setData(sorted);
    } catch (err) {
      console.error("Error fetching data:", err);
    }
  };

  useEffect(() => {
    fetchData();
    const interval = setInterval(fetchData, 2000);
    return () => clearInterval(interval);
  }, []);

  const getMedal = (index) => {
    if (index === 0) return "🥇";
    if (index === 1) return "🥈";
    if (index === 2) return "🥉";
    return "";
  };

  const getScoreColor = (index) => {
    if (index === 0) return "text-yellow-400";
    if (index === 1) return "text-gray-400";
    if (index === 2) return "text-amber-700"; 
    return "text-white";
  };

  return (
    <div className="flex flex-col items-center justify-center w-full max-w-2xl mx-auto p-6">
      <h1 className="text-4xl font-bold mb-8 text-blue-400">Leaderboard</h1>

      {data.length === 0 ? (
        <p className="text-gray-400">Loading...</p>
      ) : (
        <div className="flex flex-col w-full gap-3">
          {data.map((entry, index) => (
            <div
              key={index}
              className="flex justify-between items-center bg-gray-800 p-4 rounded-xl shadow-md hover:bg-gray-700 transition-all duration-200"
            >
              <div className="flex items-center gap-3 ">
                <span className="text-xl">{getMedal(index)}</span>
                <span className="font-semibold text-lg">{entry.Name}</span>
              </div>

              <span className={`text-lg font-bold ${getScoreColor(index)}`}>
                {entry.Score}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Leaderboard;
