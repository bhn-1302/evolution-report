import type { Student } from "../../types/Student";
import { calculateEvolution } from "../../utils/calculateEvolution";
import EvolutionChart from "../Chart/EvolutionChart";
import CountUp from "react-countup";
import {
  ReportContainer,
  Header,
  Title,
  DateText,
  Section,
  SectionTitle,
  InfoRow,
  Divider,
} from "./ReportStyles";

import logo from "../../assets/fitleads-logo.jpeg";
import { Logo } from "./ReportStyles";

interface Props {
  student: Student;
}

export default function ReportPreview({ student }: Props) {
  const evolution = calculateEvolution(
    student.weightStart,
    student.weightCurrent,
  );

  const today = new Date().toLocaleDateString();

  return (
    <ReportContainer>
      <Header>
        <Logo src={logo} alt="FitLeads Studio" />
        <Title>Evolution Report</Title>
        <DateText>Data do relatório: {today}</DateText>
        <DateText>Semana {student.week}</DateText>
      </Header>

      <Divider />

      <Section>
        <SectionTitle>Informações do aluno</SectionTitle>

        <InfoRow>
          <strong>Aluno:</strong>
          {student.name}
        </InfoRow>
        <InfoRow>
          <strong>Peso inicial:</strong>{" "}
          <CountUp end={student.weightStart} duration={1.5} /> kg
        </InfoRow>
        <InfoRow>
          <strong>Peso atual:</strong>{" "}
          <CountUp end={student.weightCurrent} duration={1.5} /> kg
        </InfoRow>
        <InfoRow>
          <strong>Evolução:</strong> <CountUp end={evolution} duration={1.5} />{" "}
          kg
        </InfoRow>
      </Section>

      <Divider />

      <Section>
        <SectionTitle>Evolução do peso</SectionTitle>

        <EvolutionChart
          weightStart={student.weightStart}
          weightCurrent={student.weightCurrent}
        />
      </Section>

      <Section>
        <SectionTitle>Observações</SectionTitle>

        <InfoRow>{student.notes || "Nenhuma observação registrada"}</InfoRow>
      </Section>
    </ReportContainer>
  );
}
