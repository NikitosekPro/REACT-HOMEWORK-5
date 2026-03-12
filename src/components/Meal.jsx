import React from "react";
import styled from "styled-components";
import Difficulty from "./Difficulty.jsx";
import burger from "../img/salmon_burger.jpg";
import tomatoes from "../img/tomatoes_with_creamy_feta.jpg";
import potato from "../img/spicy_potato_salad.jpg";
import chicken from "../img/chicken_biryani.jpg";
import clock from "../img/clock.svg";
import servings from "../img/servings.svg";
import calories from "../img/calories.svg";

const CardList = styled.ul`
  list-style: none;
  display: flex;
  justify-content: center;
  align-items: center;
  flex-direction: row;
  margin-top: 300px;
  gap: 30px;
`;

const Stats = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  flex-direction: row;
  gap: 15px;
`;

const Card = styled.div`
  width: 400px;
  height: 450px;

  display: flex;
  justify-content: center;
  align-items: center;
  flex-direction: column;
`;

const CardTitle = styled.h1`
  font-size: 30px;
`;

export default function Meal() {
  return (
    <CardList>
      <Card>
        <img width="300" src={burger} alt="Smoked salmon burger" />
        <CardTitle>Smoked salmon burger</CardTitle>
        <Stats>
          <img width="30" src={clock} alt="clock" />
          <p className="stats_time">20 min</p>
          <img width="30" src={servings} alt="graph" />
          <p className="stats_servings">6 servings</p>
          <img width="30" src={calories} alt="calories" />
          <p className="stats_calories">210 calories</p>
        </Stats>
        <Difficulty level="easy" />
      </Card>
      <Card>
        <img width="300" src={tomatoes} alt="Tomatoes With Creamy Feta" />
        <CardTitle>Tomatoes With Creamy Feta</CardTitle>
        <Stats>
          <img width="30" src={clock} alt="clock" />
          <p className="stats_time">15 min</p>
          <img width="30" src={servings} alt="graph" />
          <p className="stats_servings">3 servings</p>
          <img width="30" src={calories} alt="calories" />
          <p className="stats_calories">600 calories</p>
        </Stats>
        <Difficulty level="easy" />
      </Card>
      <Card>
        <img width="300" src={potato} alt="Spicy potato salad" />
        <CardTitle>Spicy potato salad</CardTitle>
        <Stats>
          <img width="30" src={clock} alt="clock" />
          <p className="stats_time">30 min</p>
          <img width="30" src={servings} alt="graph" />
          <p className="stats_servings">2 servings</p>
          <img width="30" src={calories} alt="calories" />
          <p className="stats_calories">320 calories</p>
        </Stats>
        <Difficulty level="medium" />
      </Card>
      <Card>
        <img width="300" src={chicken} alt="Chicken Biryani" />
        <CardTitle>Chicken Biryani</CardTitle>
        <Stats>
          <img width="30" src={clock} alt="clock" />
          <p className="stats_time">40 min</p>
          <img width="30" src={servings} alt="graph" />
          <p className="stats_servings">4 servings</p>
          <img width="30" src={calories} alt="calories" />
          <p className="stats_calories">700 calories</p>
        </Stats>
        <Difficulty level="hard" />
      </Card>
    </CardList>
  );
}
