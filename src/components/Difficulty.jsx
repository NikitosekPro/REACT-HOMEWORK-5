import React from "react";
import styled from "styled-components";

const DifficultyCard = styled.li`
  width: 350px;
  height: 140px;
  background-color: white;
  border: 1px solid black;
  border-radius: 20px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  padding-bottom: 20px;
  margin-top: 20px;
`;

const DifficultyLevel = styled.ul`
  display: flex;
  gap: 20px;
  list-style: none;
  padding: 0;
`;

const DifficultyTitle = styled.h1`
  font-size: 25px;
`;

const LevelItem = styled.li`
  width: 80px;
  height: 35px;
  border-radius: 20px;
  background-color: ${({ level, selected }) =>
    selected
      ? level === "hard"
        ? "crimson"
        : level === "medium"
          ? "orange"
          : "limegreen"
      : "#ffffff"};
  color: ${({ selected }) => (selected ? "white" : "black")};
  display: flex;
  justify-content: center;
  align-items: center;
`;

export default function Difficulty({ level }) {
  return (
    <DifficultyCard>
      <DifficultyTitle>Difficulty</DifficultyTitle>
      <DifficultyLevel>
        <LevelItem level="easy" selected={level === "easy"}>
          Easy
        </LevelItem>
        <LevelItem level="medium" selected={level === "medium"}>
          Medium
        </LevelItem>
        <LevelItem level="hard" selected={level === "hard"}>
          Hard
        </LevelItem>
      </DifficultyLevel>
    </DifficultyCard>
  );
}
