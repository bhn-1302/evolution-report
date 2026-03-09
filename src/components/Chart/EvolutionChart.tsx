import styled from "styled-components";

const ChartContainer = styled.div`
  width: 100%;
  max-width: 600px;
  margin: auto;
`;

import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend,
} from "chart.js";

import { Line } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend,
);

interface Props {
  weightStart: number;
  weightCurrent: number;
}

export default function EvolutionChart({ weightStart, weightCurrent }: Props) {
  const data = {
    labels: ["Início", "Atual"],
    datasets: [
      {
        label: "Peso (kg)",
        data: [weightStart, weightCurrent],
      },
    ],
  };

  return (
    <ChartContainer>
      <Line data={data} />
    </ChartContainer>
  );
}
