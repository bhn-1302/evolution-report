import styled from "styled-components";

export const FormContainer = styled.div`
  max-width: 500px;
  margin: 40px auto;
  padding: 30px;
  background: white;
  border-radius: 10px;
  box-shadow: 0 10px 20px rgba(0, 0, 0, 0.08);

  @media (max-width: 768px) {
    padding: 20px;
    margin: 20px auto;
  }
`;

export const Title = styled.h2`
  margin-bottom: 20px;
  text-align: center;
`;

export const Input = styled.input`
  width: 100%;
  padding: 12px;
  margin-bottom: 15px;
  border: 1px solid #ddd;
  border-radius: 6px;
  font-size: 16px;

  @media (max-width: 768px) {
    font-size: 15px;
  }
`;

export const Button = styled.button`
  width: 100%;
  padding: 12px;
  background: black;
  color: white;
  font-size: 16px;
  border: none;
  border-radius: 6px;
  cursor: pointer;

  transition: 0.2s;

  &:hover {
    opacity: 0.9;
  }
`;

export const TextArea = styled.textarea`
  width: 100%;
  padding: 12px;
  margin-bottom: 15px;

  border: 1px solid #ddd;
  border-radius: 6px;

  font-size: 16px;
  min-height: 100px;

  resize: vertical;
`;
