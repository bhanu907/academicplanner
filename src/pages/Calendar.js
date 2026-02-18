import React, { useState, useEffect } from "react";

export default function Calendar() {
  const [date, setDate] = useState(new Date());
  const [exams, setExams] = useState([]);
  const [selected, setSelected] = useState(null);
  const [timetables, setTimetables] = useState([]);

  const BASE_URL = "https://smart-academic-planner-backend-1.onrender.com";

  const year = date.getFullYear();
  const month = date.getMonth();
  const today = new Date();

  /* ⭐ FIX TIMEZONE SHIFT */
  const normalize = (d) =>
    new Date(d.getTime() - d.getTimezoneOffset() * 60000);

  /* ================= FETCH EXAMS ================= */
  const fetchExams = () => {
    fetch(`${BASE_URL}/api/exams`, {
      headers: {
        Authorization: localStorage.getItem("token"),
      },
    })
      .then((res) => res.json())
      .then((data) => {
        console.log("📅 Exams from DB:", data);
        setExams(data || []);
      })
      .catch(() => setExams([]));
  };

  /* ================= FETCH TIMETABLE FILES ================= */
  const fetchTimetables = () => {
    fetch(`${BASE_URL}/api/exams/timetables`, {
      headers: {
        Authorization: localStorage.getItem("token"),
      },
    })
      .then((res) => res.json())
      .then((data) => setTimetables(data || []))
      .catch(() => setTimetables([]));
  };

  useEffect(() => {
    fetchExams();
    fetchTimetables();

    const timer = setInterval(() => {
      fetchExams();
      fetchTimetables();
    }, 10000);

    return () => clearInterval(timer);
  }, []);

  /* ================= UPLOAD TIMETABLE ================= */
  const handleUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const formData = new FormData();
    formData.append("file", file);

    await fetch(`${BASE_URL}/api/exams/upload`, {
      method: "POST",
      headers: {
        Authorization: localStorage.getItem("token"),
      },
      body: formData,
    });

    alert("Timetable processed ✅");

    fetchExams();
    fetchTimetables();
  };

  /* ================= DELETE TIMETABLE ================= */
  const deleteTimetable = async (id) => {
    await fetch(`${BASE_URL}/api/exams/timetable/${id}`, {
      method: "DELETE",
      headers: {
        Authorization: localStorage.getItem("token"),
      },
    });

    fetchTimetables();
    fetchExams();
    setSelected(null);
  };

  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const monthNames = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];

  const days = [];
  for (let i = 0; i < firstDay; i++) days.push(null);
  for (let i = 1; i <= daysInMonth; i++) days.push(i);

  const changeMonth = (value) => {
    setSelected(null);
    setDate(new Date(year, month + value, 1));
  };

  const changeYear = (value) => {
    setSelected(null);
    setDate(new Date(year + value, month, 1));
  };

  /* ================= CHECK EXAM DAY ================= */
  const isExamDay = (day) => {
    if (!day) return false;

    return exams.some((exam) => {
      if (!exam.date) return false;

      const d = normalize(new Date(exam.date));

      return (
        d.getDate() === day &&
        d.getMonth() === month &&
        d.getFullYear() === year
      );
    });
  };

  /* ================= EXAMS OF SELECTED DAY ================= */
  const examsOfDay = () => {
    if (!selected) return [];

    return exams.filter((exam) => {
      if (!exam.date) return false;

      const d = normalize(new Date(exam.date));

      return (
        d.getDate() === selected &&
        d.getMonth() === month &&
        d.getFullYear() === year
      );
    });
  };

  return (
    <div style={{ display: "flex", gap: "30px" }}>
      <div>
        <div style={{ marginBottom: "12px" }}>
          <input type="file" accept="application/pdf" onChange={handleUpload} />
        </div>

        {timetables.length > 0 && (
          <div style={{ marginBottom: "12px" }}>
            {timetables.map((t) => (
              <div
                key={t._id}
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  marginBottom: "6px",
                  fontSize: "13px",
                }}
              >
                <span>📄 {t.filename}</span>
                <button
                  style={{
                    border: "none",
                    background: "#fee2e2",
                    color: "#dc2626",
                    padding: "4px 8px",
                    borderRadius: "6px",
                    cursor: "pointer",
                  }}
                  onClick={() => deleteTimetable(t._id)}
                >
                  Delete
                </button>
              </div>
            ))}
          </div>
        )}

        <div style={calendar}>
          <div style={header}>
            <div style={navGroup}>
              <button style={btn} onClick={() => changeYear(-1)}>
                «
              </button>
              <button style={btn} onClick={() => changeMonth(-1)}>
                ‹
              </button>
            </div>

            <div style={title}>
              {monthNames[month]} {year}
            </div>

            <div style={navGroup}>
              <button style={btn} onClick={() => changeMonth(1)}>
                ›
              </button>
              <button style={btn} onClick={() => changeYear(1)}>
                »
              </button>
            </div>
          </div>

          <div style={weekRow}>
            {["S", "M", "T", "W", "T", "F", "S"].map((d, i) => (
              <div key={i} style={weekDay}>
                {d}
              </div>
            ))}
          </div>

          <div style={grid}>
            {days.map((day, i) => {
              const isToday =
                day &&
                day === today.getDate() &&
                month === today.getMonth() &&
                year === today.getFullYear();

              const exam = isExamDay(day);

              return (
                <div
                  key={i}
                  onClick={() => day && setSelected(day)}
                  style={{
                    ...cell,
                    background: exam ? "#fee2e2" : isToday ? "#e0f2fe" : "#fff",
                    border: exam
                      ? "1.5px solid #dc2626"
                      : isToday
                        ? "1.5px solid #0284c7"
                        : "1px solid #e5e7eb",
                    fontWeight: exam || isToday ? 600 : 400,
                    cursor: day ? "pointer" : "default",
                  }}
                >
                  {day}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <div style={panel}>
        <h3>Exams</h3>

        {!selected && <p>Select a date</p>}
        {selected && examsOfDay().length === 0 && <p>No exams</p>}

        {examsOfDay().map((e) => (
          <div key={e._id} style={examItem}>
            📘 {e.title || "Exam"}
            <div style={{ fontSize: "12px", color: "#64748b" }}>
              {normalize(new Date(e.date)).toDateString()}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ================= STYLES ================= */

const calendar = {
  width: "340px",
  background: "#fff",
  padding: "16px",
  borderRadius: "14px",
  boxShadow: "0 8px 18px rgba(0,0,0,0.08)",
};

const panel = {
  minWidth: "220px",
  background: "#fff",
  padding: "16px",
  borderRadius: "14px",
  boxShadow: "0 8px 18px rgba(0,0,0,0.08)",
};

const examItem = {
  padding: "8px",
  marginTop: "8px",
  background: "#f1f5f9",
  borderRadius: "8px",
};

const header = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  marginBottom: "10px",
};

const title = { fontSize: "14px", fontWeight: 600 };
const navGroup = { display: "flex", gap: "6px" };

const btn = {
  width: "26px",
  height: "26px",
  borderRadius: "6px",
  border: "none",
  background: "#f1f5f9",
  cursor: "pointer",
  fontSize: "14px",
};

const weekRow = {
  display: "grid",
  gridTemplateColumns: "repeat(7, 1fr)",
  marginBottom: "6px",
};

const weekDay = {
  textAlign: "center",
  fontSize: "11px",
  fontWeight: 600,
  color: "#64748b",
};

const grid = {
  display: "grid",
  gridTemplateColumns: "repeat(7, 1fr)",
  gap: "6px",
};

const cell = {
  height: "40px",
  borderRadius: "8px",
  fontSize: "13px",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
};
