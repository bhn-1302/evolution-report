import { useState } from "react";
import EvolutionForm from "./components/Form/EvolutionForm";
import type { Student } from "./types/Student";
import ReportPreview from "./components/Report/ReportPreview";
import { useRef } from "react";
import DownloadButton from "./components/Download/DownloadButton";
import styled from "styled-components";

const PageContainer = styled.div`
  min-height: 100vh;
  padding: 40px 20px;
  cursor: default;

  @media (max-width: 768px) {
  padding: 20px 15px;
  }
`;

const Header = styled.header`
  text-align: center;
  margin-bottom: 30px;
`;

const Title = styled.h1`
  font-size: 32px;
  margin-bottom: 5px;

  @media (max-width: 768px) {
  font-size: 24px;
  }
`;
const Subtitle = styled.p`
  color: #666;
`;

const Content = styled.div`
  max-width: 900px;
  margin: auto;
`;

const DownloadContainer = styled.div`
  display: flex;
  justify-content: center;
  margin-top: 20px;
`;

function App() {
  const [student, setStudent] = useState<Student | null>(null);

  const reportRef = useRef<HTMLDivElement>(null);

  return (
    <PageContainer>
      <Header>
        <Title>FitLeads Evolution Report</Title>
        <Subtitle>Gerador de relatório de evolução física</Subtitle>
      </Header>

      <Content>
        <EvolutionForm onSubmit={(data) => setStudent(data)} />

        {student && (
          <>
            <div ref={reportRef}>
              <ReportPreview student={student} />
            </div>

            <DownloadContainer>
              <DownloadButton reportRef={reportRef} />
            </DownloadContainer>
          </>
        )}
      </Content>
    </PageContainer>
  );
}

export default App;
