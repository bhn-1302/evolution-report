import styled from "styled-components";

export const ReportContainer = styled.div`
  max-width: 700px;
  margin: 40px auto;
  padding: 40px;
  background: white;
  border-radius: 10px;
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.08);

  @media (max-width: 768px) {
    padding: 20px;
    margin: 20px auto;
  }
`;

export const Header = styled.div`
  text-align: center;
  margin-bottom: 20px;
`;

export const Title = styled.h2`
  margin-bottom: 5px;
`;

export const DateText = styled.p`
  color: #666;
  font-size: 14px;
`;

export const Section = styled.div`
  margin-top: 25px;
`;

export const SectionTitle = styled.div`
  margin-bottom: 15px;
`;

export const InfoRow = styled.p`
  margin-bottom: 10px;
  font-size: 16px;
`;

export const Divider = styled.hr`
  margin: 25px 0;
  border: none;
  border-top: 1px solid #eee;
`;

export const Logo = styled.img`
  width: 160px;
  margin-bottom: 10px;

  @media (max-width: 768px) {
    width: 120px;
  }
`;
