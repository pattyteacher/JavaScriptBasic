import { useState, useEffect, useRef } from "react";

function App() {
  const [text, setText] = useState("");
  const [output, setOutput] = useState("ผลลัพธ์จะแสดงที่นี่");
  const inputRef = useRef(null);

  // ทำงานเมื่อ component โหลดเสร็จ (เหมือน DOMContentLoaded)
  useEffect(() => {
    inputRef.current.focus();
  }, []);

  const showValue = () => {
    if (text.trim() === "") {
      setOutput("ยังไม่มีข้อความ");
    } else {
      setOutput("ค่าที่กรอก: " + text);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      showValue();
      e.preventDefault();
    }
  };

  return (
    <div style={{ fontFamily: "sans-serif", padding: "2rem", maxWidth: "520px", margin: "0 auto" }}>
      <h1>ตัวอย่าง: textbox + ปุ่ม (React JS)</h1>

      <label htmlFor="inputBox" style={{ fontWeight: "600" }}>
        กรอกข้อความที่นี่
      </label>

      <input
        id="inputBox"
        type="text"
        placeholder="พิมพ์อะไรสักอย่าง..."
        ref={inputRef}
        value={text}
        onChange={(e) => setText(e.target.value)}
        onKeyDown={handleKeyDown}
        style={{ width: "100%", padding: "0.5rem", marginBottom: "0.6rem" }}
      />

      <button onClick={showValue} style={{ padding: "0.5rem 0.9rem", borderRadius: "6px" }}>
        แสดงค่า
      </button>

      <div
        style={{
          marginTop: "1rem",
          background: "#f4f4f4",
          padding: "0.6rem",
          borderRadius: "6px",
        }}
      >
        {output}
      </div>
    </div>
  );
}

export default App;
