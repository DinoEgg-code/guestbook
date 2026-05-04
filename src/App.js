import { useState, useEffect } from "react";
import { db } from "./firebase";
import {
  collection,
  addDoc,
  query,
  orderBy,
  onSnapshot,
  serverTimestamp,
  doc,
  deleteDoc,
  updateDoc,
} from "firebase/firestore";

function App() {
  const [text, setText] = useState("");
  const [messages, setMessages] = useState([]);

  // 1. 실시간 데이터 읽기 (onSnapshot)
  useEffect(() => {
    const q = query(collection(db, "guestbook"), orderBy("createdAt", "desc"));
    const unsubscribe = onSnapshot(q, (querySnapshot) => {
      const data = querySnapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      setMessages(data);
    });
    return () => unsubscribe();
  }, []);

  // 2. 데이터 추가 (Create)
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (text.trim() === "") return;
    try {
      await addDoc(collection(db, "guestbook"), {
        content: text,
        createdAt: serverTimestamp(),
      });
      setText("");
    } catch (error) {
      console.error("데이터 저장 실패:", error);
    }
  };

  // 3. 데이터 삭제 (Delete)
  const handleDelete = async (id) => {
    if (window.confirm("정말 삭제하시겠습니까?")) {
      const messageDoc = doc(db, "guestbook", id);
      await deleteDoc(messageDoc);
    }
  };

  // 4. 데이터 수정 (Update)
  const handleEdit = async (id, currentText) => {
    const newText = prompt("수정할 내용을 입력하세요", currentText);
    if (newText && newText.trim() !== "" && newText !== currentText) {
      const messageDoc = doc(db, "guestbook", id);
      await updateDoc(messageDoc, {
        content: newText,
        updatedAt: serverTimestamp(),
      });
    }
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>한 줄 방명록</h1>

      <form onSubmit={handleSubmit} style={styles.form}>
        <input
          style={styles.input}
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="따뜻한 한마디를 남겨주세요"
        />
        <button type="submit" style={styles.button}>
          등록
        </button>
      </form>

      <ul style={styles.list}>
        {messages.map((msg) => (
          <li key={msg.id} style={styles.listItem}>
            <div style={styles.contentBox}>
              <span style={styles.msgText}>{msg.content}</span>
              <small style={styles.date}>
                {msg.createdAt?.toDate().toLocaleString()}
              </small>
            </div>

            <div style={styles.btnGroup}>
              <button
                onClick={() => handleEdit(msg.id, msg.content)}
                style={styles.editBtn}
              >
                수정
              </button>
              <button
                onClick={() => handleDelete(msg.id)}
                style={styles.deleteBtn}
              >
                삭제
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

const styles = {
  container: {
    padding: "40px 20px",
    maxWidth: "600px",
    margin: "0 auto",
    fontFamily: "'Pretendard', sans-serif",
  },
  title: { textAlign: "center", marginBottom: "30px", color: "#2c3e50" },
  form: { display: "flex", gap: "10px", marginBottom: "30px" },
  input: {
    flex: 1,
    padding: "12px",
    borderRadius: "8px",
    border: "1px solid #ddd",
    fontSize: "1rem",
  },
  button: {
    padding: "12px 24px",
    backgroundColor: "#3498db",
    color: "white",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    fontWeight: "bold",
  },
  list: { listStyle: "none", padding: 0 },
  listItem: {
    padding: "15px 20px",
    backgroundColor: "white",
    border: "1px solid #eee",
    marginBottom: "12px",
    borderRadius: "12px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    boxShadow: "0 2px 4px rgba(0,0,0,0.05)",
  },
  contentBox: { display: "flex", flexDirection: "column", gap: "5px" },
  msgText: { fontSize: "1.05rem", color: "#34495e" },
  date: { color: "#95a5a6", fontSize: "0.75rem" },
  btnGroup: { display: "flex", gap: "8px" },
  editBtn: {
    padding: "6px 12px",
    backgroundColor: "#f1c40f",
    color: "white",
    border: "none",
    borderRadius: "4px",
    cursor: "pointer",
    fontSize: "0.8rem",
  },
  deleteBtn: {
    padding: "6px 12px",
    backgroundColor: "#e74c3c",
    color: "white",
    border: "none",
    borderRadius: "4px",
    cursor: "pointer",
    fontSize: "0.8rem",
  },
};

export default App;
