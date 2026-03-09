import html2canvas from "html2canvas";
import jsPDF from "jspdf";
import styled from "styled-components";

interface Props {
  reportRef: React.RefObject<HTMLDivElement | null>;
}

const Button = styled.button`
  padding: 14px 28px;
  font-size: 16px;
  font-weight: 600;

  background: #111;
  color: white;

  border: none;
  border-radius: 8x;

  cursor: pointer;

  transition: all 0.2s ease;

  &:hover {
    background: #333;
    transform: translateY(-2px);
  }
`;

export default function DownloadButton({ reportRef }: Props) {
  const handleDownload = async () => {
    if (!reportRef.current) return;

    const canvas = await html2canvas(reportRef.current, {
      scale: 2,
    });

    const imgData = canvas.toDataURL("image/png");

    const pdf = new jsPDF({
      orientation: "portrait",
      unit: "mm",
      format: "a4",
    });

    const imgWidth = 210;
    const imgHeight = (canvas.height * imgWidth) / canvas.width;

    pdf.addImage(imgData, "PNG", 0, 0, imgWidth, imgHeight);

    pdf.save("fit-leads-evolution-report.pdf");
  };

  return <Button onClick={handleDownload}>Baixar PDF</Button>;
}
