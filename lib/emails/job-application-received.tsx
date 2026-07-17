import { Html, Head, Body, Container, Heading, Text } from "@react-email/components";

interface Props {
  applicantName: string;
  jobTitle: string;
}

export default function JobApplicationReceivedEmail({ applicantName, jobTitle }: Props) {
  return (
    <Html>
      <Head />
      <Body style={{ fontFamily: "sans-serif", backgroundColor: "#f4f4f5", padding: "24px" }}>
        <Container style={{ backgroundColor: "#ffffff", borderRadius: "12px", padding: "32px" }}>
          <Heading as="h2">New application: {jobTitle}</Heading>
          <Text>{applicantName} just applied for the {jobTitle} role.</Text>
        </Container>
      </Body>
    </Html>
  );
}
