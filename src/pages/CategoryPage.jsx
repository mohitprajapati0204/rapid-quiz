import React, { useState, useRef } from "react";
import { CATEGORY_DATA } from "../data/category";
import { Button } from "antd";
import { useNavigate } from "react-router-dom";

function CategoryPage() {
  const [category, setCategory] = useState({});
  const [showDifficulty, setShowDifficulty] = useState(false);
  const [difficulty, setDifficulty] = useState("");
  const navigate = useNavigate();
  const nextBtnRef = useRef(null); // Reference for scrolling

  function handleCategory(input) {
    setCategory(input);

    // Scroll to Next button after selecting a category
    setTimeout(() => {
      if (nextBtnRef.current) {
        nextBtnRef.current.scrollIntoView({
          behavior: "smooth",
          block: "center",
        });
      }
    }, 100);
  }

  function handleDifficulty(input) {
    setDifficulty(input);
  }

  function handleNavigateToQuizTest() {
    navigate("/test", { state: { category, difficulty } });
  }

  return (
    <div style={{ padding: "20px", maxWidth: "1000px", margin: "0 auto" }}>
      {showDifficulty ? (
        <>
          <h1
            style={{ textAlign: "center", marginBottom: "30px", color: "#333" }}
          >
            Select Difficulty
          </h1>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
              gap: "20px",
            }}
          >
            {["Easy", "Medium", "Hard"].map((item, index) => (
              <div
                key={index}
                onClick={() => handleDifficulty(item)}
                style={{
                  border: "1px solid #ddd",
                  borderRadius: "12px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  padding: "10px",
                  textAlign: "center",
                  boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
                  cursor: "pointer",
                  transition: "all 0.3s ease",
                  background: item === difficulty ? "#007bff" : "#fff",
                }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.transform = "translateY(-5px)")
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.transform = "translateY(0)")
                }
              >
                <h3 style={{ color: item === difficulty ? "#fff" : "#007bff" }}>
                  {item}
                </h3>
              </div>
            ))}
          </div>
          <div style={{ textAlign: "center", marginTop: "30px" }}>
            <Button
              size="large"
              shape="round"
              variant="solid"
              color="cyan"
              disabled={!difficulty}
              style={{
                padding: "0 40px",
                fontSize: "16px",
                fontWeight: "500",
              }}
              onClick={handleNavigateToQuizTest}
            >
              Quiz Start
            </Button>
          </div>
        </>
      ) : (
        <>
          <h1
            style={{ textAlign: "center", marginBottom: "30px", color: "#333" }}
          >
            Select Category
          </h1>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
              gap: "20px",
            }}
          >
            {CATEGORY_DATA.map((item) => (
              <div
                key={item.code}
                style={{
                  border: "1px solid #ddd",
                  borderRadius: "12px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  padding: "10px",
                  textAlign: "center",
                  boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
                  cursor: "pointer",
                  transition: "all 0.3s ease",
                  background: item === category ? "#007bff" : "#fff",
                }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.transform = "translateY(-5px)")
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.transform = "translateY(0)")
                }
                onClick={() => handleCategory(item)}
              >
                <h3 style={{ color: item === category ? "#fff" : "#007bff" }}>
                  {item.category}
                </h3>
              </div>
            ))}
          </div>

          <div
            style={{ textAlign: "center", marginTop: "30px" }}
            ref={nextBtnRef} // Attach ref to the button container
          >
            <Button
              size="large"
              shape="round"
              variant="solid"
              color="cyan"
              onClick={() => setShowDifficulty(true)}
              disabled={!category.code}
              style={{
                padding: "0 40px",
                fontSize: "16px",
                fontWeight: "500",
              }}
            >
              Next →
            </Button>
          </div>
        </>
      )}
    </div>
  );
}

export default CategoryPage;
