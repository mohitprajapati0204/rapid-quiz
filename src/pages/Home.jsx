import { Button, Col, Row } from "antd";
import MotivationImg from "../assets/images/motivation-goal-achievement.jpg";
import "./Home.css";
import About from "./About";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Home() {
  const navigate = useNavigate();

  function handleStartQuiz() {
    navigate("/category");
  }

  return (
    <div
      className="no-height-mobile"
      style={{
        height: "60vh", // full screen height
      }}
    >
      <Row style={{ height: "100%" }}>
        <Col xl={12} lg={12} md={12} sm={24} xs={24}>
          <img src={MotivationImg} height="100%" width="100%" />
        </Col>
        <Col
          xl={12}
          lg={12}
          md={12}
          sm={24}
          xs={24}
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "center", // vertical center
            height: "100%",
            padding: "0 10%",
          }}
        >
          <h1>Test Your Knowledge. Have Fun. Learn More!</h1>
          <h3>
            Play quizzes across multiple topics, track your score, and see how
            much you know!
          </h3>
          <Button
            type="primary"
            shape="round"
            size="large"
            style={{
              width: "auto", // shrink to fit text
              alignSelf: "flex-start", // align to left inside the column
            }}
            onClick={handleStartQuiz}
          >
            Start Quiz
          </Button>
        </Col>
      </Row>
    </div>
  );
}
