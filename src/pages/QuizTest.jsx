import {
  Button,
  Col,
  Row,
  Card,
  Spin,
  Typography,
  Radio,
  Space,
  Progress,
} from "antd";
import React, { useEffect, useState } from "react";
import Timer from "../components/Timer";

const { Title, Text } = Typography;

function shuffleArray(array) {
  let shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

function QuizTest({ state }) {
  const { category, difficulty } = state;
  const [quizData, setQuizData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [shuffledOptions, setShuffledOptions] = useState([]);
  const [userAnswered, setUserAnswered] = useState({});
  const [result, setResult] = useState(null);

  const fetchQuizData = async () => {
    setLoading(true);
    try {
      const res = await fetch(
        `https://opentdb.com/api.php?amount=10&category=${
          category.code
        }&difficulty=${difficulty.toLowerCase()}&type=multiple`
      );
      const data = await res.json();
      if (data.results) {
        const questionsWithOptions = data.results.map((q) => ({
          ...q,
          shuffledOptions: shuffleArray([
            q.correct_answer,
            ...q.incorrect_answers,
          ]),
        }));
        setQuizData(questionsWithOptions);
      }
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchQuizData();
  }, []);

  useEffect(() => {
    if (quizData.length > 0) {
      setShuffledOptions(quizData[currentPage - 1].shuffledOptions);
      setSelectedAnswer(userAnswered[currentPage] || null);
    }
  }, [currentPage, quizData, userAnswered]);

  const handleNext = () => {
    if (currentPage < quizData.length) {
      setCurrentPage((prev) => prev + 1);
    }
  };

  const handlePrev = () => {
    if (currentPage > 1) {
      setCurrentPage((prev) => prev - 1);
    }
  };

  const handleOptionChange = (value) => {
    setSelectedAnswer(value);
    setUserAnswered((prev) => ({
      ...prev,
      [currentPage]: value,
    }));
  };

  const submitTest = () => {
    let score = 0;
    const details = quizData.map((q, index) => {
      const userAnswer = userAnswered[index + 1];
      const isCorrect = userAnswer === q.correct_answer;
      if (isCorrect) score++;
      return {
        question: q.question,
        correctAnswer: q.correct_answer,
        yourAnswer: userAnswer || "Not Answered",
        isCorrect,
      };
    });
    setResult({ score, details });
  };

  return (
    <div>
      {result ? (
        <Row>
          <Col>
            {/* Show results after submit */}

            <Card
              style={{
                marginTop: 20,
                borderRadius: 10,
                boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
              }}
            >
              <Title level={3}>Your Result</Title>
              <p>
                You scored <b>{result.score}</b> / <b>{quizData.length}</b>
              </p>

              {result.details.map((item, i) => (
                <div key={i} style={{ marginBottom: "15px" }}>
                  <p>
                    <strong>Q{i + 1}:</strong> {item.question}
                  </p>
                  <p
                    style={{
                      color: item.isCorrect ? "green" : "red",
                    }}
                  >
                    Your Answer: {item.yourAnswer}{" "}
                    {item.isCorrect ? "✔️ Correct" : "❌ Wrong"}
                  </p>
                  {!item.isCorrect && (
                    <p style={{ color: "blue" }}>
                      Correct Answer: {item.correctAnswer}
                    </p>
                  )}
                  <hr />
                </div>
              ))}
            </Card>
          </Col>
        </Row>
      ) : (
        <Row>
          <Col span={18}>
            <div>
              <Title level={2} style={{ textAlign: "center" }}>
                {category.category} Quiz
              </Title>

              {loading ? (
                <Spin
                  size="large"
                  style={{ display: "block", margin: "50px auto" }}
                />
              ) : quizData.length > 0 && !result ? (
                <Card
                  variant="outlined"
                  style={{
                    borderRadius: 10,
                    boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
                  }}
                >
                  <Progress
                    percent={(currentPage / quizData.length) * 100}
                    style={{ marginBottom: 15 }}
                  />

                  <Title level={4}>
                    Question {currentPage} of {quizData.length}
                  </Title>
                  <Text>{quizData[currentPage - 1].question}</Text>

                  <div style={{ marginTop: 20 }}>
                    <Radio.Group
                      onChange={(e) => handleOptionChange(e.target.value)}
                      value={selectedAnswer}
                      style={{ width: "100%" }}
                    >
                      <Space direction="vertical" style={{ width: "100%" }}>
                        {shuffledOptions.map((option, index) => (
                          <Radio
                            key={index}
                            value={option}
                            style={{ width: "100%" }}
                          >
                            {option}
                          </Radio>
                        ))}
                      </Space>
                    </Radio.Group>
                  </div>

                  <Row justify="space-between" style={{ marginTop: 30 }}>
                    <Col>
                      <Button onClick={handlePrev} disabled={currentPage === 1}>
                        Previous
                      </Button>
                    </Col>
                    <Col>
                      <Button
                        type="primary"
                        onClick={handleNext}
                        disabled={currentPage === quizData.length}
                      >
                        Next
                      </Button>
                    </Col>
                  </Row>
                </Card>
              ) : null}
            </div>
          </Col>
          <Col span={6}>
            <Timer duration={300} onTimeUp={submitTest} />

            <Title level={4} style={{ textAlign: "center" }}>
              Questions
            </Title>
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                justifyContent: "center",
                gap: "10px",
                padding: "20px",
              }}
            >
              {quizData.map((_, i) => (
                <div
                  key={i}
                  style={{
                    border: "1px solid black",
                    background: userAnswered[i + 1] ? "#87d068" : "#f4f4f4",
                    width: "40px",
                    height: "40px",
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    cursor: "pointer",
                    borderRadius: "50%",
                    fontWeight: currentPage === i + 1 ? "bold" : "normal",
                  }}
                  onClick={() => setCurrentPage(i + 1)}
                >
                  {i + 1}
                </div>
              ))}
            </div>

            <div style={{ textAlign: "center", marginTop: "20px" }}>
              <Button type="primary" danger onClick={submitTest}>
                Submit Test
              </Button>
            </div>
          </Col>
        </Row>
      )}
    </div>
  );
}

export default QuizTest;
