import { useState } from "react";
import type { Student } from "../../types/Student";
import { FormContainer, Title, Input, Button } from "./FormStyles";
import { TextArea } from "./FormStyles";

interface Props {
  onSubmit: (student: Student) => void;
}

export default function EvolutionForm({ onSubmit }: Props) {
  const [name, setName] = useState("");
  const [weightStart, setWeightStart] = useState("");
  const [weightCurrent, setWeightCurrent] = useState("");
  const [notes, setNotes] = useState("");
  const [week, setWeek] = useState("");

  function handleSubmit() {
    const student: Student = {
      name,
      weightStart: Number(weightStart),
      weightCurrent: Number(weightCurrent),
      notes,
      week: Number(week)
    };

    onSubmit(student);
  }

  return (
    <FormContainer>
      <Title>Dados do aluno</Title>

      <Input
        type="text"
        placeholder="Nome"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <Input
        type="text"
        placeholder="Peso inicial"
        value={weightStart}
        onChange={(e) => setWeightStart(e.target.value)}
      />

      <Input
        type="text"
        placeholder="Peso atual"
        value={weightCurrent}
        onChange={(e) => setWeightCurrent(e.target.value)}
      />

      <Input
        placeholder="Semana do acompanhamento (ex: 1, 2, 3...)"
        value={week}
        onChange={(e) => setWeek(e.target.value)}
      />

      <TextArea
        placeholder="Observações do treinador"
        value={notes}
        onChange={(e) => setNotes(e.target.value)}
      ></TextArea>

      <Button onClick={handleSubmit}>Gerar relatório</Button>
    </FormContainer>
  );
}
