import { useEffect, useState } from "react";

export default function QAPage() {
  const [files, setFiles] = useState([]);
  const [selected, setSelected] = useState("");
  const [qas, setQas] = useState([]);
  const [error, setError] = useState("");
  const [openIndex, setOpenIndex] = useState(null);

  // chatbot
  const [messages, setMessages] = useState([]);
  const [question, setQuestion] = useState("");

  // minimize
  const [minimized, setMinimized] = useState(false);

  const token = localStorage.getItem("token");

  // ================= LOAD FILES =================
  useEffect(() => {
    fetch("http://localhost:5000/api/files", {
      headers: { Authorization: token },
    })
      .then((res) => res.json())
      .then(setFiles)
      .catch(() => setFiles([]));
  }, [token]);

  // ================= LOAD CHAT HISTORY FROM DB =================
  useEffect(() => {
    fetch("http://localhost:5000/api/chat", {
      headers: { Authorization: token },
    })
      .then((res) => res.json())
      .then(setMessages)
      .catch(() => setMessages([]));
  }, [token]);

  const searchQA = async () => {
    setError("");
    setQas([]);

    if (!selected) return;

    const res = await fetch(`http://localhost:5000/api/qa/${selected}`, {
      headers: { Authorization: token },
    });

    const data = await res.json();

    if (!Array.isArray(data) || data.length === 0) {
      setError("No Q&A generated yet for this syllabus");
    } else {
      setQas(data);
    }
  };

  // ================= ASK DOUBT =================
  const askDoubt = async () => {
    if (!question.trim()) return;

    const userMsg = { sender: "user", text: question };

    // show immediately
    setMessages((prev) => [...prev, userMsg]);

    // save user message
    await fetch("http://localhost:5000/api/chat", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: token,
      },
      body: JSON.stringify(userMsg),
    });

    const q = question;
    setQuestion("");

    try {
      const res = await fetch("http://localhost:5000/api/qa/doubt", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: token,
        },
        body: JSON.stringify({ question: q }),
      });

      const data = await res.json();

      const botMsg = {
        sender: "bot",
        text: data.answer || "No answer found",
      };

      setMessages((prev) => [...prev, botMsg]);

      // save bot message
      await fetch("http://localhost:5000/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: token,
        },
        body: JSON.stringify(botMsg),
      });
    } catch {
      const botMsg = { sender: "bot", text: "Server error" };

      setMessages((prev) => [...prev, botMsg]);

      await fetch("http://localhost:5000/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: token,
        },
        body: JSON.stringify(botMsg),
      });
    }
  };

  return (
    <div style={{ padding: "30px" }}>
      <h2>Questions & Answers</h2>

      <select value={selected} onChange={(e) => setSelected(e.target.value)}>
        <option value="">Select syllabus</option>
        {files.map((file) => (
          <option key={file._id} value={file.name}>
            {file.name}
          </option>
        ))}
      </select>

      <button onClick={searchQA} style={{ marginLeft: "10px" }}>
        Search
      </button>

      {error && <p style={{ color: "red" }}>{error}</p>}

      {qas.map((qa, index) => (
        <div
          key={`${qa.unit}-${index}`}
          style={{
            marginTop: "15px",
            padding: "10px",
            border: "1px solid #ddd",
            borderRadius: "6px",
            cursor: "pointer",
          }}
          onClick={() => setOpenIndex(openIndex === index ? null : index)}
        >
          <b>
            {qa.unit} – {qa.question}
          </b>

          {openIndex === index && (
            <p style={{ marginTop: "10px", whiteSpace: "pre-line" }}>
              {qa.answer}
            </p>
          )}
        </div>
      ))}

      {/* ================= CHATBOT ================= */}

      {minimized ? (
        <div
          onClick={() => setMinimized(false)}
          style={{
            position: "fixed",
            right: "20px",
            bottom: "20px",
            background: "#4CAF50",
            color: "white",
            padding: "10px 15px",
            borderRadius: "20px",
            cursor: "pointer",
            boxShadow: "0 2px 6px rgba(0,0,0,0.2)",
          }}
        >
          💬 Open AI
        </div>
      ) : (
        <div
          style={{
            position: "fixed",
            right: "20px",
            bottom: "20px",
            width: "350px",
            height: "450px",
            background: "white",
            border: "1px solid #ccc",
            borderRadius: "10px",
            display: "flex",
            flexDirection: "column",
          }}
        >
          <div
            style={{
              padding: "10px",
              background: "#4CAF50",
              color: "white",
              borderTopLeftRadius: "10px",
              borderTopRightRadius: "10px",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <span>💬 AI Assistant</span>

            <button
              onClick={() => setMinimized(true)}
              style={{
                background: "white",
                color: "#4CAF50",
                border: "none",
                padding: "2px 8px",
                borderRadius: "5px",
                cursor: "pointer",
              }}
            >
              –
            </button>
          </div>

          <div style={{ flex: 1, padding: "10px", overflowY: "auto" }}>
            {messages.map((m, i) => (
              <div
                key={i}
                style={{
                  textAlign: m.sender === "user" ? "right" : "left",
                  marginBottom: "8px",
                }}
              >
                <span
                  style={{
                    background: m.sender === "user" ? "#dcf8c6" : "#eee",
                    padding: "6px 10px",
                    borderRadius: "10px",
                    display: "inline-block",
                  }}
                >
                  {m.text}
                </span>
              </div>
            ))}
          </div>

          <div style={{ display: "flex", padding: "10px" }}>
            <input
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              placeholder="Ask doubt..."
              style={{ flex: 1, padding: "8px" }}
            />
            <button onClick={askDoubt} style={{ marginLeft: "5px" }}>
              Send
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
